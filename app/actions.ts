"use server";

import pool from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { RowDataPacket } from 'mysql2';

export interface Activity {
  id: number;
  activity_type: string;
  description: string;
  created_at: string;
}

export interface Lead {
  id: number;
  client_name: string;
  email: string;
  source: string;
  status: string;
  notes: string;
  follow_up_date: string | null;
  lead_score: number;
  last_contacted: string | null;
  created_at: string;
  updated_at: string;
}

export async function logActivity(leadId: number, type: string, description: string) {
  await pool.query('INSERT INTO lead_activities (lead_id, activity_type, description) VALUES (?, ?, ?)', [leadId, type, description]);
}

export async function getLeadActivities(leadId: number): Promise<Activity[]> {
  const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM lead_activities WHERE lead_id = ? ORDER BY created_at DESC', [leadId]);
  return rows as Activity[];
}

export async function getLeads(): Promise<Lead[]> {
  const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM leads ORDER BY created_at DESC');
  return rows as Lead[];
}

export async function addLead(formData: FormData) {
  const client_name = formData.get('client_name') as string;
  const email = formData.get('email') as string;
  const source = formData.get('source') as string;
  const notes = formData.get('notes') as string;

  if (!client_name || !email) throw new Error("Client Name and Email are required.");
  if (!email.includes('@')) throw new Error("Invalid email format.");

  const [result]: any = await pool.query(
    'INSERT INTO leads (client_name, email, source, notes) VALUES (?, ?, ?, ?)',
    [client_name, email, source, notes]
  );
  
  await logActivity(result.insertId, 'note', `Lead captured practically. Initial records stored.`);
  revalidatePath('/dashboard/leads');
}

export async function updateLeadStatus(id: number, status: string) {
  await pool.query('UPDATE leads SET status = ?, last_contacted = CURRENT_TIMESTAMP WHERE id = ?', [status, id]);
  await logActivity(id, 'status_change', `Status formally updated to ${status}`);
  revalidatePath('/dashboard/leads');
}

export async function updateLeadNotes(id: number, notes: string) {
  await pool.query('UPDATE leads SET notes = ?, last_contacted = CURRENT_TIMESTAMP WHERE id = ?', [notes, id]);
  await logActivity(id, 'note', notes);
  revalidatePath('/dashboard/leads');
}

export async function deleteLead(id: number) {
  await pool.query('DELETE FROM leads WHERE id = ?', [id]);
  revalidatePath('/dashboard/leads');
}

export async function getDashboardMetrics() {
  const [leadCount] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM leads');
  const [hotLeads] = await pool.query<RowDataPacket[]>(`
    SELECT COUNT(*) as count FROM leads 
    WHERE status = 'converted' OR follow_up_date <= DATE_ADD(NOW(), INTERVAL 24 HOUR)
  `);
  const [activityScore] = await pool.query<RowDataPacket[]>(`
    SELECT COUNT(*) as count FROM lead_activities 
    WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
  `);

  return {
    total: leadCount[0].count,
    hotLeads: hotLeads[0].count,
    activityScore: activityScore[0].count
  };
}
