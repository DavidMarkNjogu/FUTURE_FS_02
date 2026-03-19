"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Download, X } from 'lucide-react';

interface Props {
  count: number;
  onClear: () => void;
  onBulkDelete: () => void;
}

export default function FloatingActionBar({ count, onClear, onBulkDelete }: Props) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50
            flex items-center gap-3
            bg-[#18181b] text-white rounded-2xl shadow-2xl
            px-4 py-3 border border-white/10"
        >
          {/* Count bubble */}
          <div className="bg-white text-[#18181b] font-bold text-xs px-2.5 py-1 rounded-full min-w-[28px] text-center">
            {count}
          </div>
          <span className="text-sm text-white/80 font-medium pr-1">
            {count === 1 ? 'contact selected' : 'contacts selected'}
          </span>

          <div className="w-px h-5 bg-white/15" />

          {/* Export */}
          <button
            onClick={() => alert('Export coming soon!')}
            className="flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/10"
          >
            <Download size={14} strokeWidth={1.5} />
            Export
          </button>

          {/* Delete */}
          <button
            onClick={onBulkDelete}
            className="flex items-center gap-1.5 text-sm font-medium text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded-lg hover:bg-red-500/15"
          >
            <Trash2 size={14} strokeWidth={1.5} />
            Delete
          </button>

          <div className="w-px h-5 bg-white/15" />

          {/* Dismiss */}
          <button
            onClick={onClear}
            className="p-1 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Clear selection"
          >
            <X size={14} strokeWidth={1.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
