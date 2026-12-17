'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { clearAuth, getStoredUser } from '@/lib/auth';
import type { UserInfo } from '@/lib/types';

export default function AuthStatusBar() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const router = useRouter();

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    router.refresh();
  };

  if (!user) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-4 py-2 text-sm font-medium text-indigo-200 backdrop-blur transition hover:bg-indigo-500/30 hover:text-white"
      >
        เข้าสู่ระบบ
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 sm:inline-block">
        {user.email} ({user.role})
      </span>
      <button
        type="button"
        onClick={handleLogout}
        className="rounded-full border border-rose-400/30 bg-rose-500/20 px-4 py-2 text-sm font-medium text-rose-200 transition hover:bg-rose-500/30 hover:text-white"
      >
        ออกจากระบบ
      </button>
    </div>
  );
}