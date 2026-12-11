import { Suspense } from 'react';
import Link from 'next/link';
import { getFileUrl } from '../../lib/fileUrl';

async function ProductList() {
  const apiUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://192.168.1.10:40000/api';
  let products: any[] = [];

  try {
    const res = await fetch(`${apiUrl}/products`, { cache: 'no-store' });
    if (res.ok) products = await res.json();
  } catch (err) {
    console.error('Fetch products failed:', err);
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
      {products.map((product) => (
        <div key={product.id} className="overflow-hidden rounded-lg border bg-white shadow-sm">
          {product.imageUrl ? (
            <img
              src={getFileUrl(product.imageUrl)}
              alt={product.name}
              className="h-48 w-full object-cover"
            />
          ) : (
            <div className="flex h-48 w-full items-center justify-center bg-gray-100 text-gray-400">
              ไม่มีรูปหน้าปก
            </div>
          )}

          <div className="p-4">
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="mt-1 font-bold text-blue-600">
              {Number(product.price).toLocaleString()} บาท
            </p>

            <div className="mt-4 flex gap-2">
              <Link
                href={`/products/${product.id}`}
                className="flex-1 rounded bg-gray-800 py-1.5 text-center text-sm text-white hover:bg-gray-900"
              >
                ดูรายละเอียด
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">รายการสินค้าทั้งหมด</h1>
        <Link
          href="/products/new"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + เพิ่มสินค้าใหม่
        </Link>
      </div>

      <Suspense fallback={<div className="py-10 text-center text-gray-500">กำลังโหลดรายการสินค้า...</div>}>
        <ProductList />
      </Suspense>
    </div>
  );
}