// Movie reactions/comments. Uses D1 when env.DB is bound (table auto-created);
// otherwise accepts gracefully with stored:false so the UI's on-device copy
// still works. No personal data beyond display name + comment text.
const REACTIONS = ['love', 'fire', 'wow', 'cry'];
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

async function ensure(db) {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS movie_reactions (
      movie_id TEXT NOT NULL, reaction TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (movie_id, reaction))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS movie_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT, movie_id TEXT NOT NULL,
      name TEXT NOT NULL, text TEXT NOT NULL, created_at INTEGER NOT NULL)`),
  ]);
}

export async function onRequestGet({ request, env }) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return json({ error: 'bad id' }, 400);
  if (!env.DB) return json({ counts: {}, comments: [], stored: false });
  try {
    await ensure(env.DB);
    const [reactions, comments] = await Promise.all([
      env.DB.prepare('SELECT reaction, count FROM movie_reactions WHERE movie_id = ?').bind(id).all(),
      env.DB.prepare('SELECT name, text, created_at AS at FROM movie_comments WHERE movie_id = ? ORDER BY created_at DESC LIMIT 50').bind(id).all(),
    ]);
    const counts = {};
    for (const row of reactions.results || []) counts[row.reaction] = row.count;
    return json({ counts, comments: comments.results || [], stored: true });
  } catch {
    return json({ counts: {}, comments: [], stored: false });
  }
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const id = String(body.id || '');
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return json({ error: 'bad id' }, 400);
  if (!env.DB) return json({ ok: true, stored: false });
  try {
    await ensure(env.DB);
    if (body.type === 'reaction' && REACTIONS.includes(body.reaction)) {
      await env.DB.prepare(
        `INSERT INTO movie_reactions (movie_id, reaction, count) VALUES (?, ?, 1)
         ON CONFLICT(movie_id, reaction) DO UPDATE SET count = count + 1`
      ).bind(id, body.reaction).run();
    } else if (body.type === 'comment') {
      const name = String(body.name || 'FideTV fan').slice(0, 40);
      const text = String(body.text || '').trim().slice(0, 280);
      if (!text) return json({ error: 'empty comment' }, 400);
      await env.DB.prepare(
        'INSERT INTO movie_comments (movie_id, name, text, created_at) VALUES (?, ?, ?, ?)'
      ).bind(id, name, text, Date.now()).run();
    } else {
      return json({ error: 'bad type' }, 400);
    }
    return json({ ok: true, stored: true });
  } catch {
    return json({ ok: true, stored: false });
  }
}
