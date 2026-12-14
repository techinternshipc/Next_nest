import { Suspense } from 'react';
import Link from 'next/link';
import { getFileUrl } from '../../lib/fileUrl';
import AddproductsForm from './AddproductsForm';
import DeleteButton from './DeleteButton';

/* ---------- Skeleton ระหว่างโหลด ---------- */
function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <div className="h-52 animate-pulse bg-gradient-to-br from-white/10 to-white/5" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-white/10" />
            <div className="h-5 w-1/3 animate-pulse rounded-full bg-white/10" />
            <div className="flex gap-2 pt-3">
              <div className="h-9 flex-1 animate-pulse rounded-xl bg-white/10" />
              <div className="h-9 w-16 animate-pulse rounded-xl bg-white/10" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- รายการสินค้า ---------- */
async function ProductList() {
  const apiUrl = process.env.INTERNAL_API_URL || 'http://backend:3001/api';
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
          🛍️
        </div>
        <p className="text-lg font-semibold text-white">ยังไม่มีสินค้าในระบบ</p>
        <p className="mt-1 text-sm text-slate-400">
          กดปุ่ม &quot;+ เพิ่มสินค้าใหม่&quot; ด้านบนเพื่อเริ่มต้นได้เลยครับ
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-fuchsia-400/40 hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.55)]"
          >
            {/* รูปหน้าปก (pointer-events-none เพื่อให้คลิกทะลุไปโดนลิงก์ของการ์ดได้) */}
            <div className="pointer-events-none relative h-52 overflow-hidden">
              {product.imageUrl ? (
                <img
                  src={getFileUrl(product.imageUrl)}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-sm text-slate-400">
                  ไม่มีรูปหน้าปก
                </div>
              )}

              {/* ไล่เฉดมืดด้านล่างรูป */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

              <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur-md">
                #{product.id}
              </span>

              <span className="absolute bottom-3 left-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-3.5 py-1 text-sm font-bold text-white shadow-lg shadow-purple-900/40">
                ฿{Number(product.price).toLocaleString()}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h2 className="line-clamp-1 text-lg font-semibold text-white transition group-hover:text-fuchsia-200">
                {product.name}
              </h2>

              <div className="mt-auto flex items-center gap-2 pt-5">
                {/* after:absolute after:inset-0 ขยายพื้นที่ลิงก์ให้คลิกได้ทั้งการ์ด */}
                <Link
                  href={`/products/${product.id}`}
                  className="flex-1 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-2 text-center text-sm font-semibold text-white shadow-md shadow-purple-900/30 transition after:absolute after:inset-0 group-hover:brightness-110"
                >
                  ดูรายละเอียด
                </Link>

                {/* relative z-10 ยกปุ่มลบให้อยู่เหนือพื้นที่คลิกของการ์ด */}
                <div className="relative z-10">
                  <DeleteButton id={product.id} name={product.name} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- หน้าหลัก ---------- */
export default function ProductsPage() {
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
        {/* Top bar */}
        <div className="mb-12 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 backdrop-blur transition hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            ← กลับหน้าแรก
          </Link>
          <AddproductsForm />
        </div>

        {/* Hero header แสดงทันทีโดยไม่ต้องรอ API */}
        <header className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-medium text-fuchsia-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
            Product Catalog
          </span>
          <h1 className="mt-4 bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            รายการสินค้าทั้งหมด
          </h1>
          <p className="mt-3 max-w-xl text-base text-slate-400">
            จัดการสินค้าทั้งหมดของคุณในที่เดียว
          </p>
        </header>

        <Suspense fallback={<ProductSkeleton />}>
          <ProductList />
        </Suspense>
      </div>
    </main>
  );
}