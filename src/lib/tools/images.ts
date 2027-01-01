// Image tools, using the browser canvas. HEIC decoding is loaded lazily.
import {
  ToolHandler, ToolResult, baseName, clampNumber, extOf, needFiles, zipBlobs,
} from './common';

const MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  avif: 'image/avif',
};

/** True when this browser's canvas can actually encode the format. */
export function canvasSupports(format: string): boolean {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 2;
    canvas.height = 2;
    return canvas.toDataURL(MIME[format] || '').startsWith(`data:${MIME[format]}`);
  } catch {
    return false;
  }
}

async function decodeImage(file: File): Promise<{ source: CanvasImageSource; width: number; height: number }> {
  const ext = extOf(file.name);
  if (ext === 'heic' || ext === 'heif' || file.type === 'image/heic' || file.type === 'image/heif') {
    // @ts-ignore - heic2any ships loose types
    const heic2any = (await import('heic2any')).default;
    const converted = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 }).catch(() => {
      throw new Error(`"${file.name}" could not be decoded as a HEIC photo.`);
    });
    const blob = Array.isArray(converted) ? converted[0] : converted;
    const bitmap = await createImageBitmap(blob as Blob);
    return { source: bitmap, width: bitmap.width, height: bitmap.height };
  }
  try {
    const bitmap = await createImageBitmap(file);
    return { source: bitmap, width: bitmap.width, height: bitmap.height };
  } catch {
    // Fall back to <img> decoding (covers SVG and some odd formats).
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('decode failed'));
        img.src = url;
      });
      return { source: img, width: img.naturalWidth, height: img.naturalHeight };
    } catch {
      throw new Error(`"${file.name}" could not be read as an image in this browser.`);
    } finally {
      // Keep the URL alive only until drawImage has run in callers that use
      // bitmaps; for <img> the pixels are decoded by load time.
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }
  }
}

function drawToCanvas(
  decoded: { source: CanvasImageSource; width: number; height: number },
  targetWidth: number,
  background: string | null,
): HTMLCanvasElement {
  const scale = targetWidth > 0 ? targetWidth / decoded.width : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(decoded.width * scale));
  canvas.height = Math.max(1, Math.round(decoded.height * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Your browser could not create a canvas for this image.');
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(decoded.source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function encode(canvas: HTMLCanvasElement, format: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) return reject(new Error('The image could not be created.'));
        if (blob.type !== MIME[format]) {
          return reject(new Error(`This browser cannot save ${format.toUpperCase()} images. Try JPG, PNG or WebP instead.`));
        }
        resolve(blob);
      },
      MIME[format],
      quality,
    );
  });
}

async function convertOne(
  file: File,
  format: string,
  quality: number,
  targetWidth: number,
  suffix: string,
): Promise<ToolResult> {
  const decoded = await decodeImage(file);
  const needsBackground = format === 'jpg';
  const canvas = drawToCanvas(decoded, targetWidth, needsBackground ? '#ffffff' : null);
  const blob = await encode(canvas, format, quality);
  return { blob, name: `${baseName(file.name)}${suffix}.${format}` };
}

export const imageConvert: ToolHandler = async (files, opts, progress) => {
  needFiles(files, 1, 'images');
  const format = ['jpg', 'png', 'webp', 'avif'].includes(opts.format) ? opts.format : 'jpg';
  if (format === 'avif' && !canvasSupports('avif')) {
    throw new Error('This browser cannot save AVIF images yet. JPG, PNG and WebP will work.');
  }
  const quality = clampNumber(opts.quality, 90, 10, 100) / 100;
  const results: ToolResult[] = [];
  for (let i = 0; i < files.length; i += 1) {
    progress(`Converting ${files[i].name} (${i + 1} of ${files.length})…`);
    results.push(await convertOne(files[i], format, quality, 0, ''));
  }
  if (results.length === 1) return results;
  return [await zipBlobs(results.map((r) => ({ name: r.name, blob: r.blob })), `images-${format}.zip`)];
};

export const heicToJpg: ToolHandler = async (files, opts, progress) => {
  needFiles(files, 1, 'HEIC photos');
  const quality = clampNumber(opts.quality, 90, 10, 100) / 100;
  const results: ToolResult[] = [];
  for (let i = 0; i < files.length; i += 1) {
    progress(`Converting ${files[i].name} (${i + 1} of ${files.length})… This can take a few seconds.`);
    results.push(await convertOne(files[i], 'jpg', quality, 0, ''));
  }
  if (results.length === 1) return results;
  return [await zipBlobs(results.map((r) => ({ name: r.name, blob: r.blob })), 'heic-photos-jpg.zip')];
};

export const imageCompress: ToolHandler = async (files, opts, progress) => {
  needFiles(files, 1, 'images');
  const format = ['jpg', 'webp', 'png'].includes(opts.format) ? opts.format : 'jpg';
  const targetKb = clampNumber(opts.targetKb, 0, 0, 51200);
  const maxWidth = clampNumber(opts.maxWidth, 0, 0, 12000);
  const results: ToolResult[] = [];

  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    progress(`Compressing ${file.name} (${i + 1} of ${files.length})…`);
    const decoded = await decodeImage(file);
    let width = maxWidth > 0 ? Math.min(maxWidth, decoded.width) : decoded.width;
    let quality = clampNumber(opts.quality, 80, 10, 100) / 100;
    let blob: Blob | null = null;

    for (let attempt = 0; attempt < 8; attempt += 1) {
      const canvas = drawToCanvas(decoded, width, format === 'jpg' ? '#ffffff' : null);
      blob = await encode(canvas, format, quality);
      if (!targetKb || blob.size <= targetKb * 1024) break;
      if (format === 'png') {
        // PNG ignores quality, so shrink dimensions instead.
        width = Math.max(160, Math.round(width * 0.75));
      } else if (quality > 0.35) {
        quality -= 0.12;
      } else {
        width = Math.max(160, Math.round(width * 0.8));
        quality = 0.6;
      }
    }
    if (!blob) throw new Error(`"${file.name}" could not be compressed.`);
    const note = targetKb && blob.size > targetKb * 1024
      ? 'Smallest we could make it while keeping it recognisable.'
      : undefined;
    results.push({ blob, name: `${baseName(file.name)}-compressed.${format}`, note });
  }
  if (results.length === 1) return results;
  const zipped = await zipBlobs(results.map((r) => ({ name: r.name, blob: r.blob })), 'images-compressed.zip');
  return [zipped];
};

export const imageResize: ToolHandler = async (files, opts, progress) => {
  needFiles(files, 1, 'images');
  const width = Math.round(clampNumber(opts.width, 1080, 16, 12000));
  const format = ['jpg', 'png', 'webp'].includes(opts.format) ? opts.format : 'jpg';
  const quality = clampNumber(opts.quality, 90, 10, 100) / 100;
  const results: ToolResult[] = [];
  for (let i = 0; i < files.length; i += 1) {
    progress(`Resizing ${files[i].name} (${i + 1} of ${files.length})…`);
    const decoded = await decodeImage(files[i]);
    const canvas = drawToCanvas(decoded, width, format === 'jpg' ? '#ffffff' : null);
    const blob = await encode(canvas, format, quality);
    results.push({
      blob,
      name: `${baseName(files[i].name)}-${canvas.width}x${canvas.height}.${format}`,
      note: `${decoded.width}×${decoded.height} → ${canvas.width}×${canvas.height}. Height follows the original shape.`,
    });
  }
  if (results.length === 1) return results;
  return [await zipBlobs(results.map((r) => ({ name: r.name, blob: r.blob })), 'images-resized.zip')];
};
