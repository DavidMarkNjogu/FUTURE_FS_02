"use server";

import pool from '@/lib/db';
import { cookies } from 'next/headers';
import { RowDataPacket } from 'mysql2';

export async function loginAction(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return { error: 'Missing credentials' };
  }

  const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM admins WHERE username = ? AND password_hash = ?', [username, password]);

  if (rows.length > 0) {
    (await cookies()).set('admin_session', String(rows[0].id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    });
    (await cookies()).set('admin_role', rows[0].role || 'executive', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    });
    return { success: true };
  } else {
    return { error: 'Invalid username or password' };
  }
}

export async function signupAction(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;
  const role = formData.get('role') as string;

  if (!username || !password || !role) {
    return { error: 'Missing identity parameters' };
  }

  try {
    const [result]: any = await pool.query(
      'INSERT INTO admins (username, password_hash, role) VALUES (?, ?, ?)',
      [username, password, role]
    );
    
    (await cookies()).set('admin_session', String(result.insertId), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    });
    (await cookies()).set('admin_role', role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    });
    return { success: true };
  } catch (error) {
    return { error: 'That username is already taken.' };
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
  cookieStore.delete('admin_role');
}
