import { Suspense } from 'react';
import Link from 'next/link';

// 1. ส่วนเช็กสถานะการเชื่อมต่อ Backend (ทำงานผ่าน Suspense)
async function BackendStatus() {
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
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span>{message}</span>
      </div>
    );
  } catch {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 text-xs font-medium text-rose-300">
        <span className="h-2 w-2 rounded-full bg-rose-400" />
        <span>ไม่สามารถเชื่อมต่อ Backend ได้</span>
      </div>
    );
  }
}

export default function Home() {
  // 📌 จุดสำหรับเชื่อมต่อ URL รูปภาพหน้าปกจากระบบ Admin ใน Step ถัดไป
  // หากมี URL รูปจาก Backend ให้นำมาใส่ในตัวแปรนี้ ระบบจะแสดงรูปปกแทนการ์ดตัวอย่างทันที
  const heroCoverUrl: string | null = null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* แสง Gradient ฟุ้งด้านหลัง */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[450px] w-[450px] rounded-full bg-fuchsia-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[450px] w-[450px] rounded-full bg-cyan-500/15 blur-3xl" />

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* ซ้าย: โลโก้ */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-lg font-bold shadow-lg shadow-purple-900/40">
              ✦
            </div>
            <span className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
              ProductCMS
            </span>
          </Link>

          {/* กลาง: เมนูนำทาง (Products ลิงก์จริง, ปุ่มอื่นวางโครงไว้ก่อน) */}
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/products"
              className="text-sm font-medium text-slate-200 transition hover:text-fuchsia-300"
            >
              Products
            </Link>
            <button
              type="button"
              className="cursor-pointer text-sm font-medium text-slate-400 transition hover:text-white"
            >
              Resources
            </button>
            <button
              type="button"
              className="cursor-pointer text-sm font-medium text-slate-400 transition hover:text-white"
            >
              Developers
            </button>
            <button
              type="button"
              className="cursor-pointer text-sm font-medium text-slate-400 transition hover:text-white"
            >
              Partners
            </button>
          </div>

          {/* ขวา: ปุ่มค้นหา + Login (แทน Get started) + Register (แทน Download app) */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* ปุ่มไอคอนค้นหา (วางไว้ก่อน ยังไม่ลิงก์) */}
            <button
              type="button"
              aria-label="ค้นหา"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-fuchsia-400/50 hover:bg-white/10 hover:text-white sm:flex"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
                />
              </svg>
            </button>

            {/* Login (แทนตำแหน่งปุ่ม Get started) */}
            <Link
              href="/login"
              className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Login
            </Link>

            {/* Register (แทนตำแหน่งปุ่ม Download app) */}
            <Link
              href="/register"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Register
            </Link>
          </div>
        </nav>
      </header>

      {/* ================= HERO SECTION (2 คอลัมน์ซ้าย-ขวา) ================= */}
      <main className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* คอลัมน์ซ้าย: ข้อความพาดหัว + ปุ่มคู่ */}
          <div className="space-y-6 lg:col-span-6">
            {/* แถบสถานะ Backend */}
            <Suspense
              fallback={
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-slate-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
                  <span>กำลังเชื่อมต่อกับ Backend...</span>
                </div>
              }
            >
              <BackendStatus />
            </Suspense>

            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
                จัดการสินค้าและสื่อ
              </span>
              <br />
              <span className="text-white">ได้ครบจบในที่เดียว</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              ระบบบริหารจัดการสินค้า รูปภาพ เอกสาร PDF และวิดีโอ
              พร้อมระบบแยกสิทธิ์ผู้ดูแลระบบและผู้ใช้งานอย่างปลอดภัย
            </p>

            {/* ปุ่มคู่ทรงแคปซูลตามแบบในภาพ */}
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
          </div>

          {/* คอลัมน์ขวา: กรอบรูปภาพหน้าปกขนาดใหญ่ (รองรับการเปลี่ยนรูปจากระบบ Admin) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-2xl rounded-[2rem] bg-gradient-to-br from-indigo-500/60 via-fuchsia-500/50 to-cyan-400/40 p-[1.5px] shadow-[0_30px_100px_-20px_rgba(168,85,247,0.45)]">
              <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-slate-900/90 backdrop-blur-xl">
                {heroCoverUrl ? (
                  /* แสดงรูปหน้าปกจริงเมื่อ Admin อัปโหลดแล้ว */
                  <img
                    src={heroCoverUrl}
                    alt="Hero Cover"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  /* ภาพกราฟิกเริ่มต้นก่อนตั้งค่ารูปหน้าปก */
                  <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-indigo-950 via-slate-900 to-fuchsia-950/80 p-6 sm:p-8">
                    {/* ลายตารางจางๆ ด้านหลัง */}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />

                    {/* ป้ายด้านบนขวา */}
                    <div className="relative flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-indigo-200 backdrop-blur-md">
                        Hero Cover Preview
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-sm shadow-lg">
                        ✨
                      </span>
                    </div>

                    {/* การ์ดลอยจำลองสไตล์เดียวกับภาพตัวอย่าง */}
                    <div className="relative my-auto space-y-3 py-4">
                      <div className="ml-auto max-w-[260px] rounded-2xl border border-white/15 bg-white/10 p-3.5 text-xs text-slate-100 shadow-xl backdrop-blur-md">
                        <p className="font-semibold text-fuchsia-300">
                          Admin Dashboard Ready
                        </p>
                        <p className="mt-1 text-slate-300">
                          พื้นที่นี้พร้อมรองรับการเปลี่ยนภาพหน้าปกจากระบบ Admin
                        </p>
                      </div>

                      <div className="mr-auto max-w-[270px] rounded-2xl border border-indigo-400/30 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 p-3.5 text-xs text-white shadow-xl backdrop-blur-md">
                        <p className="font-semibold text-cyan-300">
                          MinIO Cloud Storage
                        </p>
                        <p className="mt-1 text-slate-300">
                          รองรับไฟล์รูปภาพความละเอียดสูง PDF และวิดีโอ
                        </p>
                      </div>
                    </div>

                    {/* ปุ่มลัดไปดูสินค้าด้านล่างการ์ด */}
                    <div className="relative flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-xs text-slate-400">
                        แนะนำขนาดภาพหน้าปก: 1200 × 900 px
                      </span>
                      <Link
                        href="/products"
                        className="text-xs font-semibold text-fuchsia-300 transition hover:text-fuchsia-200"
                      >
                        ไปที่หน้าสินค้า
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}