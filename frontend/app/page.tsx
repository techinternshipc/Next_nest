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

    return <p className="mt-4 text-green-600 text-xl">{message}</p>;
  } catch {
    return <p className="mt-4 text-red-500 text-sm">ไม่สามารถเชื่อมต่อ Backend ได้</p>;
  }
}

// 2. หน้าหลักใช้ <Suspense> หุ้ม Component ย่อยไว้
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-2xl font-bold">สถานะการเชื่อมต่อ:</h1>

      {/* แสดงข้อความระหว่างรอข้อมูลจาก NestJS */}
      <Suspense fallback={<p className="mt-4 text-gray-500">กำลังเชื่อมต่อกับ Backend...</p>}>
        <BackendStatus />
      </Suspense>

      <div className="mt-6 flex gap-3">
        <Link
          href="/products"
          className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          ดูรายการสินค้าทั้งหมด →
        </Link>

        <Link
          href="/login"
          className="inline-block rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          เข้าสู่ระบบ Admin
        </Link>
      </div>
    </main>
  );
}