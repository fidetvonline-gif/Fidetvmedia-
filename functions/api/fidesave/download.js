// FideSave download proxy. Visitors download via fidetv.online instead of
// connecting directly to the self-hosted Cobalt (Render) tunnel host, which
// times out on some networks. SSRF-safe by construction: the upstream host
// comes only from the COBALT_API_URL env var, the path is fixed to /tunnel,
// and only Cobalt's signed tunnel parameters are passed through. The API
// key is never sent here or exposed to the visitor.

const SIGNED_PARAMS = ['id', 'exp', 'sig', 'sec', 'iv'];
const CALM = 'That download could not be started. Go back, tap Get download again, and try once more.';

function calm(status = 502) {
  return new Response(CALM, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function safeFilename(name, fallback = 'fidetv-media.mp4') {
  const clean = String(name || '')
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_')
    .replace(/^\.+/, '')
    .trim()
    .slice(0, 180);
  return clean || fallback;
}

function filenameFromDisposition(value) {
  if (!value) return '';
  const star = /filename\*=UTF-8''([^;]+)/i.exec(value);
  if (star) { try { return decodeURIComponent(star[1]); } catch { /* fall through */ } }
  const plain = /filename="?([^";]+)"?/i.exec(value);
  return plain ? plain[1] : '';
}

async function proxy(context) {
  const { request, env } = context;
  let base;
  try { base = new URL(String(env.COBALT_API_URL || '')); } catch { return calm(503); }
  if (base.protocol !== 'https:') return calm(503);

  const incoming = new URL(request.url);
  const upstream = new URL('/tunnel', base.origin);
  for (const key of SIGNED_PARAMS) {
    const value = incoming.searchParams.get(key);
    if (value) upstream.searchParams.set(key, value);
  }
  // A real Cobalt tunnel link always carries these signed params.
  if (!upstream.searchParams.get('id') || !upstream.searchParams.get('sig') || !upstream.searchParams.get('exp')) {
    return calm(400);
  }

  const headers = { accept: '*/*' };
  const range = request.headers.get('range');
  if (range) headers.range = range;
  const ifRange = request.headers.get('if-range');
  if (ifRange) headers['if-range'] = ifRange;

  let res;
  try {
    res = await fetch(upstream.toString(), {
      method: request.method === 'HEAD' ? 'HEAD' : 'GET',
      headers,
      redirect: 'manual',
      signal: AbortSignal.timeout(120000),
    });
  } catch {
    return calm();
  }
  // Cobalt tunnels are generated streams and reject Range requests.
  // Retry once without Range so resumable/range clients still get the file.
  if (range && !res.ok && res.status !== 206) {
    try {
      res = await fetch(upstream.toString(), { method: 'GET', headers: { accept: '*/*' }, redirect: 'manual', signal: AbortSignal.timeout(120000) });
    } catch { return calm(); }
  }

  // Cobalt tunnels stream directly. Never follow a redirect off the
  // configured host; that would turn this into an open proxy.
  if (res.status >= 300 && res.status < 400) return calm();
  if (!res.ok && res.status !== 206 && res.status !== 416) return calm(res.status === 404 ? 404 : 502);

  const out = new Headers();
  for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'etag', 'last-modified']) {
    const v = res.headers.get(h);
    if (v) out.set(h, v);
  }
  if (!out.has('content-type')) out.set('content-type', 'application/octet-stream');
  const filename = safeFilename(
    incoming.searchParams.get('filename') || filenameFromDisposition(res.headers.get('content-disposition')),
  );
  out.set('content-disposition', `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`);
  out.set('cache-control', 'no-store');
  out.set('x-content-type-options', 'nosniff');

  return new Response(request.method === 'HEAD' ? null : res.body, { status: res.status, headers: out });
}

export const onRequestGet = proxy;
export const onRequestHead = proxy;
