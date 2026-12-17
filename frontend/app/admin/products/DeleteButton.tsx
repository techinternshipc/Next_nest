'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchWithAuth } from '@/lib/api';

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
      const res = await fetchWithAuth(`/products/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error(`ลบไม่สำเร็จ (Status: ${res.status})`);
      }

      router.push('/admin/products');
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
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
      className="cursor-pointer rounded-xl border border-rose-500/30 bg-rose-500/15 px-3.5 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/25 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isDeleting ? 'กำลังลบ...' : 'ลบสินค้า'}
    </button>
  );
}