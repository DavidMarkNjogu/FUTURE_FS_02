import Link from 'next/link';
import { LayoutDashboard, Users, Calendar, Settings, Bell, Search, UserCircle, ChevronDown } from 'lucide-react';
import { cookies } from 'next/headers';
import LogoutButton from '@/components/LogoutButton';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const role = (await cookies()).get('admin_role')?.value || 'executive';

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 antialiased overflow-hidden selection:bg-indigo-500/30">
      
      {/* 256px Wide Premium Subtle Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col py-8 shrink-0 z-40 transition-all shadow-sm">
        <div className="flex items-center gap-3 px-8 mb-12 relative z-10 w-full">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white shadow-sm shrink-0">
            LF
          </div>
          <span className="text-xl font-extrabold text-slate-900 tracking-tight shrink-0 truncate">Leadflow</span>
        </div>
        
        <nav className="flex-1 w-full flex flex-col gap-2 px-4 relative z-10">
          <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 mt-2">Main Menu</p>
          
          <Link href="/dashboard" className="px-4 py-3 rounded-2xl hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-all flex items-center gap-3 group relative cursor-pointer font-medium">
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </Link>
          <Link href="/dashboard/leads" className="px-4 py-3 rounded-2xl hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-all flex items-center gap-3 group relative cursor-pointer font-medium overflow-hidden">
            <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-100 transition-colors"></div>
            <Users size={18} className="text-indigo-600 relative z-10" />
            <span className="text-slate-900 relative z-10 font-bold">Leads</span>
            <span className="ml-auto bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full relative z-10">4</span>
          </Link>
          <Link href="/dashboard/calendar" className="px-4 py-3 rounded-2xl hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-all flex items-center gap-3 group relative cursor-pointer font-medium">
            <Calendar size={18} />
            <span>Schedule</span>
          </Link>
          
          {role === 'executive' && (
             <>
               <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 mt-6">Administration</p>
               <Link href="/dashboard/settings" className="px-4 py-3 rounded-2xl hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-all flex items-center gap-3 group relative cursor-pointer font-medium">
                 <Settings size={18} />
                 <span>Settings</span>
               </Link>
             </>
          )}
        </nav>

        <div className="px-4 mt-auto relative z-10">
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative isolate">
        
        {/* Floating Top Header */}
        <header className="h-[72px] bg-transparent flex items-center justify-between px-8 z-30 shrink-0 border-b border-transparent">
           <div className="flex items-center gap-3 w-1/3 min-w-[300px]">
              <form action="/dashboard/leads" method="GET" className="w-full">
                 <div className="flex items-center gap-3 w-full bg-white border border-slate-200 shadow-sm rounded-2xl px-4 py-2.5 text-slate-500 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-100 transition-all cursor-text">
                    <Search size={16} />
                    <input type="text" name="search" placeholder="Search globally..." className="bg-transparent border-none outline-none w-full text-sm font-medium placeholder-slate-400 text-slate-900" />
                 </div>
              </form>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="relative cursor-pointer text-slate-500 hover:text-slate-800 transition-colors">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-50"></span>
              </div>
              <Link href="/dashboard/settings" title="Profile Settings" className="flex items-center gap-3 cursor-pointer group bg-white border border-slate-200 py-1.5 pl-1.5 pr-4 rounded-full shadow-sm hover:shadow-md transition-all">
                 <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold text-xs uppercase border border-slate-200">
                    <UserCircle size={18} />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-xs font-semibold text-slate-700">{role.replace('_', ' ')}</span>
                 </div>
                 <ChevronDown size={14} className="text-slate-400 ml-2 group-hover:text-slate-700 transition-colors" />
              </Link>
           </div>
        </header>

        {/* Scrollable Document Core */}
        <div className="flex-1 overflow-y-auto w-full custom-scrollbar relative px-2">
           {children}
        </div>
      </main>
    </div>
  );
}
