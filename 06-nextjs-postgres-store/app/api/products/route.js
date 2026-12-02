import { pool } from '../../../lib/db';

export async function GET() {
  try {
    const result = await pool.query(
      'SELECT id, name, price_cents FROM products ORDER BY id'
    );
    return Response.json(result.rows);
  } catch {
    return Response.json({ error: 'Database unavailable' }, { status: 503 });
  }
}
