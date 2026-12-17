'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getStoredUser } from '@/lib/auth';
import type { UserInfo } from '@/lib/types';

export default function HeroActions() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const syncAuth = () => setUser(getStoredUser());

    setMounted(true);
    syncAuth();

    // รอรับสัญญาณเมื่อกด Logout จาก Navbar จะได้สลับปุ่มกลับทันทีโดยไม่ต้องรีเฟรชหน้า
    window.addEventListener('auth-change', syncAuth);
    return () => window.removeEventListener('auth-change', syncAuth);
  }, []);

  if (!mounted) {
    return <div className="h-[52px] pt-2" />;
  }

  // หลัง Login แล้ว: แยกปลายทางตาม Role
  if (user) {
    const isAdmin = user.role === 'ADMIN';

    return (
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          href={isAdmin ? '/admin' : '/products'}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:shadow-purple-500/40 hover:brightness-110"
        >
          <span>{isAdmin ? 'ไปที่ระบบ Admin' : 'ดูรายการสินค้าทั้งหมด'}</span>
          <span aria-hidden="true">→</span>
        </Link>

        {isAdmin && (
          <Link
            href="/products"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            ดูหน้าสินค้า
          </Link>
        )}
      </div>
    );
  }

  // ก่อน Login: แสดงปุ่ม Login และ Register ตามเดิม
  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
      <Link
        href="/login"
        className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:shadow-purple-500/40 hover:brightness-110"
      >
        Login
      </Link>

      <Link
        href="/register"
        className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
      >
        Register
      </Link>
    </div>
  );
}