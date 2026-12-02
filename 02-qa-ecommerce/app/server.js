const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const products = [
  { id: 1, name: 'Notebook', price: 120 },
  { id: 2, name: 'Desk lamp', price: 850 },
  { id: 3, name: 'Water bottle', price: 300 },
];
const cart = new Map();
const root = path.join(__dirname, 'public');

function sendJson(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 10000) reject(new Error('body too large'));
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        reject(new Error('invalid json'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/health') {
    return sendJson(res, 200, { status: 'ok' });
  }
  if (req.method === 'GET' && url.pathname === '/api/products') {
    return sendJson(res, 200, products);
  }
  if (req.method === 'GET' && url.pathname === '/api/cart') {
    return sendJson(res, 200, [...cart.values()]);
  }
  if (req.method === 'POST' && url.pathname === '/api/cart') {
    try {
      const body = await readJson(req);
      const product = products.find((item) => item.id === Number(body.productId));
      if (!product) return sendJson(res, 400, { error: 'unknown product' });
      const current = cart.get(product.id) || { ...product, quantity: 0 };
      current.quantity += 1;
      cart.set(product.id, current);
      return sendJson(res, 201, current);
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }
  if (req.method === 'DELETE' && url.pathname === '/api/cart') {
    cart.clear();
    res.writeHead(204);
    return res.end();
  }

  const filename = url.pathname === '/' ? 'index.html' : path.basename(url.pathname);
  const filepath = path.join(root, filename);
  if (!filepath.startsWith(root + path.sep) && filepath !== path.join(root, 'index.html')) {
    return sendJson(res, 404, { error: 'not found' });
  }
  fs.readFile(filepath, (error, data) => {
    if (error) return sendJson(res, 404, { error: 'not found' });
    const type = filepath.endsWith('.js') ? 'text/javascript' : 'text/html';
    res.writeHead(200, { 'content-type': type + '; charset=utf-8' });
    res.end(data);
  });
});

server.listen(Number(process.env.PORT || 4173), '127.0.0.1');
