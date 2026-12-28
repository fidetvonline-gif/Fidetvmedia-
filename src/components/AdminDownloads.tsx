import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { parseYouTubeId, type VideoDownload } from '@/lib/downloads';

const BUCKET = 'fidetv-downloads'; // public bucket, authenticated INSERT (see supabase/video_downloads.sql)

/** Admin → Downloads tab: upload Fidelis's ORIGINAL MP4, map it to the
 *  YouTube video id. Visitors then download the original — never ripped. */
export default function AdminDownloads() {
  const [yt, setYt] = useState(''); const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<VideoDownload[]>([]);
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await supabase.from('video_downloads').select('*').order('created_at', { ascending: false });
    setRows((data as VideoDownload[]) || []);
  };
  useEffect(() => { load(); }, []);

  async function upload() {
    const id = parseYouTubeId(yt);
    if (!id) return setMsg('Paste a valid YouTube link or video ID first.');
    if (!file) return setMsg('Choose the original MP4 file.');
    if (!/video\/(mp4|webm|quicktime)/.test(file.type) && !/\.(mp4|webm|mov)$/i.test(file.name))
      return setMsg('Only MP4/WebM/MOV originals.');
    setBusy(true); setMsg('Uploading original…');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Sign in at /auth first — Admin PIN alone cannot upload.');
      const path = `${id}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g, '_')}`;
      const { error: upErr } = await supabase.storage.from(BUCKET)
        .upload(path, file, { contentType: file.type || 'video/mp4', cacheControl: '31536000', upsert: false });
      if (upErr) throw new Error(upErr.message);
      const download_url = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
      const { error } = await supabase.from('video_downloads').upsert({
        youtube_video_id: id, title: title || file.name.replace(/\.[^.]+$/, ''),
        download_url, file_name: file.name, file_size: file.size,
      }, { onConflict: 'youtube_video_id' });
      if (error) throw new Error(error.message);
      setMsg('Done — Download button is now live for this video.'); setYt(''); setTitle(''); setFile(null); load();
    } catch (e: any) { setMsg(e.message || 'Upload failed.'); }
    setBusy(false);
  }

  async function remove(r: VideoDownload) {
    await supabase.from('video_downloads').delete().eq('youtube_video_id', r.youtube_video_id); load();
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Video Downloads (original files)</h3>
      <p className="text-sm opacity-80">Upload your original MP4 and paste its YouTube link. Visitors download your original file — FideTV never rips YouTube.</p>
      <input value={yt} onChange={e => setYt(e.target.value)} placeholder="YouTube link or video ID" className="w-full rounded border bg-transparent p-2" />
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title (optional)" className="w-full rounded border bg-transparent p-2" />
      <input type="file" accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov" onChange={e => setFile(e.target.files?.[0] || null)} />
      <button disabled={busy} onClick={upload} className="rounded bg-red-600 px-4 py-2 font-semibold text-white disabled:opacity-60">
        {busy ? 'Uploading…' : 'Upload original & enable Download'}
      </button>
      {msg && <p className="text-sm">{msg}</p>}
      <ul className="space-y-2">
        {rows.map(r => (
          <li key={r.youtube_video_id} className="flex items-center justify-between gap-3 rounded border p-2 text-sm">
            <span>{r.title} · {r.youtube_video_id}</span>
            <span className="flex gap-3"><a href={r.download_url} target="_blank" rel="noreferrer">File</a>
            <button onClick={() => remove(r)}>Remove</button></span>
          </li>))}
      </ul>
    </div>
  );
}
