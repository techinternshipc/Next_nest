'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';

const inputClass =
  'w-full rounded-lg border border-purple-200 bg-white/80 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300/60';

export default function AddProductForm() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || '/api';

    try {
      let uploadedPdfUrl: string | undefined = undefined;

      if (pdfFile) {
        const formData = new FormData();
        formData.append('file', pdfFile);

        const uploadRes = await fetch(`${apiUrl}/products/upload`, {
          method: 'POST',
          body: formData,
        });

        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) {
          throw new Error(uploadData.message || 'อัปโหลดไฟล์ PDF ไม่สำเร็จ');
        }
        uploadedPdfUrl = uploadData.pdfUrl;
      }

      const res = await fetch(`${apiUrl}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          price: Number(price),
          description: description.trim() || undefined,
          imageUrl: imageUrl.trim() || undefined,
          pdfUrl: uploadedPdfUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const message = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message || 'บันทึกข้อมูลไม่สำเร็จ';
        throw new Error(message);
      }

      setName('');
      setPrice('');
      setDescription('');
      setImageUrl('');
      setPdfFile(null);
      setIsOpen(false);
      router.refresh();
    } catch (err: any) {
      setErrorMsg(err.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-purple-300/50 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-400/50 hover:brightness-110"
      >
        + เพิ่มสินค้าใหม่
      </button>

      {isOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-indigo-900/60 via-purple-900/60 to-pink-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 p-[2px] shadow-2xl shadow-purple-900/40">
            <div className="rounded-[14px] bg-gradient-to-br from-white via-purple-50 to-pink-50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-xl font-extrabold text-transparent">
                  เพิ่มสินค้าใหม่
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gradient-to-r hover:from-indigo-500 hover:to-pink-500 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {errorMsg && (
                <div className="mb-4 rounded-lg border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-3 text-sm text-red-600">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    ชื่อสินค้า <span className="text-pink-500">*</span>
                  </label>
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
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    ราคา (บาท) <span className="text-pink-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="any"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="เช่น 2500"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    ลิงก์รูปภาพ (Image URL)
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/product.jpg"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    เอกสารรายละเอียดสินค้า (.pdf ไม่เกิน 10MB)
                  </label>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                    className="w-full rounded-lg border border-purple-200 bg-white/80 px-3 py-1.5 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-purple-100 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-purple-700 hover:file:bg-purple-200"
                  />
                  {pdfFile && (
                    <p className="mt-1 text-xs text-purple-600">ไฟล์ที่เลือก: {pdfFile.name}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    รายละเอียดเพิ่มเติม
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="รายละเอียดสินค้า (ไม่บังคับ)"
                    className={inputClass}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg border border-purple-200 bg-white/70 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-purple-50"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-purple-300/50 transition hover:brightness-110 disabled:opacity-50"
                  >
                    {isSubmitting ? 'กำลังบันทึก...' : 'บันทึกสินค้า'}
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