const http = require('node:http');
const version = process.env.RELEASE_NAME || 'unlabelled';
const color = process.env.COLOR || 'unknown';

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const payload = JSON.stringify({ status: 'ok', release: version, color });
  res.writeHead(200, {
    'content-type': 'application/json',
    'cache-control': 'no-store',
  });
  res.end(payload);
});

server.listen(Number(process.env.PORT || 3000), '0.0.0.0');
