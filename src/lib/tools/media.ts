// Audio/video tools via ffmpeg.wasm. The ffmpeg core (~30 MB) is fetched
// from a CDN only the first time one of these tools actually runs; the file
// itself never leaves the browser.
import {
  ToolHandler, baseName, clampNumber, extOf, needFile,
} from './common';

// Matches the @ffmpeg/ffmpeg version in package.json. The core is loaded
// from jsDelivr on first use only — it is not part of the site bundle.
const CORE_BASE = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.13.0/dist/esm';
const MAX_BYTES = 500 * 1024 * 1024;

let ffmpegPromise: Promise<any> | null = null;
let progressListener: ((event: { progress: number }) => void) | null = null;

async function loadFfmpeg(progress: (m: string) => void): Promise<any> {
  if (!ffmpegPromise) {
    ffmpegPromise = (async () => {
      progress('Loading the media engine (first time only, about 30 MB)…');
      // @ts-ignore - dynamic import, types optional
      const { FFmpeg } = await import('@ffmpeg/ffmpeg');
      // @ts-ignore - dynamic import, types optional
      const { toBlobURL } = await import('@ffmpeg/util');
      const ffmpeg = new FFmpeg();
      await ffmpeg.load({
        coreURL: await toBlobURL(`${CORE_BASE}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${CORE_BASE}/ffmpeg-core.wasm`, 'application/wasm'),
      });
      return ffmpeg;
    })().catch((error) => {
      ffmpegPromise = null;
      throw new Error('The media engine could not be loaded. Check your connection and try again.');
    });
  }
  return ffmpegPromise;
}

async function runFfmpeg(
  file: File,
  args: string[],
  outputName: string,
  mime: string,
  progress: (m: string) => void,
): Promise<{ blob: Blob; name: string }> {
  if (file.size > MAX_BYTES) {
    throw new Error('That file is over 500 MB. Browser conversion would likely run out of memory — trim it or use a desktop app for files this large.');
  }
  const ffmpeg = await loadFfmpeg(progress);
  // @ts-ignore - dynamic import, types optional
  const { fetchFile } = await import('@ffmpeg/util');
  const inputName = `input.${extOf(file.name) || 'bin'}`;
  if (progressListener) ffmpeg.off('progress', progressListener);
  progressListener = ({ progress: ratio }: { progress: number }) => {
    if (ratio > 0 && ratio <= 1) progress(`Working… ${Math.round(ratio * 100)}%`);
  };
  ffmpeg.on('progress', progressListener);
  progress('Working… large files can take several minutes. Keep this tab open.');
  try {
    await ffmpeg.writeFile(inputName, await fetchFile(file));
    const code = await ffmpeg.exec(['-i', inputName, ...args, outputName]);
    if (code !== 0) {
      throw new Error('Conversion failed. The file may use a codec this browser engine cannot read, or it may be damaged.');
    }
    const data = await ffmpeg.readFile(outputName);
    const bytes = data instanceof Uint8Array ? data : new TextEncoder().encode(String(data));
    return { blob: new Blob([bytes as BlobPart], { type: mime }), name: `${baseName(file.name)}.${outputName.split('.').pop()}` };
  } finally {
    try { await ffmpeg.deleteFile(inputName); } catch { /* already gone */ }
    try { await ffmpeg.deleteFile(outputName); } catch { /* already gone */ }
  }
}

const VIDEO_MIME: Record<string, string> = { mp4: 'video/mp4', webm: 'video/webm' };
const AUDIO_MIME: Record<string, string> = {
  mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4',
};

function videoCodecArgs(format: string, crf: number): string[] {
  if (format === 'webm') {
    return ['-c:v', 'libvpx', '-b:v', '0', '-crf', String(Math.min(63, crf + 12)), '-deadline', 'good', '-cpu-used', '4', '-c:a', 'libvorbis', '-b:a', '128k'];
  }
  return ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(crf), '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart'];
}

function audioCodecArgs(format: string, bitrateKbps: number): string[] {
  if (format === 'wav') return ['-vn', '-c:a', 'pcm_s16le'];
  if (format === 'ogg') return ['-vn', '-c:a', 'libvorbis', '-b:a', `${bitrateKbps}k`];
  if (format === 'm4a') return ['-vn', '-c:a', 'aac', '-b:a', `${bitrateKbps}k`];
  return ['-vn', '-c:a', 'libmp3lame', '-b:a', `${bitrateKbps}k`];
}

export const videoConvert: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a video');
  const format = opts.format === 'webm' ? 'webm' : 'mp4';
  const crf = Math.round(clampNumber(opts.quality, 23, 16, 36));
  const width = Math.round(clampNumber(opts.width, 0, 0, 3840));
  const args = [...(width > 0 ? ['-vf', `scale=${width}:-2`] : []), ...videoCodecArgs(format, crf)];
  const result = await runFfmpeg(file, args, `output.${format}`, VIDEO_MIME[format], progress);
  return [{ ...result, note: 'Converted on this device. Nothing was uploaded.' }];
};

export const videoToMp3: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a video');
  const bitrate = Math.round(clampNumber(opts.bitrate, 192, 64, 320));
  const result = await runFfmpeg(file, audioCodecArgs('mp3', bitrate), 'output.mp3', AUDIO_MIME.mp3, progress);
  return [{ ...result, note: 'Audio extracted on this device. Nothing was uploaded.' }];
};

export const audioConvert: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'an audio file');
  const format = ['mp3', 'wav', 'ogg', 'm4a'].includes(opts.format) ? opts.format : 'mp3';
  const bitrate = Math.round(clampNumber(opts.bitrate, 192, 64, 320));
  const result = await runFfmpeg(file, audioCodecArgs(format, bitrate), `output.${format}`, AUDIO_MIME[format], progress);
  return [result];
};

export const videoCompress: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'a video');
  const width = Math.round(clampNumber(opts.width, 854, 240, 1920));
  const crf = Math.round(clampNumber(opts.quality, 28, 18, 40));
  const audioBitrate = Math.round(clampNumber(opts.audioBitrate, 96, 48, 192));
  const args = [
    '-vf', `scale='min(${width},iw)':-2`,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(crf),
    '-c:a', 'aac', '-b:a', `${audioBitrate}k`, '-movflags', '+faststart',
  ];
  const result = await runFfmpeg(file, args, 'output.mp4', VIDEO_MIME.mp4, progress);
  return [{
    ...result,
    name: `${baseName(file.name)}-compressed.mp4`,
    note: result.blob.size >= file.size
      ? 'The result is not smaller than the original — it was already well compressed. Try a smaller width or lower quality.'
      : 'Compressed on this device. Nothing was uploaded.',
  }];
};

export const audioCompress: ToolHandler = async (files, opts, progress) => {
  const file = needFile(files, 'an audio file');
  const format = opts.format === 'm4a' ? 'm4a' : 'mp3';
  const bitrate = Math.round(clampNumber(opts.bitrate, 96, 32, 256));
  const result = await runFfmpeg(file, audioCodecArgs(format, bitrate), `output.${format}`, AUDIO_MIME[format], progress);
  return [{
    ...result,
    name: `${baseName(file.name)}-compressed.${format}`,
    note: result.blob.size >= file.size
      ? 'The result is not smaller than the original. Try a lower bitrate.'
      : undefined,
  }];
};
