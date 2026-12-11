'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getApiUrl, getFileUrl } from '../../lib/fileUrl';

export default function AddproductsForm() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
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

      const res = await fetch(`${getApiUrl()}/products`, {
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

      setName('');
      setPrice('');
      setDescription('');
      setCoverFile(null);
      setCoverPreview('');
      setGalleryFiles([]);
      setPdfFile(null);
      setVideoFile(null);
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
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        + เพิ่มสินค้าใหม่
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b pb-3">
              <h2 className="text-xl font-bold">เพิ่มสินค้าใหม่</h2>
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
                    className="mt-2 h-28 w-28 rounded border object-cover"
                  />
                )}
              </div>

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

              <div>
                <label className="mb-1 block text-sm font-medium">เอกสาร PDF</label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                  className="w-full text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">วิดีโอสินค้า (MP4 / WebM / MOV)</label>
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
                  className="rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {loading ? 'กำลังอัปโหลดและบันทึก...' : 'บันทึกสินค้า'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}