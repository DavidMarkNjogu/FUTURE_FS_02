"use client";

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, X } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  confirmColor?: string;
}

const modalVariants: any = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { type: "tween", duration: 0.15, ease: "easeOut" } 
  },
  exit: { 
    opacity: 0, 
    scale: 0.98, 
    transition: { type: "tween", duration: 0.1, ease: "easeIn" } 
  }
};

export default function ConfirmationModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText = 'Confirm', 
  confirmColor = 'bg-red-600 text-white border-[0.5px] border-red-600 hover:bg-red-700' 
}: ConfirmationModalProps) {
  
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden'; 
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset'; 
    };
  }, [isOpen, onClose]);

  const isDestructive = confirmColor.includes('red');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop (Strict solid color, NO blur) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#020617]/90"
          />

          {/* Modal Panel (Flat Geometry, No Shadows) */}
          <motion.div 
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative bg-[#020617] border-[0.5px] border-slate-700/60 w-full max-w-md pointer-events-auto"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Header Area */}
            <div className="border-b-[0.5px] border-slate-700/60 px-6 py-4 flex justify-between items-center bg-[#020617]">
              <div className="flex items-center gap-3">
                <div className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border-[0.5px] ${isDestructive ? 'bg-red-900/20 text-red-400 border-red-500/20' : 'bg-indigo-900/20 text-indigo-400 border-indigo-500/20'}`}>
                  {isDestructive ? <AlertTriangle size={16} /> : <Info size={16} />}
                </div>
                <h3 className="text-sm font-medium text-slate-100" id="modal-title">
                  {title}
                </h3>
              </div>
              <button onClick={onClose} className="text-slate-500 hover:text-indigo-400 transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Content Area */}
            <div className="px-6 py-6 bg-[#020617]">
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                {message}
              </p>
            </div>

            {/* Action Footer */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t-[0.5px] border-slate-700/60 bg-slate-900/30">
              <button
                type="button"
                className="px-5 py-2 text-xs font-medium text-slate-300 bg-transparent border-[0.5px] border-slate-700 rounded-none hover:border-slate-500 hover:text-slate-200 transition-colors"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="button"
                className={`px-5 py-2 text-xs font-medium transition-colors flex items-center gap-2 rounded-none border-[0.5px] ${confirmColor}`}
                onClick={onConfirm}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
