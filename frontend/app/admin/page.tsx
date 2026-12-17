import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-3xl font-extrabold text-transparent">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          เลือกเมนูที่ต้องการจัดการในระบบ Product CMS
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Link
          href="/admin/products"
          className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 transition hover:border-fuchsia-500/40 hover:bg-slate-900"
        >
          <h2 className="text-lg font-bold text-white">📦 จัดการสินค้า</h2>
          <p className="mt-1 text-sm text-slate-400">
            เพิ่ม แก้ไข ลบสินค้า และอัปโหลดรูปภาพ เอกสาร PDF วิดีโอ
          </p>
        </Link>

        <Link
          href="/admin/hero"
          className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 transition hover:border-indigo-500/40 hover:bg-slate-900"
        >
          <h2 className="text-lg font-bold text-white">🖼️ ตั้งค่ารูปหน้าปก</h2>
          <p className="mt-1 text-sm text-slate-400">
            เปลี่ยนภาพปก Hero Section บนหน้าแรกของเว็บไซต์
          </p>
        </Link>
      </div>
    </div>
  );
}