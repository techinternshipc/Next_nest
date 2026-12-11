import { Suspense } from 'react';
import Link from 'next/link';
import { getFileUrl } from '../../lib/fileUrl';
import AddproductsForm from './AddproductsForm';
import DeleteButton from './DeleteButton';

async function ProductList() {
  const apiUrl = process.env.INTERNAL_API_URL || 'http://backend:3001/api';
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

            <div className="mt-4 flex items-center gap-2">
              <Link
                href={`/products/${product.id}`}
                className="flex-1 rounded bg-gray-800 py-1.5 text-center text-xs font-medium text-white hover:bg-gray-900"
              >
                ดูรายละเอียด
              </Link>
              <DeleteButton id={product.id} name={product.name} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">รายการสินค้าทั้งหมด</h1>
        <AddproductsForm />
      </div>

      <Suspense fallback={<div className="py-10 text-center text-gray-500">กำลังโหลดรายการสินค้า...</div>}>
        <ProductList />
      </Suspense>
    </div>
  );
}