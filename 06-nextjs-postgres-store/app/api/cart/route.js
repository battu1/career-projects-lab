import { pool } from '../../../lib/db';

const DEMO_OWNER = 'local-demo';

export async function GET() {
  try {
    const result = await pool.query(
      'SELECT p.id AS product_id, p.name, ci.quantity FROM cart_items ci JOIN products p ON p.id = ci.product_id WHERE ci.demo_owner = $1 ORDER BY p.id',
      [DEMO_OWNER]
    );
    return Response.json(result.rows);
  } catch {
    return Response.json({ error: 'Database unavailable' }, { status: 503 });
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const productId = Number(body.productId);
  if (!Number.isInteger(productId) || productId < 1) {
    return Response.json({ error: 'productId must be a positive integer' }, { status: 400 });
  }

  try {
    const product = await pool.query('SELECT id FROM products WHERE id = $1', [productId]);
    if (product.rowCount === 0) {
      return Response.json({ error: 'Product not found' }, { status: 404 });
    }
    await pool.query(
      'INSERT INTO cart_items (demo_owner, product_id, quantity) VALUES ($1, $2, 1) ON CONFLICT (demo_owner, product_id) DO UPDATE SET quantity = cart_items.quantity + 1',
      [DEMO_OWNER, productId]
    );
    return Response.json({ productId, status: 'added' }, { status: 201 });
  } catch {
    return Response.json({ error: 'Database unavailable' }, { status: 503 });
  }
}
