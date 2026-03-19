"use client";

import { logoutAction } from '@/app/login/actions';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    router.push('/');
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full px-4 py-3 rounded-2xl hover:bg-red-50 hover:text-red-600 text-slate-600 transition-all flex items-center gap-3 group cursor-pointer font-medium"
    >
      <LogOut size={18} className="group-hover:text-red-500" />
      <span>Logout</span>
    </button>
  );
}
