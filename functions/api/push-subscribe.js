// Push subscription scaffold. Stores subscriptions in D1 when env.DB is bound.
// Sending requires VAPID keys + a sender job (see APPLY.md) — nothing is faked:
// without DB this returns stored:false and the UI says alerts are coming.
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  let sub;
  try { sub = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  if (!sub?.endpoint || !sub?.keys?.p256dh || !sub?.keys?.auth) {
    return json({ error: 'bad subscription' }, 400);
  }
  if (!env.DB) return json({ ok: true, stored: false });
  try {
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS push_subscriptions (
        endpoint TEXT PRIMARY KEY, subscription TEXT NOT NULL, created_at INTEGER NOT NULL)`
    ).run();
    await env.DB.prepare(
      `INSERT INTO push_subscriptions (endpoint, subscription, created_at) VALUES (?, ?, ?)
       ON CONFLICT(endpoint) DO UPDATE SET subscription = excluded.subscription`
    ).bind(sub.endpoint, JSON.stringify(sub), Date.now()).run();
    return json({ ok: true, stored: true });
  } catch {
    return json({ ok: true, stored: false });
  }
}
