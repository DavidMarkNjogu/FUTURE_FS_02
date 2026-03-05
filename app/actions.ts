"use server";

import pool from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { RowDataPacket } from 'mysql2';

export interface Lead {
  id: number;
  client_name: string;
  email: string;
  source: string;
  status: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export async function addLead(formData: FormData) {
  const client_name = formData.get('client_name') as string;
  const email = formData.get('email') as string;
  const source = formData.get('source') as string;
  const notes = formData.get('notes') as string;

  if (!client_name || !email) {
    throw new Error("Client Name and Email are required.");
  }

  // Simple TypeScript (if/else) validation
  if (!email.includes('@') || !email.includes('.')) {
    throw new Error("Invalid email address format.");
  }

  const query = `
    INSERT INTO leads (client_name, email, source, notes)
    VALUES (?, ?, ?, ?)
  `;
  
  await pool.query(query, [client_name, email, source, notes]);
  revalidatePath('/');
}

export async function getLeads(): Promise<Lead[]> {
  const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM leads ORDER BY created_at DESC');
  return rows as Lead[];
}

export async function updateLeadStatus(id: number, status: string) {
  await pool.query('UPDATE leads SET status = ? WHERE id = ?', [status, id]);
  revalidatePath('/');
}

export async function updateLeadNotes(id: number, notes: string) {
  await pool.query('UPDATE leads SET notes = ? WHERE id = ?', [notes, id]);
  revalidatePath('/');
}

export async function deleteLead(id: number) {
  await pool.query('DELETE FROM leads WHERE id = ?', [id]);
  revalidatePath('/');
}
