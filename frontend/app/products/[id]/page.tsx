import { Suspense } from 'react';
import Link from 'next/link';
import { getFileUrl } from '../../../lib/fileUrl';
import EditProductForm from './EditProductForm';
import DeleteButton from '../DeleteButton';
import AdminOnly from '../AdminOnly';

/* ---------- Skeleton ระหว่างโหลด ---------- */
function DetailSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-4 lg:col-span-3">
        <div className="aspect-[4/3] animate-pulse rounded-3xl bg-white/10" />
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
      <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-8 lg:col-span-2">
        <div className="h-6 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="h-9 w-3/4 animate-pulse rounded-xl bg-white/10" />
        <div className="h-10 w-40 animate-pulse rounded-2xl bg-white/10" />
        <div className="h-4 w-full animate-pulse rounded-full bg-white/5" />
        <div className="h-4 w-5/6 animate-pulse rounded-full bg-white/5" />
      </div>
    </div>
  );
}

/* ---------- เนื้อหารายละเอียดสินค้า ---------- */
async function ProductDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const apiUrl = process.env.INTERNAL_API_URL || 'http://backend:3001/api';

  const res = await fetch(`${apiUrl}/products/${id}`, { cache: 'no-store' });
  if (!res.ok) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-rose-500/30 bg-rose-500/10 px-6 py-16 text-center">
        <span className="mb-3 text-4xl">⚠️</span>
        <p className="text-lg font-semibold text-rose-100">ไม่พบข้อมูลสินค้า</p>
        <p className="mt-1 text-sm text-rose-200/70">สินค้านี้อาจถูกลบไปแล้ว หรือรหัสสินค้าไม่ถูกต้อง</p>
        <Link
          href="/products"
          className="mt-6 rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
        >
          ← กลับหน้ารายการสินค้า
        </Link>
      </div>
    );
  }

  const product = await res.json();
  const galleryImages: string[] = Array.isArray(product.images) ? product.images : [];

  return (
    <>
      {/* แถบด้านบน: ปุ่มกลับ + ปุ่มจัดการ */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
        >
          ← กลับหน้ารายการสินค้า
        </Link>
        <AdminOnly>
  <div className="flex items-center gap-2">
    <EditProductForm product={product} />
    <DeleteButton id={product.id} name={product.name} />
  </div>
</AdminOnly>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* คอลัมน์ซ้าย: รูปหน้าปก + แกลเลอรี */}
        <div className="space-y-5 lg:col-span-3">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/30">
            {product.imageUrl ? (
              <div className="relative">
                <img
                  src={getFileUrl(product.imageUrl)}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-sm text-slate-400">
                ไม่มีรูปหน้าปก
              </div>
            )}
          </div>

          {galleryImages.length > 0 && (
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                รูปภาพเพิ่มเติม ({galleryImages.length} รูป)
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {galleryImages.map((imgUrl, index) => (
                  <a
                    key={index}
                    href={getFileUrl(imgUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-fuchsia-400/50 hover:shadow-[0_10px_30px_-10px_rgba(168,85,247,0.6)]"
                  >
                    <img
                      src={getFileUrl(imgUrl)}
                      alt={`${product.name}-${index + 1}`}
                      className="h-28 w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* คอลัมน์ขวา: ข้อมูลสินค้า */}
        <div className="lg:col-span-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-2xl shadow-black/30 sm:p-8 lg:sticky lg:top-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-medium text-fuchsia-200">
              <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
              รหัสสินค้า #{product.id}
            </span>

            <h1 className="mt-4 bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent">
              {product.name}
            </h1>

            <p className="mt-5 inline-block rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-2 text-2xl font-extrabold text-white shadow-lg shadow-purple-900/40">
              ฿{Number(product.price).toLocaleString()}
            </p>

            <div className="mt-7">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                รายละเอียดสินค้า
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-300">
                {product.description || 'ไม่มีรายละเอียดเพิ่มเติมสำหรับสินค้านี้'}
              </p>
            </div>

            {product.pdfUrl && (
              <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 text-xs font-bold text-white shadow-md shadow-rose-900/40">
                    PDF
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">เอกสารประกอบสินค้า</p>
                    <p className="text-xs text-slate-400">เปิดอ่านหรือดาวน์โหลดไฟล์</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a
                    href={getFileUrl(product.pdfUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-center text-xs font-semibold text-white shadow-md shadow-purple-900/30 transition hover:brightness-110"
                  >
                    เปิดอ่านเอกสาร PDF
                  </a>
                  <a
                    href={getFileUrl(product.pdfUrl)}
                    download
                    className="flex-1 rounded-xl border border-white/20 px-4 py-2 text-center text-xs font-semibold text-slate-200 transition hover:border-transparent hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white"
                  >
                    ดาวน์โหลด PDF
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* วิดีโอแนะนำสินค้า */}
      {product.videoUrl && (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/30 sm:p-8">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 text-sm">
              ▶
            </span>
            วิดีโอแนะนำสินค้า
          </h3>
          <video
            controls
            preload="metadata"
            className="w-full rounded-2xl border border-white/10 bg-black"
            src={getFileUrl(product.videoUrl)}
          />
        </div>
      )}
    </>
  );
}

/* ---------- หน้าหลัก ---------- */
export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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
        <Suspense fallback={<DetailSkeleton />}>
          <ProductDetailContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}