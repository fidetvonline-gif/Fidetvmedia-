export async function onRequest() {
  return Response.json({ ok: true, service: 'FideTV', time: new Date().toISOString() }, { headers: { 'cache-control': 'no-store' } });
}
