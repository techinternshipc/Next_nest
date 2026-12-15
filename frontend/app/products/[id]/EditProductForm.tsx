'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-400/60 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500/30';

const fileClass =
  'w-full cursor-pointer text-sm text-slate-400 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-amber-500 file:to-orange-500 file:px-3.5 file:py-1.5 file:text-xs file:font-semibold file:text-white file:transition hover:file:brightness-110';

const labelClass = 'mb-1.5 block text-sm font-medium text-slate-300';

export default function EditProductForm({ product }: { product: Product }) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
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

  const token = localStorage.getItem('token');

  // ใช้ portal ได้เฉพาะฝั่ง client หลัง mount แล้ว
  useEffect(() => {
    setMounted(true);
  }, []);

  const uploadSingle = async (file: File): Promise<string> => {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${getApiUrl()}/products/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) throw new Error('อัปโหลดไฟล์ไม่สำเร็จ');
  const data = await res.json();
  return data.url;
};

  const uploadMultiple = async (files: File[]): Promise<string[]> => {
    const uploadPromises = files.map((file) => uploadSingle(file));
    return Promise.all(uploadPromises);
  };

  const handleRemoveExistingImage = (targetUrl: string) => {
    setExistingImages((prev) => prev.filter((url) => url !== targetUrl));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const token = localStorage.getItem('token');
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
        headers: { 'Content-Type': 'application/json' ,
          Authorization: `Bearer ${token}`,
        },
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
        className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-orange-900/30 transition hover:-translate-y-0.5 hover:brightness-110"
      >
        ✏️ แก้ไขสินค้า
      </button>

      {isOpen &&
        mounted &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-gradient-to-br from-amber-400/60 via-fuchsia-500/50 to-indigo-500/50 p-[1.5px] shadow-[0_30px_100px_-20px_rgba(245,158,11,0.4)]">
              <div className="rounded-[22px] bg-slate-900 p-6 sm:p-7">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="bg-gradient-to-r from-white via-amber-200 to-orange-300 bg-clip-text text-2xl font-extrabold text-transparent">
                      แก้ไขสินค้า #{product.id}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      ปรับข้อมูลหรือเปลี่ยนไฟล์แนบของสินค้านี้
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-transparent hover:bg-gradient-to-r hover:from-rose-500 hover:to-orange-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className={labelClass}>ชื่อสินค้า</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>ราคา (บาท)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>รายละเอียดสินค้า</label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  {/* ส่วนไฟล์แนบ */}
                  <div className="space-y-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      ไฟล์แนบ
                    </p>

                    <div>
                      <label className={labelClass}>เปลี่ยนรูปหน้าปกสินค้า</label>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => {
                          const f = e.target.files?.[0] || null;
                          setCoverFile(f);
                          if (f) setCoverPreview(URL.createObjectURL(f));
                        }}
                        className={fileClass}
                      />
                      {coverPreview && (
                        <img
                          src={getFileUrl(coverPreview)}
                          alt="Cover"
                          className="mt-3 h-28 w-28 rounded-2xl border border-white/10 object-cover shadow-lg shadow-black/30"
                        />
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>รูปภาพเพิ่มเติมในหน้ารายละเอียด</label>
                      {existingImages.length > 0 && (
                        <div className="mb-3 grid grid-cols-4 gap-2">
                          {existingImages.map((url, idx) => (
                            <div
                              key={idx}
                              className="group relative overflow-hidden rounded-xl border border-white/10"
                            >
                              <img
                                src={getFileUrl(url)}
                                alt=""
                                className="h-20 w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveExistingImage(url)}
                                className="absolute right-1 top-1 rounded-md bg-gradient-to-r from-rose-500 to-orange-500 px-1.5 py-0.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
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
                        className={fileClass}
                      />
                      {newGalleryFiles.length > 0 && (
                        <p className="mt-2 inline-block rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-medium text-emerald-300">
                          เพิ่มใหม่ {newGalleryFiles.length} รูป
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>เปลี่ยนไฟล์ PDF</label>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                        className={fileClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>เปลี่ยนวิดีโอสินค้า</label>
                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/quicktime"
                        onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                        className={fileClass}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                      ยกเลิก
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-900/40 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {loading ? 'กำลังอัปโหลดและบันทึก...' : 'บันทึกการแก้ไข'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}