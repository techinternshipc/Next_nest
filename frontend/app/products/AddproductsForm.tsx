'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getFileUrl } from '@/lib/fileUrl';

export default function AddproductsForm() {
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://192.168.1.10:40000/api';

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>('');
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const uploadSingle = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${apiUrl}/products/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('อัปโหลดไฟล์ไม่สำเร็จ');
    const data = await res.json();
    return data.url;
  };

  const uploadMultiple = async (files: File[]): Promise<string[]> => {
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));
    const res = await fetch(`${apiUrl}/products/upload-multiple`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('อัปโหลดรูปภาพเพิ่มเติมไม่สำเร็จ');
    const data = await res.json();
    return data.urls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let imageUrl: string | undefined;
      let images: string[] = [];
      let pdfUrl: string | undefined;
      let videoUrl: string | undefined;

      if (coverFile) imageUrl = await uploadSingle(coverFile);
      if (galleryFiles.length > 0) images = await uploadMultiple(galleryFiles);
      if (pdfFile) pdfUrl = await uploadSingle(pdfFile);
      if (videoFile) videoUrl = await uploadSingle(videoFile);

      const res = await fetch(`${apiUrl}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          price: Number(price),
          description,
          imageUrl,
          images,
          pdfUrl,
          videoUrl,
        }),
      });

      if (!res.ok) throw new Error('บันทึกข้อมูลสินค้าไม่สำเร็จ');
      router.push('/products');
      router.refresh();
    } catch (err: any) {
      alert(err.message || 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">เพิ่มสินค้าใหม่</h2>

      <div>
        <label className="mb-1 block text-sm font-medium">ชื่อสินค้า</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">ราคา (บาท)</label>
        <input
          type="number"
          step="0.01"
          required
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">รายละเอียดสินค้า</label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
      </div>

      {/* รูปหน้าปก (1 รูป) */}
      <div>
        <label className="mb-1 block text-sm font-medium">รูปหน้าปกสินค้า (1 รูป)</label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const f = e.target.files?.[0] || null;
            setCoverFile(f);
            setCoverPreview(f ? URL.createObjectURL(f) : '');
          }}
          className="w-full text-sm"
        />
        {coverPreview && (
          <img
            src={getFileUrl(coverPreview)}
            alt="Cover Preview"
            className="mt-2 h-32 w-32 rounded border object-cover"
          />
        )}
      </div>

      {/* รูปภาพเพิ่มเติมหลายรูป */}
      <div>
        <label className="mb-1 block text-sm font-medium">
          รูปภาพเพิ่มเติมในหน้ารายละเอียด (เลือกได้หลายรูป)
        </label>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
          className="w-full text-sm"
        />
        {galleryFiles.length > 0 && (
          <p className="mt-1 text-xs text-gray-600">เลือกแล้ว {galleryFiles.length} รูป</p>
        )}
      </div>

      {/* ไฟล์ PDF */}
      <div>
        <label className="mb-1 block text-sm font-medium">เอกสาร PDF</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
          className="w-full text-sm"
        />
      </div>

      {/* ไฟล์วิดีโอ */}
      <div>
        <label className="mb-1 block text-sm font-medium">วิดีโอสินค้า (MP4 / WebM / MOV)</label>
        <input
          type="file"
          accept="video/mp4,video/webm,video/quicktime"
          onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
          className="w-full text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-blue-600 py-2 font-medium text-white hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'กำลังอัปโหลดและบันทึก...' : 'บันทึกสินค้า'}
      </button>
    </form>
  );
}