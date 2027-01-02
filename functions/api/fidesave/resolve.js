// FideSave resolver. Talks to a SELF-HOSTED Cobalt instance only.
// Cobalt (github.com/imputnet/cobalt, AGPL-3.0) has no public API and its
// hosted instances must not be used by other projects without permission,
// so FideTV must run its own instance and set these Pages env vars:
//   COBALT_API_URL  e.g. https://cobalt.fidetv.online
//   COBALT_API_KEY  optional, sent as "Authorization: Api-Key <key>"
// No Cobalt code is copied here; this is a thin, validated proxy.
// Only public links the visitor confirms they own or are licensed to save
// are forwarded. Private, login-only, DRM and paywalled content is refused
// by the engine and reported with calm wording, never a technical error.

const ALLOWED_HOSTS = [
  'tiktok.com', 'instagram.com', 'facebook.com', 'fb.watch',
  'x.com', 'twitter.com', 'youtube.com', 'youtu.be', 'vimeo.com',
  'reddit.com', 'pinterest.com', 'snapchat.com', 'soundcloud.com',
  'twitch.tv', 'dailymotion.com', 'bilibili.com', 'bsky.app',
  'streamable.com', 'tumblr.com', 'loom.com',
];

const CALM = 'That video could not be saved here. Open the original and use the platform save option, or paste a direct MP4, WebM or MP3 file link.';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

function hostAllowed(hostname) {
  const h = hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '').replace(/^vm\./, '').replace(/^vt\./, '');
  return ALLOWED_HOSTS.some((d) => h === d || h.endsWith('.' + d));
}

export async function onRequestPost(context) {
  let payload;
  try { payload = await context.request.json(); } catch { return json({ ok: false, message: CALM }, 400); }
  const url = String(payload?.url || '').trim();
  if (payload?.rightsConfirmed !== true) {
    return json({ ok: false, message: 'Please confirm this is your own content, public domain, or licensed for download first.' }, 400);
  }
  let parsed;
  try { parsed = new URL(url); } catch { return json({ ok: false, message: CALM }, 400); }
  if (parsed.protocol !== 'https:' || !hostAllowed(parsed.hostname)) {
    return json({ ok: false, message: CALM }, 400);
  }

  const base = String(context.env.COBALT_API_URL || '').replace(/\/+$/, '');
  if (!base.startsWith('https://')) {
    return json({ ok: false, notConfigured: true, message: 'Saving from this platform is not switched on yet. Open the original and use the platform save option for now.' });
  }

  const headers = { accept: 'application/json', 'content-type': 'application/json' };
  if (context.env.COBALT_API_KEY) headers.authorization = `Api-Key ${context.env.COBALT_API_KEY}`;

  let data;
  try {
    const res = await fetch(base + '/', {
      method: 'POST',
      headers,
      body: JSON.stringify({ url: parsed.toString(), videoQuality: '1080', filenameStyle: 'basic' }),
      signal: AbortSignal.timeout(25000),
    });
    data = await res.json().catch(() => null);
  } catch {
    return json({ ok: false, message: CALM });
  }
  if (!data || data.status === 'error') return json({ ok: false, message: CALM });

  if ((data.status === 'tunnel' || data.status === 'redirect') && typeof data.url === 'string') {
    return json({ ok: true, items: [{ url: data.url, filename: String(data.filename || 'fidetv-media.mp4') }] });
  }
  if (data.status === 'picker' && Array.isArray(data.picker)) {
    const items = data.picker
      .filter((p) => p && typeof p.url === 'string')
      .slice(0, 20)
      .map((p, i) => ({ url: p.url, filename: `fidetv-media-${i + 1}`, thumb: typeof p.thumb === 'string' ? p.thumb : undefined, type: p.type }));
    if (items.length) return json({ ok: true, items });
  }
  return json({ ok: false, message: CALM });
}
