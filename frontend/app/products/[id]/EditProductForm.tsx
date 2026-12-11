'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getApiUrl, getFileUrl } from '../../../lib/fileUrl';

interface Product {
  id: number;
  name: string;
  price: number;
  description?: string | null;
  imageUrl?: string | null;
  images?: string[] | null;
  pdfUrl?: string | null;
  videoUrl?: string | null;
}

export default function EditProductForm({ product }: { product: Product }) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(String(product.price));
  const [description, setDescription] = useState(product.description || '');

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>(product.imageUrl || '');
  const [existingImages, setExistingImages] = useState<string[]>(
    Array.isArray(product.images) ? product.images : [],
  );
  const [newGalleryFiles, setNewGalleryFiles] = useState<File[]>([]);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const uploadSingle = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${getApiUrl()}/products/upload`, {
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
    const res = await fetch(`${getApiUrl()}/products/upload-multiple`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('อัปโหลดรูปภาพเพิ่มเติมไม่สำเร็จ');
    const data = await res.json();
    return data.urls;
  };

  const handleRemoveExistingImage = (targetUrl: string) => {
    setExistingImages((prev) => prev.filter((url) => url !== targetUrl));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let imageUrl = product.imageUrl || undefined;
      let images = [...existingImages];
      let pdfUrl = product.pdfUrl || undefined;
      let videoUrl = product.videoUrl || undefined;

      if (coverFile) imageUrl = await uploadSingle(coverFile);
      if (newGalleryFiles.length > 0) {
        const uploadedUrls = await uploadMultiple(newGalleryFiles);
        images = [...images, ...uploadedUrls];
      }
      if (pdfFile) pdfUrl = await uploadSingle(pdfFile);
      if (videoFile) videoUrl = await uploadSingle(videoFile);

      const res = await fetch(`${getApiUrl()}/products/${product.id}`, {
        method: 'PATCH',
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

      if (!res.ok) throw new Error('แก้ไขข้อมูลสินค้าไม่สำเร็จ');
      setIsOpen(false);
      router.refresh();
    } catch (err: any) {
      alert(err.message || 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-600"
      >
        แก้ไขสินค้า
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b pb-3">
              <h2 className="text-xl font-bold">แก้ไขสินค้า #{product.id}</h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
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

              <div>
                <label className="mb-1 block text-sm font-medium">เปลี่ยนรูปหน้าปกสินค้า</label>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => {
                    const f = e.target.files?.[0] || null;
                    setCoverFile(f);
                    if (f) setCoverPreview(URL.createObjectURL(f));
                  }}
                  className="w-full text-sm"
                />
                {coverPreview && (
                  <img
                    src={getFileUrl(coverPreview)}
                    alt="Cover"
                    className="mt-2 h-28 w-28 rounded border object-cover"
                  />
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">รูปภาพเพิ่มเติมในหน้ารายละเอียด</label>
                {existingImages.length > 0 && (
                  <div className="mb-2 grid grid-cols-4 gap-2">
                    {existingImages.map((url, idx) => (
                      <div key={idx} className="relative">
                        <img src={getFileUrl(url)} alt="" className="h-20 w-full rounded border object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveExistingImage(url)}
                          className="absolute right-1 top-1 rounded bg-red-600 px-1.5 text-xs text-white"
                        >
                          ลบ
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setNewGalleryFiles(Array.from(e.target.files || []))}
                  className="w-full text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">เปลี่ยนไฟล์ PDF</label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                  className="w-full text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">เปลี่ยนวิดีโอสินค้า</label>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                  className="w-full text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded border px-4 py-2 text-sm hover:bg-gray-100"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded bg-amber-600 px-5 py-2 text-sm font-medium text-white hover:bg-amber-700 disabled:bg-gray-400"
                >
                  {loading ? 'กำลังอัปโหลดและบันทึก...' : 'บันทึกการแก้ไข'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}