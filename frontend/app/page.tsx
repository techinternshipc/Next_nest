import { Suspense } from 'react';
import Link from 'next/link';


// 1. แยกส่วนที่ยิง API ออกมาเป็น Component ย่อย
async function BackendStatus() {
  const apiUrl = process.env.INTERNAL_API_URL || 'http://backend:3001/api';
  const res = await fetch(`${apiUrl}`, {
    cache: 'no-store',
  });
  
  if (!res.ok) throw new Error('Failed to fetch');
  const message = await res.text();

  return <p className="mt-4 text-green-600 text-xl">{message}</p>;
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
<Link
        href="/products"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
      >
        ดูรายการสินค้าทั้งหมด →
      </Link>
    </main>
  );

  
}