export const instant = false;
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DeleteButton from '../DeleteButton';
import EditProductForm from './EditProductForm';

interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  pdfUrl?: string;
}

// ฟังก์ชันดึงข้อมูลสินค้าทีละชิ้นจาก GET /api/products/:id
async function getProductById(id: string): Promise<{ data: Product | null; isNotFound: boolean; error: string | null }> {
  const apiUrl = process.env.INTERNAL_API_URL || 'http://backend:3001/api';

  try {
    const res = await fetch(`${apiUrl}/products/${id}`, {
      cache: 'no-store',
    });

    // ถ้า NestJS ตอบกลับ 404 (หา ID ไม่เจอ)
    if (res.status === 404) {
      return { data: null, isNotFound: true, error: null };
    }

    if (!res.ok) {
      throw new Error(`API ตอบกลับผิดพลาด (Status: ${res.status})`);
    }

    const data: Product = await res.json();
    return { data, isNotFound: false, error: null };
  } catch (err) {
    console.error('Fetch single product error:', err);
    return {
      data: null,
      isNotFound: false,
      error: 'ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ Backend ได้',
    };
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // แกะค่า id จาก URL (เช่น /products/1 จะได้ id = "1")
  const { id } = await params;
  const { data: product, isNotFound, error } = await getProductById(id);

  // ถ้าไม่มีสินค้านี้ในระบบ ให้แสดงหน้า 404 ของ Next.js
  if (isNotFound) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-8">
      {/* วงกลมเบลอตกแต่งพื้นหลัง */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-gradient-to-br from-pink-400 to-orange-300 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-gradient-to-br from-cyan-300 to-blue-400 opacity-30 blur-3xl" />

      <div className="relative mx-auto max-w-3xl">
        {/* ปุ่มย้อนกลับ */}
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center rounded-lg border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm backdrop-blur transition hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white"
          >
            ← กลับไปหน้ารายการสินค้าทั้งหมด
          </Link>
        </div>

        {/* กรณีเชื่อมต่อเซิร์ฟเวอร์ไม่ได้ */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-4 text-red-700 shadow-sm">
            <p className="font-semibold">เกิดข้อผิดพลาด</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* การ์ดรายละเอียดสินค้าแบบเต็ม */}
        {product && (
          <div className="rounded-3xl bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 p-[2px] shadow-2xl shadow-purple-300/50">
            <div className="overflow-hidden rounded-[22px] bg-white/95 backdrop-blur">
              {/* รูปภาพขนาดใหญ่ */}
              {product.imageUrl ? (
                <div className="relative">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="max-h-96 w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-transparent" />
                </div>
              ) : (
                <div className="flex h-64 w-full items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-sm text-purple-400">
                  ไม่มีรูปภาพสินค้า
                </div>
              )}

              <div className="p-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                    รหัสสินค้า (ID): {product.id}
                  </span>
                  <p className="bg-gradient-to-r from-emerald-500 to-cyan-600 bg-clip-text text-3xl font-extrabold text-transparent">
                    ฿{product.price.toLocaleString()}
                  </p>
                </div>

                <h1 className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 bg-clip-text text-3xl font-extrabold text-transparent">
                  {product.name}
                </h1>

                <div className="mt-6 rounded-2xl border border-purple-100 bg-gradient-to-br from-indigo-50/70 via-purple-50/70 to-pink-50/70 p-5">
                  <h2 className="text-sm font-semibold text-purple-600">รายละเอียดสินค้า</h2>
                  <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-gray-700">
                    {product.description || 'ไม่มีรายละเอียดเพิ่มเติมสำหรับสินค้านี้'}
                  </p>
                </div>

                {product.pdfUrl && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/80 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-xs font-bold text-red-600">
                        PDF
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">เอกสารประกอบสินค้า (PDF)</p>
                        <p className="text-xs text-gray-500">คลิกเพื่อเปิดอ่านหรือดาวน์โหลดไฟล์</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={product.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                      >
                        เปิดอ่าน PDF
                      </a>
                      <a
                        href={product.pdfUrl}
                        download
                        className="rounded-lg border border-indigo-300 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50"
                      >
                        ดาวน์โหลด
                      </a>
                    </div>
                  </div>
                )}

                {/* แถบจัดการด้านล่าง */}
                <div className="mt-8 flex items-center justify-end border-t border-purple-100 pt-6">
                  <EditProductForm product={product} />
                  <DeleteButton id={product.id} name={product.name} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}