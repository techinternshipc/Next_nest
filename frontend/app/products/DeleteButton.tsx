'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getApiUrl } from '../../lib/fileUrl';

interface DeleteButtonProps {
  id: number;
  name: string;
}

export default function DeleteButton({ id, name }: DeleteButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(`ต้องการลบสินค้า "${name}" (ID: ${id}) ใช่หรือไม่?`);
    if (!confirmed) return;

    setIsDeleting(true);

    try {
      const res = await fetch(`${getApiUrl()}/products/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error(`ลบไม่สำเร็จ (Status: ${res.status})`);
      }

      router.push('/products');
      router.refresh();
    } catch (err) {
      console.error('Delete error:', err);
      alert('เกิดข้อผิดพลาดในการลบสินค้า กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isDeleting ? 'กำลังลบ...' : 'ลบสินค้า'}
    </button>
  );
}