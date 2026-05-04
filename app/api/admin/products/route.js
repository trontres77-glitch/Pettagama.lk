import { NextResponse } from 'next/server';
import { initDB, query } from '@/lib/db';
import { getAuthFromRequest } from '@/lib/auth';
import { getProducts } from '@/models/Product';

export async function GET(request) {
  try {
    const auth = getAuthFromRequest(request);
    if (!auth || auth.role !== 'admin')
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await initDB();
    const { searchParams } = new URL(request.url);
    // Admin can see all products including inactive
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = (page - 1) * limit;

    let conditions = [];
    let params = [];
    let idx = 1;

    if (category && category !== 'All') {
      conditions.push(`category = $${idx++}`);
      params.push(category);
    }
    if (search) {
      conditions.push(`(name ILIKE $${idx} OR description ILIKE $${idx})`);
      params.push(`%${search}%`);
      idx++;
    }

    const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
    const countRes = await query(`SELECT COUNT(*) FROM products ${where}`, params);
    const total = parseInt(countRes.rows[0].count);

    params.push(limit, offset);
    const res = await query(
      `SELECT * FROM products ${where} ORDER BY created_at DESC LIMIT $${idx} OFFSET $${idx + 1}`,
      params
    );

    return NextResponse.json({ products: res.rows, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    console.error('Admin products GET error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
