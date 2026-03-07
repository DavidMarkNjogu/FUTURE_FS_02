"use client";

import { useState } from 'react';
import { updateLeadStatus, updateLeadNotes, deleteLead, type Lead } from '@/app/actions';

export default function LeadTable({ leads }: { leads: Lead[] }) {
  const [editingNotesId, setEditingNotesId] = useState<number | null>(null);
  const [notesTemp, setNotesTemp] = useState<string>('');

  const handleStatusChange = async (id: number, status: string) => {
    await updateLeadStatus(id, status);
  };

  const handleNotesBlur = async (id: number) => {
    if (editingNotesId !== null) {
      await updateLeadNotes(id, notesTemp);
      setEditingNotesId(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      await deleteLead(id);
    }
  };

  if (leads.length === 0) {
    return (
      <div className="p-8 text-center bg-white/5 border border-white/10 rounded-xl backdrop-blur-md">
        <p className="text-gray-400">No leads found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-white/5">
            <th className="p-4 font-semibold text-gray-300">Client Name</th>
            <th className="p-4 font-semibold text-gray-300">Email</th>
            <th className="p-4 font-semibold text-gray-300">Source</th>
            <th className="p-4 font-semibold text-gray-300">Status</th>
            <th className="p-4 font-semibold text-gray-300 w-1/3">Notes</th>
            <th className="p-4 font-semibold text-gray-300">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
              <td className="p-4">{lead.client_name}</td>
              <td className="p-4 text-gray-400">{lead.email}</td>
              <td className="p-4">
                <span className="px-2 py-1 text-xs rounded-md bg-white/10 text-gray-300">
                  {lead.source || 'N/A'}
                </span>
              </td>
              <td className="p-4">
                <select
                  value={lead.status}
                  onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                  className="bg-black border border-white/20 text-white rounded p-1 outline-none focus:border-emerald-500"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                </select>
              </td>
              <td className="p-4">
                {editingNotesId === lead.id ? (
                  <textarea
                    autoFocus
                    className="w-full bg-black/50 border border-emerald-500 text-white rounded p-2 outline-none min-h-[60px]"
                    value={notesTemp}
                    onChange={(e) => setNotesTemp(e.target.value)}
                    onBlur={() => handleNotesBlur(lead.id)}
                    rows={2}
                  />
                ) : (
                  <div
                    onClick={() => {
                      setEditingNotesId(lead.id);
                      setNotesTemp(lead.notes || '');
                    }}
                    className="cursor-text min-h-[40px] text-gray-400 hover:text-gray-200"
                  >
                    {lead.notes || 'Click to add notes...'}
                  </div>
                )}
              </td>
              <td className="p-4">
                <button
                  onClick={() => handleDelete(lead.id)}
                  className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
