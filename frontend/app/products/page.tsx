import { Suspense } from 'react';
import Link from 'next/link';
import DeleteButton from './DeleteButton';
import AddProductForm from './AddproductsForm';

interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  pdfUrl?: string;
}

async function getProducts(): Promise<{ data: Product[]; error: string | null }> {
  const apiUrl = process.env.INTERNAL_API_URL || 'http://backend:3001/api';

  try {
    const res = await fetch(`${apiUrl}/products`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`API ตอบกลับผิดพลาด (Status: ${res.status})`);
    }

    const data: Product[] = await res.json();
    return { data, error: null };
  } catch (err: any) {
    console.error('Fetch products error:', err);
    return {
      data: [],
      error: 'ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ Backend ได้ กรุณาตรวจสอบว่ารัน NestJS อยู่หรือไม่',
    };
  }
}

async function ProductList() {
  const { data: products, error } = await getProducts();

  return (
    <>
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-4 text-red-700 shadow-sm">
          <p className="font-semibold">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {!error && products.length === 0 && (
        <div className="rounded-2xl border border-white/60 bg-white/60 p-10 text-center text-gray-600 shadow-lg backdrop-blur-md">
          ยังไม่มีรายการสินค้าในระบบ กดปุ่ม &quot;+ เพิ่มสินค้าใหม่&quot; ด้านบนได้เลยครับ
        </div>
      )}

      {/* แสดงรายการสินค้าเป็นการ์ด */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl bg-gradient-to-br from-indigo-300/60 via-purple-300/60 to-pink-300/60 p-[1.5px] shadow-md transition duration-300 hover:-translate-y-1 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 hover:shadow-xl hover:shadow-purple-300/50"
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-white/90 backdrop-blur">
              {/* ครอบ Link เฉพาะส่วนรูปภาพและข้อมูล */}
              <Link href={`/products/${product.id}`} className="block flex-1">
                <div className="relative overflow-hidden">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-44 w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-xs text-purple-400">
                      ไม่มีรูปภาพ
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>

                <div className="p-5 pb-0">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm">
                      ID: {product.id}
                    </span>
                    <span className="text-xs font-medium text-purple-600 opacity-0 transition group-hover:opacity-100">
                      ดูรายละเอียด →
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 transition group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-pink-600 group-hover:bg-clip-text group-hover:text-transparent">
                    {product.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                    {product.description || 'ไม่มีรายละเอียดเพิ่มเติม'}
                  </p>
                </div>
              </Link>

              {/* ส่วนปุ่มจัดการไฟล์ PDF (อยู่นอก Link เพื่อไม่ให้คลิกชนกัน) */}
              {product.pdfUrl && (
                <div className="mx-5 mt-3 flex items-center justify-between gap-2 rounded-lg border border-indigo-100 bg-indigo-50/80 px-3 py-2">
                  <span className="text-xs font-semibold text-indigo-700">📄 เอกสาร PDF</span>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={product.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-indigo-700"
                    >
                      เปิดอ่าน
                    </a>
                    <a
                      href={product.pdfUrl}
                      download
                      className="rounded border border-indigo-300 bg-white px-2.5 py-1 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100"
                    >
                      ดาวน์โหลด
                    </a>
                  </div>
                </div>
              )}

              {/* แถบราคาและปุ่มลบ */}
              <div className="mt-4 flex items-center justify-between border-t border-purple-100 bg-gradient-to-r from-indigo-50/60 to-pink-50/60 p-5 pt-3">
                <p className="bg-gradient-to-r from-emerald-500 to-cyan-600 bg-clip-text text-lg font-extrabold text-transparent">
                  ฿{product.price.toLocaleString()}
                </p>
                <DeleteButton id={product.id} name={product.name} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-8">
      {/* วงกลมเบลอตกแต่งพื้นหลัง */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-gradient-to-br from-pink-400 to-orange-300 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-gradient-to-br from-cyan-300 to-blue-400 opacity-30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Header แสดงทันทีโดยไม่ต้องรอ API */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/60 bg-white/50 p-6 shadow-lg shadow-purple-200/40 backdrop-blur-md">
          <div>
            <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-3xl font-extrabold text-transparent">
              รายการสินค้า (Products)
            </h1>
            <p className="mt-1 text-sm text-gray-600">ข้อมูลดึงจาก NestJS API (/api/products)</p>
          </div>

          <div className="flex items-center gap-3">
            <AddProductForm />
            <Link
              href="/"
              className="rounded-lg border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm backdrop-blur transition hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-500 hover:text-white"
            >
              ← กลับหน้าแรก
            </Link>
          </div>
        </div>

        {/* ครอบจุดที่ดึงข้อมูลด้วย Suspense */}
        <Suspense
          fallback={
            <div className="rounded-2xl border border-white/60 bg-white/60 p-10 text-center text-purple-600 shadow-lg backdrop-blur-md">
              กำลังโหลดรายการสินค้า...
            </div>
          }
        >
          <ProductList />
        </Suspense>
      </div>
    </main>
  );
}