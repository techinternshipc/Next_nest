'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { getApiUrl, getFileUrl } from '../../lib/fileUrl';

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-fuchsia-400/60 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/30';

const fileClass =
  'w-full cursor-pointer text-sm text-slate-400 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-indigo-500 file:to-purple-500 file:px-3.5 file:py-1.5 file:text-xs file:font-semibold file:text-white file:transition hover:file:brightness-110';

const labelClass = 'mb-1.5 block text-sm font-medium text-slate-300';

export default function AddproductsForm() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>('');
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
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

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const token = localStorage.getItem('token');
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
        headers: { 'Content-Type': 'application/json',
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
        className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:shadow-purple-500/40 hover:brightness-110"
      >
        + เพิ่มสินค้าใหม่
      </button>

      {isOpen &&
        mounted &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-gradient-to-br from-indigo-500/60 via-fuchsia-500/50 to-cyan-400/40 p-[1.5px] shadow-[0_30px_100px_-20px_rgba(168,85,247,0.5)]">
              <div className="rounded-[22px] bg-slate-900 p-6 sm:p-7">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-2xl font-extrabold text-transparent">
                      เพิ่มสินค้าใหม่
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      กรอกข้อมูลและแนบไฟล์ที่ต้องการ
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
                      placeholder="เช่น Mechanical Keyboard"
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
                      placeholder="เช่น 2500"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>รายละเอียดสินค้า</label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="รายละเอียดสินค้า (ไม่บังคับ)"
                      className={inputClass}
                    />
                  </div>

                  {/* ส่วนอัปโหลดไฟล์ */}
                  <div className="space-y-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      ไฟล์แนบ
                    </p>

                    <div>
                      <label className={labelClass}>รูปหน้าปกสินค้า (1 รูป)</label>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => {
                          const f = e.target.files?.[0] || null;
                          setCoverFile(f);
                          setCoverPreview(f ? URL.createObjectURL(f) : '');
                        }}
                        className={fileClass}
                      />
                      {coverPreview && (
                        <img
                          src={getFileUrl(coverPreview)}
                          alt="Cover Preview"
                          className="mt-3 h-28 w-28 rounded-2xl border border-white/10 object-cover shadow-lg shadow-black/30"
                        />
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>
                        รูปภาพเพิ่มเติมในหน้ารายละเอียด (เลือกได้หลายรูป)
                      </label>
                      <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
                        className={fileClass}
                      />
                      {galleryFiles.length > 0 && (
                        <p className="mt-2 inline-block rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-medium text-emerald-300">
                          เลือกแล้ว {galleryFiles.length} รูป
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>เอกสาร PDF</label>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                        className={fileClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>วิดีโอสินค้า (MP4 / WebM / MOV)</label>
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
                      className="rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {loading ? 'กำลังอัปโหลดและบันทึก...' : 'บันทึกสินค้า'}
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