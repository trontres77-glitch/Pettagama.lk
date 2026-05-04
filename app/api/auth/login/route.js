import { NextResponse } from 'next/server';
import { query, initDB } from '@/lib/db';
import { checkUserPassword, createUser, findUserByEmail } from '@/models/User';
import { signToken, comparePassword } from '@/lib/auth';
import bcrypt from 'bcryptjs';

// Hardcoded admin credentials as fallback (used when DB is unavailable or admin not seeded)
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@pettagama.lk').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@Pettagama2024!';

export async function POST(request) {
  const { email, password } = await request.json();
  if (!email || !password)
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });

  // Try database first
  try {
    await initDB();
    const res = await query('SELECT * FROM users WHERE email = $1 AND is_active = true LIMIT 1', [email.toLowerCase()]);
    let user = res.rows[0];

    // If no admin found in DB, auto-create the admin account
    if (!user && email.toLowerCase() === ADMIN_EMAIL) {
      try {
        user = await createUser({ name: 'Pettagama Admin', email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' });
        // Re-fetch to get hashed password
        const refetch = await query('SELECT * FROM users WHERE email = $1 LIMIT 1', [ADMIN_EMAIL]);
        user = refetch.rows[0];
      } catch (createErr) {
        console.error('Auto-create admin failed:', createErr);
      }
    }

    if (user) {
      const isMatch = await checkUserPassword(user, password);
      if (isMatch) {
        if (user.role !== 'admin')
          return NextResponse.json({ error: 'Access denied. Admin accounts only.' }, { status: 403 });
        const token = signToken({ userId: user.id, role: user.role, name: user.name });
        return NextResponse.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
      }
    }
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (dbError) {
    console.error('DB error during login, trying fallback:', dbError.message);

    // Fallback: hardcoded admin credentials when DB is down
    if (email.toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = signToken({ userId: 1, role: 'admin', name: 'Pettagama Admin' });
      return NextResponse.json({
        token,
        user: { id: 1, name: 'Pettagama Admin', email: ADMIN_EMAIL, role: 'admin' },
        warning: 'Database unavailable — running in limited mode',
      });
    }
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }
}
