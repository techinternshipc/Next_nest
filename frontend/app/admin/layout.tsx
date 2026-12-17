'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { clearAuth, getStoredUser } from '@/lib/auth';
import type { UserInfo } from '@/lib/types';

function AdminLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900 px-6 py-4 text-sm">
        <span className="h-3 w-3 animate-ping rounded-full bg-fuchsia-400" />
        <span>กำลังตรวจสอบสิทธิ์ผู้ดูแลระบบ...</span>
      </div>
    </div>
  );
}

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const storedUser = getStoredUser();

    if (!storedUser) {
      router.replace('/login');
      return;
    }

    if (storedUser.role !== 'ADMIN') {
      router.replace('/');
      return;
    }

    setUser(storedUser);
    setAuthorized(true);
  }, [router]);

  const handleLogout = () => {
    clearAuth();
    router.replace('/login');
  };

  if (!authorized) {
    return <AdminLoadingFallback />;
  }

  const menuItems = [
    { label: 'ภาพรวม (Dashboard)', href: '/admin' },
    { label: 'จัดการสินค้า', href: '/admin/products' },
    { label: 'ตั้งค่ารูปหน้าปก', href: '/admin/hero' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <aside className="flex w-64 shrink-0 flex-col border-r border-white/10 bg-slate-900/80 p-5 backdrop-blur-xl">
        <div className="mb-8 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 font-bold">
            ✦
          </div>
          <div>
            <p className="text-sm font-bold text-white">Admin Panel</p>
            <p className="max-w-[150px] truncate text-xs text-slate-400">
              {user?.email}
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5">
          {menuItems.map((item) => {
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'border border-fuchsia-500/30 bg-gradient-to-r from-indigo-500/20 to-fuchsia-500/20 text-fuchsia-300'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 pt-4">
          <Link
            href="/"
            className="block rounded-xl border border-white/10 px-4 py-2 text-center text-xs font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            ← กลับไปหน้าบ้าน
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full cursor-pointer rounded-xl bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/25"
          >
            ออกจากระบบ
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 sm:p-8">{children}</main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AdminLoadingFallback />}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}