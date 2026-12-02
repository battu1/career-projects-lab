const http = require('node:http');

const allowedOrigins = new Set(
  (process.env.UPSTREAM_ALLOWLIST || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
);
const cache = new Map();
const ttlMs = Math.max(1, Number(process.env.CACHE_TTL_SECONDS || 30)) * 1000;
const maxEntries = Math.max(1, Number(process.env.CACHE_MAX_ENTRIES || 100));

function reply(res, status, body, headers = {}) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', ...headers });
  res.end(JSON.stringify(body));
}

function remember(key, value) {
  if (!cache.has(key) && cache.size >= maxEntries) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey !== undefined) cache.delete(oldestKey);
  }
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, 'http://localhost');
  if (requestUrl.pathname === '/health') {
    return reply(res, 200, { status: 'ok', cacheEntries: cache.size });
  }
  if (requestUrl.method !== 'GET' || requestUrl.pathname !== '/proxy') {
    return reply(res, 404, { error: 'Use GET /proxy?url=https://allowed-origin/path' });
  }

  let upstream;
  try {
    upstream = new URL(requestUrl.searchParams.get('url'));
  } catch {
    return reply(res, 400, { error: 'A valid destination URL is required' });
  }

  if (upstream.protocol !== 'https:' || !allowedOrigins.has(upstream.origin)) {
    return reply(res, 403, { error: 'Destination origin is not allowed' });
  }

  const key = upstream.toString();
  const cached = cache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return res.writeHead(cached.value.status, {
      'content-type': cached.value.contentType,
      'x-cache': 'HIT',
    }).end(cached.value.body);
  }
  if (cached) cache.delete(key);

  try {
    const response = await fetch(upstream, { signal: AbortSignal.timeout(5000) });
    const body = await response.text();
    const result = {
      status: response.status,
      contentType: response.headers.get('content-type') || 'application/octet-stream',
      body,
    };
    if (response.ok) remember(key, result);
    res.writeHead(response.status, {
      'content-type': result.contentType,
      'x-cache': 'MISS',
    });
    res.end(body);
  } catch {
    reply(res, 502, { error: 'Upstream request failed' }, { 'x-cache': 'MISS' });
  }
});

server.listen(Number(process.env.PORT || 8081), '127.0.0.1');
