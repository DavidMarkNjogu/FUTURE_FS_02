"use client";

import { Search, XCircle } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  count?: number | null;
}

export default function SearchInput({ value, onChange, placeholder = "Search matrices...", count = null }: SearchInputProps) {
  return (
    <div className="relative group min-w-[280px]">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search size={14} className="text-slate-500 group-focus-within:text-indigo-500 transition-colors" />
      </div>
      <input
        type="text"
        className="block w-full pl-9 pr-12 py-2 bg-[#020617] border border-slate-800/60 rounded-xl leading-5 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs font-light text-slate-200 transition-all shadow-sm hover:border-slate-700 font-sans"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      
      {/* Right Actions */}
      <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-2">
        {value && (
          <button 
            onClick={() => onChange('')}
            className="text-slate-500 hover:text-slate-300 focus:outline-none"
          >
            <XCircle size={14} />
          </button>
        )}
        {count !== null && (
          <span className="bg-slate-900 text-slate-400 text-[9px] font-bold px-1.5 py-0.5 rounded border border-slate-800/80">
            {count} Nodes
          </span>
        )}
      </div>
    </div>
  );
}
