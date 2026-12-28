import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { parseYouTubeId, resolveDownload, saveFile, NOT_MAPPED_MSG } from '@/lib/downloads';

/** FideSave: paste a FideTV YouTube link → downloads the mapped ORIGINAL file.
 *  Unmapped → plain message. No YouTube ripping, ever. */
export default function FideSaveDownloadResolver() {
  const [url, setUrl] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function go() {
    const id = parseYouTubeId(url);
    if (!id) return setMsg('Paste a valid YouTube link.');
    setBusy(true); setMsg('Checking…');
    try {
      const d = await resolveDownload(id);
      if (!d) setMsg(NOT_MAPPED_MSG);
      else { saveFile(d); setMsg(`Downloading “${d.title}” to your device.`); }
    } catch { setMsg('Could not check right now. Try again.'); }
    setBusy(false);
  }
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium">Download a FideTV video</label>
      <div className="flex gap-2">
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Paste the FideTV YouTube link"
          className="flex-1 rounded border bg-transparent p-2" onKeyDown={e => e.key === 'Enter' && go()} />
        <button disabled={busy} onClick={go} className="inline-flex items-center gap-2 rounded bg-red-600 px-4 py-2 font-semibold text-white disabled:opacity-60">
          <Download className="h-4 w-4" /> Download
        </button>
      </div>
      {msg && <p className="text-sm opacity-90">{msg}</p>}
    </div>
  );
}
