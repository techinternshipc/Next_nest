import { Suspense } from 'react';
import Link from 'next/link';
import { getFileUrl } from '../../../lib/fileUrl';
import EditProductForm from './EditProductForm';
import DeleteButton from '../DeleteButton';

async function ProductDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const apiUrl = process.env.INTERNAL_API_URL || 'http://backend:3001/api';

  const res = await fetch(`${apiUrl}/products/${id}`, { cache: 'no-store' });
  if (!res.ok) {
    return <div className="p-6 text-red-600">ไม่พบข้อมูลสินค้า</div>;
  }

  const product = await res.json();
  const galleryImages: string[] = Array.isArray(product.images) ? product.images : [];

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <Link href="/products" className="text-sm text-blue-600 hover:underline">
          ← กลับหน้ารายการสินค้า
        </Link>
        <div className="flex items-center gap-2">
          <EditProductForm product={product} />
          <DeleteButton id={product.id} name={product.name} />
        </div>
      </div>

      {product.imageUrl && (
        <div>
          <img
            src={getFileUrl(product.imageUrl)}
            alt={product.name}
            className="max-h-96 w-full rounded-lg border object-cover"
          />
        </div>
      )}

      {galleryImages.length > 0 && (
        <div>
          <h3 className="mb-2 text-lg font-semibold">รูปภาพเพิ่มเติม ({galleryImages.length} รูป)</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {galleryImages.map((imgUrl, index) => (
              <a key={index} href={getFileUrl(imgUrl)} target="_blank" rel="noopener noreferrer">
                <img
                  src={getFileUrl(imgUrl)}
                  alt={`${product.name}-${index + 1}`}
                  className="h-32 w-full rounded-lg border object-cover transition hover:opacity-90"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="mt-2 text-xl font-bold text-blue-600">
          {Number(product.price).toLocaleString()} บาท
        </p>
        <p className="mt-4 whitespace-pre-line text-gray-700">{product.description}</p>

        {product.pdfUrl && (
          <div className="mt-6 flex gap-3 border-t pt-4">
            <a
              href={getFileUrl(product.pdfUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
            >
              เปิดอ่านเอกสาร PDF
            </a>
            <a
              href={getFileUrl(product.pdfUrl)}
              download
              className="rounded border border-red-600 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              ดาวน์โหลด PDF
            </a>
          </div>
        )}
      </div>

      {product.videoUrl && (
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="mb-3 text-lg font-semibold">วิดีโอแนะนำสินค้า</h3>
          <video
            controls
            preload="metadata"
            className="w-full rounded-lg border bg-black"
            src={getFileUrl(product.videoUrl)}
          />
        </div>
      )}
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-6 text-center text-gray-500">กำลังโหลดรายละเอียดสินค้า...</div>}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}