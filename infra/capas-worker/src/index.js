// Worker das capas do Catálogo Meta Urban.
// Serve o bucket R2 `capas-urban` em https://<worker>.workers.dev/<CODIGO>_<hash>.jpg
// e recebe uploads da VPS (PUT/DELETE/list) autenticados por UPLOAD_TOKEN.
//
// GET/HEAD  /<key>          público (o catálogo da Meta lê daqui)
// PUT       /<key>          Authorization: Bearer <UPLOAD_TOKEN>, corpo = JPEG
// DELETE    /<key>          Authorization: Bearer <UPLOAD_TOKEN>
// GET       /_list?cursor=  Authorization: Bearer <UPLOAD_TOKEN> → { keys, cursor }

const KEY_RE = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,200}$/;
const CACHE = 'public, max-age=31536000, immutable';

function autorizado(req, env) {
  const h = req.headers.get('authorization') || '';
  return env.UPLOAD_TOKEN && h === `Bearer ${env.UPLOAD_TOKEN}`;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = decodeURIComponent(url.pathname.replace(/^\/+/, ''));

    if (path === '_list') {
      if (req.method !== 'GET' || !autorizado(req, env)) return new Response('unauthorized', { status: 401 });
      const res = await env.CAPAS.list({ cursor: url.searchParams.get('cursor') || undefined, limit: 1000 });
      return Response.json({ keys: res.objects.map((o) => o.key), cursor: res.truncated ? res.cursor : null });
    }

    if (!KEY_RE.test(path)) return new Response('not found', { status: 404 });

    if (req.method === 'PUT') {
      if (!autorizado(req, env)) return new Response('unauthorized', { status: 401 });
      await env.CAPAS.put(path, req.body, {
        httpMetadata: { contentType: req.headers.get('content-type') || 'image/jpeg', cacheControl: CACHE },
      });
      return new Response('ok');
    }

    if (req.method === 'DELETE') {
      if (!autorizado(req, env)) return new Response('unauthorized', { status: 401 });
      await env.CAPAS.delete(path);
      return new Response('ok');
    }

    if (req.method === 'GET' || req.method === 'HEAD') {
      const obj = req.method === 'HEAD' ? await env.CAPAS.head(path) : await env.CAPAS.get(path);
      if (!obj) return new Response('not found', { status: 404 });
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set('etag', obj.httpEtag);
      headers.set('cache-control', CACHE);
      headers.set('content-length', String(obj.size));
      return new Response(req.method === 'HEAD' ? null : obj.body, { headers });
    }

    return new Response('method not allowed', { status: 405 });
  },
};
