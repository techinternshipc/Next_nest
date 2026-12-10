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
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* พื้นหลัง mesh gradient + เส้นตาราง */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-indigo-600/40 blur-[120px]" />
        <div className="absolute -right-32 top-20 h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/30 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-10 sm:px-8">
        {/* ปุ่มย้อนกลับ */}
        <div className="mb-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 backdrop-blur transition hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            ← กลับไปหน้ารายการสินค้าทั้งหมด
          </Link>
        </div>

        {/* กรณีเชื่อมต่อเซิร์ฟเวอร์ไม่ได้ */}
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-rose-200">
            <span className="mt-0.5 text-xl">⚠️</span>
            <div>
              <p className="font-semibold text-rose-100">เกิดข้อผิดพลาด</p>
              <p className="mt-0.5 text-sm text-rose-200/80">{error}</p>
            </div>
          </div>
        )}

        {/* รายละเอียดสินค้าแบบเต็ม: 2 คอลัมน์ (รูปซ้าย / ข้อมูลขวา) */}
        {product && (
          <div className="grid gap-8 lg:grid-cols-5">
            {/* คอลัมน์รูปภาพ */}
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/30 lg:sticky lg:top-8">
                {product.imageUrl ? (
                  <div className="relative">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="aspect-square w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-sm text-slate-400">
                    ไม่มีรูปภาพสินค้า
                  </div>
                )}
              </div>
            </div>

            {/* คอลัมน์ข้อมูล */}
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-2xl shadow-black/30 sm:p-9">
                <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-medium text-fuchsia-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
                  รหัสสินค้า #{product.id}
                </span>

                <h1 className="mt-4 bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent sm:text-4xl">
                  {product.name}
                </h1>

                <p className="mt-5 inline-block rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-2 text-2xl font-extrabold text-white shadow-lg shadow-purple-900/40">
                  ฿{product.price.toLocaleString()}
                </p>

                <div className="mt-8">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    รายละเอียดสินค้า
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-300">
                    {product.description || 'ไม่มีรายละเอียดเพิ่มเติมสำหรับสินค้านี้'}
                  </p>
                </div>

                {product.pdfUrl && (
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 text-xs font-bold text-white shadow-md shadow-rose-900/40">
                        PDF
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">เอกสารประกอบสินค้า</p>
                        <p className="text-xs text-slate-400">คลิกเพื่อเปิดอ่านหรือดาวน์โหลดไฟล์</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={product.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-purple-900/30 transition hover:brightness-110"
                      >
                        เปิดอ่าน PDF
                      </a>
                      <a
                        href={product.pdfUrl}
                        download
                        className="rounded-xl border border-white/20 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-transparent hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white"
                      >
                        ดาวน์โหลด
                      </a>
                    </div>
                  </div>
                )}

                {/* แถบจัดการด้านล่าง */}
                <div className="mt-8 flex items-center justify-end gap-3 border-t border-white/10 pt-6">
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