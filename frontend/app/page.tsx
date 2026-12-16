import { Suspense } from 'react';
import Link from 'next/link';

// 1. แยกส่วนที่ยิง API ออกมาเป็น Component ย่อย
async function BackendStatus() {
  // รองรับทั้งตอนรัน Docker (INTERNAL_API_URL) และรัน Local Windows (NEXT_PUBLIC_API_URL)
  const apiUrl =
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:3001/api';

  try {
    const res = await fetch(`${apiUrl}`, {
      cache: 'no-store',
    });

    if (!res.ok) throw new Error('Failed to fetch');
    const message = await res.text();

    return (
      <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 shadow-inner shadow-emerald-500/10">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span>{message}</span>
      </div>
    );
  } catch {
    return (
      <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm font-medium text-rose-300">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span>ไม่สามารถเชื่อมต่อ Backend ได้</span>
      </div>
    );
  }
}

// 2. หน้าหลักใช้ <Suspense> หุ้ม Component ย่อยไว้
export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 text-white">
      {/* แสง Gradient ด้านหลัง */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-3xl" />

      {/* การ์ดขอบ Gradient */}
      <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-indigo-500/60 via-fuchsia-500/50 to-cyan-400/40 p-[1.5px] shadow-[0_30px_100px_-20px_rgba(168,85,247,0.45)]">
        <div className="flex flex-col items-center rounded-[22px] bg-slate-900/95 p-8 text-center backdrop-blur-xl sm:p-10">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-2xl shadow-lg shadow-purple-900/40">
            🚀
          </div>

          <h1 className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            สถานะการเชื่อมต่อ
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            ระบบจัดการสินค้าและไฟล์สื่อ (Product CMS)
          </p>

          {/* แสดงข้อความระหว่างรอข้อมูลจาก NestJS */}
          <Suspense
            fallback={
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-indigo-400" />
                <span>กำลังเชื่อมต่อกับ Backend...</span>
              </div>
            }
          >
            <BackendStatus />
          </Suspense>

          <div className="mt-8 w-full">
            <Link
              href="/products"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:shadow-purple-500/40 hover:brightness-110"
            >
              <span>ดูรายการสินค้าทั้งหมด</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}