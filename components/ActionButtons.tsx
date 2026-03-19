"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, Edit2, Trash2, Download, ShieldCheck, CreditCard } from 'lucide-react';

interface ActionButtonProps {
  onClick?: () => void;
  href?: string;
  icon: React.ReactNode;
  title?: string;
  variant?: 'primary' | 'danger' | 'neutral';
  disabled?: boolean;
}

const ActionButton = ({ onClick, href, icon, title, variant = 'primary', disabled = false }: ActionButtonProps) => {
  const baseClass = "p-1.5 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed rounded-none border-[0.5px]";
  
  const variants = {
    primary: "border-indigo-500/20 bg-transparent text-indigo-400 hover:border-indigo-500 hover:text-indigo-400",
    danger: "border-slate-700/50 bg-transparent text-slate-400 hover:border-red-500 hover:text-red-500 hover:bg-red-500/10",
    neutral: "border-slate-700/50 bg-transparent text-slate-400 hover:border-slate-500 hover:text-slate-200"
  };

  if (href && !disabled) {
    return (
      <Link href={href} className={`${baseClass} ${variants[variant]}`} title={title}>
        {icon}
      </Link>
    );
  }

  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      type="button" 
      onClick={(e) => {
        e.stopPropagation(); 
        if (onClick) onClick();
      }} 
      disabled={disabled}
      className={`${baseClass} ${variants[variant]}`}
      title={title}
    >
      {icon}
    </motion.button>
  );
};

export const ActionGroup = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center justify-end gap-1.5">
    {children}
  </div>
);

// Preset Exports using Lucide Icons mapped natively to Flat Geometry Guidelines
export const ViewBtn = (props: Partial<ActionButtonProps>) => <ActionButton icon={<Eye size={14} />} title="View Matrix" variant="primary" {...props} />;
export const EditBtn = (props: Partial<ActionButtonProps>) => <ActionButton icon={<Edit2 size={14} />} title="Edit" variant="neutral" {...props} />;
export const DeleteBtn = (props: Partial<ActionButtonProps>) => <ActionButton icon={<Trash2 size={14} />} title="Destructive Delete" variant="danger" {...props} />;
export const DownloadBtn = (props: Partial<ActionButtonProps>) => <ActionButton icon={<Download size={14} />} title="Download" variant="neutral" {...props} />;
export const VerifyBtn = (props: Partial<ActionButtonProps>) => <ActionButton icon={<ShieldCheck size={14} />} title="Verify" variant="primary" {...props} />;
export const PayBtn = (props: Partial<ActionButtonProps>) => <ActionButton icon={<CreditCard size={14} />} title="Process" variant="primary" {...props} />;
