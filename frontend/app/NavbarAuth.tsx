'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface UserInfo {
  email: string;
  name?: string;
  role?: string;
}

export default function NavbarAuth() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('auth-change'));
    router.refresh();
  };

  // ป้องกันหน้าจอกระพริบ/Hydration mismatch ตอนโหลดครั้งแรก
  if (!mounted) {
    return <div className="h-10 w-40" />;
  }

  // ✅ กรณีล็อกอินแล้ว: เอาปุ่ม Login ออก โชว์อีเมล + เปลี่ยนปุ่มเป็น Logout
  if (user) {
    return (
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* แสดงชื่ออีเมล */}
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="max-w-[140px] truncate font-medium text-slate-200 sm:max-w-[220px]">
            {user.email}
          </span>
          {user.role === 'ADMIN' && (
            <Link href="/admin" className="hidden rounded-full bg-fuchsia-500/20 px-2 py-0.5 text-[10px] font-semibold text-fuchsia-300 sm:inline-block">
              ADMIN
            </Link>
          )}
        </div>

        {/* ปุ่ม Logout (แทนตำแหน่ง Register) */}
        <button
          type="button"
          onClick={handleLogout}
          className="cursor-pointer rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-900/30 transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Logout
        </button>
      </div>
    );
  }

  // กรณียังไม่ได้ล็อกอิน: แสดงปุ่ม Login และ Register ตามเดิม
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <Link
        href="/login"
        className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:brightness-110"
      >
        Login
      </Link>

      <Link
        href="/register"
        className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md transition hover:-translate-y-0.5 hover:bg-slate-100"
      >
        Register
      </Link>
    </div>
  );
}