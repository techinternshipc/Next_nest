import Link from 'next/link';
import { getProducts } from '@/lib/products';
import { getFileUrl } from '@/lib/fileUrl';

export function FeaturedWorksSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]"
        >
          <div className="h-52 animate-pulse bg-white/10" />
          <div className="space-y-3 p-6">
            <div className="h-5 w-2/3 animate-pulse rounded-full bg-white/10" />
            <div className="h-4 w-full animate-pulse rounded-full bg-white/5" />
            <div className="h-4 w-4/5 animate-pulse rounded-full bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function FeaturedWorks() {
  const allWorks = await getProducts();
  const featured = allWorks.slice(0, 6);

  if (featured.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-16 text-center">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/20 text-2xl">
          🗂️
        </div>
        <p className="text-base font-semibold text-white">ยังไม่มีผลงานในระบบ</p>
        <p className="mt-1 text-sm text-slate-400">
          เมื่อ Admin เพิ่มผลงานในระบบหลังบ้าน รายการจะมาแสดงที่นี่โดยอัตโนมัติ
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((work) => {
          const galleryCount = Array.isArray(work.images) ? work.images.length : 0;

          return (
            <Link
              key={work.id}
              href={`/products/${work.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-fuchsia-400/40 hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.45)]"
            >
              {/* รูปหน้าปกผลงาน */}
              <div className="relative h-52 overflow-hidden bg-slate-900">
                {work.imageUrl ? (
                  <img
                    src={getFileUrl(work.imageUrl)}
                    alt={work.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-sm text-slate-400">
                    ไม่มีรูปหน้าปก
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

                <span className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur-md">
                  Work #{work.id}
                </span>

                {/* แถบป้ายบอกว่ามีสื่ออะไรแนบอยู่บ้าง */}
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                  {galleryCount > 0 && (
                    <span className="rounded-full bg-indigo-500/80 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                      🖼️ +{galleryCount} รูป
                    </span>
                  )}
                  {work.pdfUrl && (
                    <span className="rounded-full bg-rose-500/80 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                      📄 PDF
                    </span>
                  )}
                  {work.videoUrl && (
                    <span className="rounded-full bg-cyan-500/80 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                      ▶ วิดีโอ
                    </span>
                  )}
                </div>
              </div>

              {/* รายละเอียดย่อ */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="line-clamp-1 text-lg font-bold text-white transition group-hover:text-fuchsia-300">
                    {work.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                    {work.description || 'คลิกเพื่อดูรายละเอียด รูปภาพ และไฟล์ประกอบของผลงานนี้'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-fuchsia-300">
                  <span>ดูรายละเอียดผลงาน</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ปุ่มดูผลงานทั้งหมด */}
      <div className="text-center">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-400/50 hover:bg-white/10"
        >
          <span>ดูผลงานทั้งหมด ({allWorks.length} รายการ)</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}