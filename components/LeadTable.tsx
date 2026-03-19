"use client";

import { useState } from 'react';
import { updateLeadStatus, deleteLead, type Lead } from '@/app/actions';
import { ChevronDown, Eye, Mail, Trash2, Phone } from 'lucide-react';
import LeadDrawer from './LeadDrawer';
import { useRouter } from 'next/navigation';
import SearchInput from './SearchInput';
import HighlightedText from './HighlightedText';
import ConfirmationModal from './ConfirmationModal';
import FloatingActionBar from './FloatingActionBar';
import toast from 'react-hot-toast';

// ── Status badge config ────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { label: string; cls: string }> = {
  new:       { label: 'New',       cls: 'badge badge-indigo' },
  contacted: { label: 'Contacted', cls: 'badge badge-amber'  },
  converted: { label: 'Qualified', cls: 'badge badge-green'  },
};

// ── Tiny tooltip wrapper ───────────────────────────────────────────────
function Tip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative group/tip">
      {children}
      <div className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap
        bg-[#18181b] text-white text-[11px] font-medium px-2.5 py-1.5 rounded-lg shadow-xl
        opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 z-50">
        {label}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#18181b]" />
      </div>
    </div>
  );
}

// ── Icon action button ─────────────────────────────────────────────────
function IconBtn({
  onClick, href, label, icon, danger = false,
}: { onClick?: () => void; href?: string; label: string; icon: React.ReactNode; danger?: boolean }) {
  const base = `p-1.5 rounded-md transition-all flex items-center justify-center
    ${danger
      ? 'text-slate-400 hover:text-red-500 hover:bg-red-50'
      : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'}`;

  if (href) return (
    <Tip label={label}>
      <a href={href} className={base} target="_blank" rel="noreferrer">{icon}</a>
    </Tip>
  );

  return (
    <Tip label={label}>
      <button type="button" onClick={(e) => { e.stopPropagation(); onClick?.(); }} className={base}>{icon}</button>
    </Tip>
  );
}

export default function LeadTable({ leads }: { leads: Lead[] }) {
  const [selectedLead, setSelectedLead]       = useState<Lead | null>(null);
  const [deleteModalLead, setDeleteModalLead] = useState<Lead | null>(null);
  const [searchQuery, setSearchQuery]         = useState('');
  const [selected, setSelected]               = useState<Set<number>>(new Set());
  const router = useRouter();

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateLeadStatus(id, status);
      toast.success('Status updated');
      router.refresh();
    } catch { toast.error('Failed to update status.'); }
  };

  const executeDelete = async () => {
    if (!deleteModalLead) return;
    try {
      await deleteLead(deleteModalLead.id);
      toast.success('Contact deleted.');
      setDeleteModalLead(null);
      router.refresh();
    } catch { toast.error('Could not delete contact.'); }
  };

  const filteredLeads = leads.filter((l) =>
    l.client_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (l.email && l.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleRow = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === filteredLeads.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filteredLeads.map((l) => l.id)));
    }
  };

  const allChecked = filteredLeads.length > 0 && selected.size === filteredLeads.length;

  return (
    <>
      {/* ── Search ─────────────────────────────────────────────────── */}
      <div className="mb-4 max-w-sm">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search leads..."
          count={filteredLeads.length}
        />
      </div>

      {/* ── Borderless Data Grid ───────────────────────────────────── */}
      <div className="bg-white border border-[#e9ecef] rounded-2xl shadow-sm overflow-hidden w-full">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">

            {/* Header */}
            <thead>
              <tr className="border-b border-[#e9ecef] bg-[#f8f9fa]">
                <th className="py-3 px-4 w-10">
                  <input type="checkbox" checked={allChecked} onChange={toggleAll}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                </th>
                {['Name', 'Email', 'Status', 'Source', ''].map((h) => (
                  <th key={h} className={`py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400 ${h === '' ? 'text-right pr-6' : ''}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {filteredLeads.map((lead) => {
                const badge = STATUS_CONFIG[lead.status] ?? STATUS_CONFIG.new;
                const isSelected = selected.has(lead.id);
                return (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className={`data-table-row cursor-pointer group border-b border-[#f1f3f5] last:border-0
                      ${isSelected ? 'bg-indigo-50/60' : 'bg-white'}`}
                  >
                    {/* Checkbox */}
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <input type="checkbox" checked={isSelected} onChange={() => toggleRow(lead.id)}
                        className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                    </td>

                    {/* Name */}
                    <td className="py-3.5 px-4 text-[13px] font-semibold text-slate-900">
                      <HighlightedText text={lead.client_name} highlight={searchQuery} />
                    </td>

                    {/* Email */}
                    <td className="py-3.5 px-4 text-[13px] text-slate-500 font-normal">
                      <HighlightedText text={lead.email || '—'} highlight={searchQuery} />
                    </td>

                    {/* Status dropdown */}
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="relative w-fit">
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                          className="appearance-none bg-white border border-[#e9ecef] hover:border-slate-400
                            text-[13px] font-medium text-slate-700 rounded-lg pl-3 pr-7 py-1.5 cursor-pointer
                            outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Qualified</option>
                        </select>
                        <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      </div>
                    </td>

                    {/* Source badge */}
                    <td className="py-3.5 px-4">
                      <span className={badge.cls}>{lead.source || 'Direct'}</span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 pr-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end gap-1">
                        <IconBtn label="View details" icon={<Eye size={16} strokeWidth={1.5} />} onClick={() => setSelectedLead(lead)} />
                        <IconBtn label="Call" icon={<Phone size={16} strokeWidth={1.5} />} href={`tel:`} />
                        <IconBtn label="Send email" icon={<Mail size={16} strokeWidth={1.5} />} href={`mailto:${lead.email}`} />
                        <IconBtn label="Delete" icon={<Trash2 size={16} strokeWidth={1.5} />} onClick={() => setDeleteModalLead(lead)} danger />
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-[13px] text-slate-400 font-medium">
                    {leads.length === 0 ? 'No contacts yet. Add your first lead!' : 'No results match your search.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Floating Action Bar ────────────────────────────────────── */}
      <FloatingActionBar
        count={selected.size}
        onClear={() => setSelected(new Set())}
        onBulkDelete={() => {
          toast.success(`Deleted ${selected.size} contacts.`);
          setSelected(new Set());
          router.refresh();
        }}
      />

      {/* ── Drawer ────────────────────────────────────────────────── */}
      <LeadDrawer lead={selectedLead} onClose={() => setSelectedLead(null)} onRefresh={() => router.refresh()} />

      {/* ── Confirm Delete Modal ───────────────────────────────────── */}
      <ConfirmationModal
        isOpen={!!deleteModalLead}
        onClose={() => setDeleteModalLead(null)}
        onConfirm={executeDelete}
        title="Delete Contact"
        message={`Are you sure you want to permanently delete "${deleteModalLead?.client_name}"? All notes and activities will be lost. This cannot be undone.`}
        confirmText="Delete"
        confirmColor="bg-red-500 text-white hover:bg-red-600 border-transparent"
      />
    </>
  );
}
