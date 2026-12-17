'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface UserInfo {
  email: string;
  role: string;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    // 1. ยังไม่ Login -> ดีดไปหน้า /login
    if (!token || !savedUser) {
      router.replace('/login');
      return;
    }

    try {
      const parsedUser: UserInfo = JSON.parse(savedUser);

      // 2. Login แล้ว แต่ไม่ใช่ ADMIN -> ดีดกลับหน้าแรก
      if (parsedUser.role !== 'ADMIN') {
        router.replace('/');
        return;
      }

      // 3. ผ่านเงื่อนไข -> อนุญาตให้เข้าใช้งาน
      setUser(parsedUser);
      setAuthorized(true);
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.replace('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('auth-change'));
    router.replace('/login');
  };

  // ระหว่างเช็กสิทธิ์ แสดงหน้าโหลดเปล่าๆ เพื่อไม่ให้ UI หลังบ้านแวบออกมา
  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900 px-6 py-4 text-sm">
          <span className="h-3 w-3 animate-ping rounded-full bg-fuchsia-400" />
          <span>กำลังตรวจสอบสิทธิ์ผู้ดูแลระบบ...</span>
        </div>
      </div>
    );
  }

  const menuItems = [
    { label: 'ภาพรวม (Dashboard)', href: '/admin' },
    { label: 'จัดการสินค้า', href: '/admin/products' },
    { label: 'ตั้งค่ารูปหน้าปก', href: '/admin/hero' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      {/* Sidebar ฝั่งซ้าย */}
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
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500/20 to-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30'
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

      {/* พื้นที่แสดงเนื้อหาแต่ละหน้าใน /admin */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-8">{children}</main>
    </div>
  );
}