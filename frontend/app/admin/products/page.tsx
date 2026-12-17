import { Suspense } from 'react';
import Link from 'next/link';
import { getFileUrl } from '../../../lib/fileUrl';
import AddproductsForm from '../../products/AddproductsForm';
import DeleteButton from '../../products/DeleteButton';

/* ---------- Skeleton ระหว่างโหลด ---------- */
function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/5"
        >
          <div className="h-48 animate-pulse bg-gradient-to-br from-white/10 to-white/5" />
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="h-5 w-2/3 animate-pulse rounded-full bg-white/10" />
            <div className="h-9 w-16 animate-pulse rounded-xl bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- รายการสินค้าสำหรับ Admin ---------- */
async function AdminProductList() {
  const apiUrl =
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:3001/api';

  let products: any[] = [];

  try {
    const res = await fetch(`${apiUrl}/products`, { cache: 'no-store' });
    if (res.ok) products = await res.json();
  } catch (err) {
    console.error('Fetch products failed:', err);
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-white/20 bg-white/5 px-6 py-20 text-center backdrop-blur">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30 text-3xl">
          📦
        </div>
        <p className="text-lg font-semibold text-white">ยังไม่มีสินค้าในระบบ</p>
        <p className="mt-1 text-sm text-slate-400">
          กดปุ่ม &quot;+ เพิ่มสินค้าใหม่&quot; ด้านบนขวาเพื่อเพิ่มสินค้ารายการแรกได้เลย
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
          สินค้าทั้งหมด
          <span className="font-bold text-white">{products.length}</span>
          รายการ
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/40 hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.45)]"
          >
            <div className="relative h-48 overflow-hidden">
              {product.imageUrl ? (
                <img
                  src={getFileUrl(product.imageUrl)}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-sm text-slate-400">
                  ไม่มีรูปหน้าปก
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

              <span className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md">
                #{product.id}
              </span>

              <span className="absolute bottom-3 left-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-3.5 py-1 text-sm font-bold text-white shadow-lg shadow-purple-900/40">
                ฿{Number(product.price).toLocaleString()}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <h2 className="line-clamp-1 text-lg font-semibold text-white">
                {product.name}
              </h2>

              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                <Link
                  href={`/products/${product.id}`}
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
                >
                  ดู / แก้ไขรายละเอียด
                </Link>

                <DeleteButton id={product.id} name={product.name} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- หน้าจัดการสินค้า (Admin) ---------- */
export default function AdminProductsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header + ปุ่มเพิ่มสินค้า */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium text-fuchsia-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
            Admin Management
          </span>
          <h1 className="mt-3 bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            จัดการสินค้าทั้งหมด
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            เพิ่ม แก้ไข หรือลบรายการสินค้าและไฟล์สื่อของระบบ
          </p>
        </div>

        <AddproductsForm />
      </div>

      {/* รายการสินค้า */}
      <Suspense fallback={<ProductSkeleton />}>
        <AdminProductList />
      </Suspense>
    </div>
  );
}