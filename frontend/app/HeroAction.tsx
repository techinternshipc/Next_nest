'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface UserInfo {
  email: string;
  role?: string;
}

export default function HeroActions() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [mounted, setMounted] = useState(false);

  const checkAuth = () => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
        return;
      } catch {
        localStorage.removeItem('user');
      }
    }
    setUser(null);
  };

  useEffect(() => {
    setMounted(true);
    checkAuth();

    // รอรับสัญญาณเมื่อกด Logout จาก Navbar จะได้สลับปุ่มกลับทันทีโดยไม่ต้องรีเฟรชหน้า
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, []);

  if (!mounted) {
    return <div className="h-[52px] pt-2" />;
  }

  // หลัง Login แล้ว: ซ่อนปุ่ม Login / Register แล้วเปลี่ยนเป็นปุ่มไปหน้าสินค้า
  if (user) {
    return (
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:shadow-purple-500/40 hover:brightness-110"
        >
          <span>{user.role === 'ADMIN' ? 'จัดการสินค้าทั้งหมด' : 'ดูรายการสินค้าทั้งหมด'}</span>
          <span aria-hidden="true">→</span>
        </Link>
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