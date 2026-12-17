import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/products';
import { getFileUrl } from '@/lib/fileUrl';
import DeleteButton from '../DeleteButton';
import EditProductForm from './EditProductForm';

function AdminProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="h-16 w-1/2 animate-pulse rounded-2xl bg-white/10" />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="aspect-[4/3] animate-pulse rounded-3xl bg-white/10 lg:col-span-3" />
        <div className="h-72 animate-pulse rounded-3xl bg-white/10 lg:col-span-2" />
      </div>
    </div>
  );
}

async function AdminEditProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const galleryImages: string[] = Array.isArray(product.images) ? product.images : [];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
          >
            ← กลับหน้ารายการสินค้า
          </Link>
          <h1 className="mt-2 bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
            จัดการสินค้า #{product.id}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{product.name}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`/products/${product.id}`}
            target="_blank"
            className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            ดูหน้าบ้าน ↗
          </Link>
          <EditProductForm product={product} />
          <DeleteButton id={product.id} name={product.name} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]">
            {product.imageUrl ? (
              <img
                src={getFileUrl(product.imageUrl)}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-indigo-500/15 via-purple-500/15 to-pink-500/15 text-sm text-slate-400">
                ไม่มีรูปหน้าปก
              </div>
            )}
          </div>

          {galleryImages.length > 0 && (
            <div>
              <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-slate-500">
                รูปภาพเพิ่มเติม ({galleryImages.length} รูป)
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {galleryImages.map((imgUrl, index) => (
                  <a
                    key={index}
                    href={getFileUrl(imgUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-fuchsia-400/50"
                  >
                    <img
                      src={getFileUrl(imgUrl)}
                      alt={`${product.name}-${index + 1}`}
                      className="h-24 w-full object-cover"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 lg:col-span-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              ราคา
            </p>
            <p className="mt-2 inline-block rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-1.5 text-xl font-extrabold text-white">
              ฿{Number(product.price).toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              รายละเอียดสินค้า
            </p>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
              {product.description || 'ไม่มีรายละเอียดเพิ่มเติม'}
            </p>
          </div>

          {product.pdfUrl && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-semibold text-white">เอกสาร PDF แนบ</p>
              <a
                href={getFileUrl(product.pdfUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-medium text-indigo-300 hover:underline"
              >
                เปิดดูไฟล์ PDF ↗
              </a>
            </div>
          )}
        </div>
      </div>

      {product.videoUrl && (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
          <h2 className="mb-3 text-sm font-semibold text-white">วิดีโอสินค้า</h2>
          <video
            controls
            preload="metadata"
            className="w-full rounded-2xl border border-white/10 bg-black"
            src={getFileUrl(product.videoUrl)}
          />
        </div>
      )}
    </div>
  );
}

export default function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<AdminProductDetailSkeleton />}>
      <AdminEditProductContent params={params} />
    </Suspense>
  );
}