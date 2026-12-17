import { Suspense } from 'react';
import Link from 'next/link';
import NavbarAuth from './NavbarAuth';
import { getApiUrl } from '@/lib/config';
import { getFileUrl } from '@/lib/fileUrl';
import { defaultLandingData } from '@/lib/landingData';
import FeaturedWorks, {
  FeaturedWorksSkeleton,
} from '@/components/landing/FeaturedWorks';

/* ---------- เช็กสถานะ Backend (ทำงานผ่าน Suspense) ---------- */
async function BackendStatus() {
  const apiUrl = getApiUrl();

  try {
    const res = await fetch(apiUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch');

    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span>Live Portfolio System</span>
      </div>
    );
  } catch {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-300">
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span>Offline Preview Mode</span>
      </div>
    );
  }
}

export default function Home() {
  // อนาคตจะเปลี่ยนบรรทัดนี้เป็นการดึงข้อมูลจาก Backend API ที่ Admin แก้ไขได้
  const data = defaultLandingData;
  const heroCoverUrl = data.hero.coverImageUrl
    ? getFileUrl(data.hero.coverImageUrl)
    : null;

  const navLinks = [
    { label: 'เกี่ยวกับฉัน', href: '#about' },
    { label: 'ทักษะ', href: '#skills' },
    { label: 'ผลงาน', href: '#works' },
    { label: 'เส้นทางฝึกงาน', href: '#timeline' },
    { label: 'ติดต่อ', href: '#contact' },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-950 text-white">
      {/* แสง Gradient ฟุ้งด้านหลัง */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-[450px] w-[450px] rounded-full bg-fuchsia-600/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-[450px] w-[450px] rounded-full bg-cyan-500/15 blur-3xl" />
      </div>

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-lg font-bold shadow-lg shadow-purple-900/40">
              ✦
            </div>
            <span className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
              {data.brandName}
            </span>
          </Link>

          {/* เมนูกดเลื่อนลงหาแต่ละ Section */}
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition hover:text-fuchsia-300"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/products"
              className="text-sm font-medium text-indigo-300 transition hover:text-white"
            >
              คลังผลงานทั้งหมด
            </Link>
          </div>

          {/* มุมขวา: Login / Admin / Logout */}
          <NavbarAuth />
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= 1. HERO SECTION ================= */}
        <section
          id="hero"
          className="flex min-h-[calc(100vh-5rem)] items-center py-14 lg:py-20"
        >
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* ซ้าย: แนะนำตัว + ปุ่มหลัก */}
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1.5 text-xs font-semibold text-fuchsia-200">
                  {data.hero.badge}
                </span>
                <Suspense
                  fallback={
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">
                      กำลังเชื่อมต่อ...
                    </span>
                  }
                >
                  <BackendStatus />
                </Suspense>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
                  {data.hero.name} — {data.hero.role}
                </p>
                <h1 className="mt-3 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
                    {data.hero.headlineHighlight}
                  </span>
                  <br />
                  <span className="text-white">{data.hero.headlineRest}</span>
                </h1>
              </div>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {data.hero.description}
              </p>

              {/* ปุ่มนำทางหลัก */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#works"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <span>ดูผลงานระหว่างฝึกงาน</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                >
                  ช่องทางติดต่อ
                </a>
              </div>
            </div>

            {/* ขวา: กรอบรูปหน้าปก (เตรียมเชื่อมต่อ Admin) */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-2xl rounded-[2rem] bg-gradient-to-br from-indigo-500/60 via-fuchsia-500/50 to-cyan-400/40 p-[1.5px] shadow-[0_30px_100px_-20px_rgba(168,85,247,0.45)]">
                <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-slate-900/90 backdrop-blur-xl">
                  {heroCoverUrl ? (
                    <img
                      src={heroCoverUrl}
                      alt="Hero Cover"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-indigo-950 via-slate-900 to-fuchsia-950/80 p-6 sm:p-8">
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />

                      <div className="relative flex items-center justify-between">
                        <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-indigo-200 backdrop-blur-md">
                          Hero Cover Preview
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-sm shadow-lg">
                          ✦
                        </span>
                      </div>

                      <div className="relative my-auto space-y-3 py-4">
                        <div className="ml-auto max-w-[270px] rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-slate-100 shadow-xl backdrop-blur-md">
                          <p className="font-semibold text-fuchsia-300">
                            {data.hero.role}
                          </p>
                          <p className="mt-1 text-slate-300">
                            พื้นที่นี้รองรับการอัปโหลดเปลี่ยนภาพหน้าปกจากระบบ Admin
                          </p>
                        </div>

                        <div className="mr-auto max-w-[270px] rounded-2xl border border-indigo-400/30 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 p-4 text-xs text-white shadow-xl backdrop-blur-md">
                          <p className="font-semibold text-cyan-300">
                            Dynamic Portfolio CMS
                          </p>
                          <p className="mt-1 text-slate-300">
                            เพิ่มผลงาน รูปแกลเลอรี เอกสาร PDF และวิดีโอเดโมได้จากหลังบ้าน
                          </p>
                        </div>
                      </div>

                      <div className="relative flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs text-slate-400">
                          แนะนำขนาดภาพหน้าปก: 1200 × 900 px
                        </span>
                        <a
                          href="#works"
                          className="text-xs font-semibold text-fuchsia-300 transition hover:text-fuchsia-200"
                        >
                          เลื่อนดูผลงาน ↓
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 2. ABOUT & INTERNSHIP OVERVIEW ================= */}
        <section
          id="about"
          className="scroll-mt-24 border-t border-white/10 py-20 lg:py-28"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* ซ้าย: คำอธิบาย */}
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300">
                01 • About & Overview
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {data.about.title}
              </h2>
              <p className="text-base font-medium text-fuchsia-300">
                {data.about.subtitle}
              </p>
              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {data.about.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>

            {/* ขวา: กล่องตัวเลขสรุป 2x2 */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {data.about.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:border-indigo-400/40 hover:bg-white/[0.06]"
                >
                  <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                  <p className="mt-2 bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
                    {stat.value}
                  </p>
                  {stat.sublabel && (
                    <p className="mt-1.5 text-xs text-slate-500">{stat.sublabel}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 3. TECH STACK & SKILLS ================= */}
        <section
          id="skills"
          className="scroll-mt-24 border-t border-white/10 py-20 lg:py-28"
        >
          <div className="mb-12 max-w-2xl">
            <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
              02 • Tech Stack & Skills
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              เทคโนโลยีและเครื่องมือที่ได้ใช้จริง
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              เครื่องมือและเฟรมเวิร์กที่เรียนรู้และลงมือใช้งานในการพัฒนาโปรเจกต์ระหว่างฝึกงาน
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.skills.map((group) => (
              <div
                key={group.category}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:border-white/25"
              >
                <div
                  className={`mb-4 h-1.5 w-12 rounded-full bg-gradient-to-r ${group.accent}`}
                />
                <h3 className="text-lg font-bold text-white">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 4. FEATURED WORKS / PROJECTS ================= */}
        <section
          id="works"
          className="scroll-mt-24 border-t border-white/10 py-20 lg:py-28"
        >
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-semibold text-fuchsia-300">
                03 • Featured Works
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                ผลงานระหว่างฝึกงาน
              </h2>
              <p className="mt-3 text-sm text-slate-400 sm:text-base">
                คลิกที่การ์ดผลงานแต่ละชิ้นเพื่อดูรายละเอียด รูปภาพเพิ่มเติม เอกสาร PDF และวิดีโอตัวอย่าง
              </p>
            </div>
          </div>

          {/* ดึงข้อมูลจริงจาก Backend (ครอบ Suspense สำหรับ Next.js 16) */}
          <Suspense fallback={<FeaturedWorksSkeleton />}>
            <FeaturedWorks />
          </Suspense>
        </section>

        {/* ================= 5. INTERNSHIP TIMELINE ================= */}
        <section
          id="timeline"
          className="scroll-mt-24 border-t border-white/10 py-20 lg:py-28"
        >
          <div className="mb-12 max-w-2xl">
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              04 • Internship Timeline
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              เส้นทางและพัฒนาการระหว่างฝึกงาน
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              ลำดับการทำงานและการเติบโตตั้งแต่ช่วงเริ่มต้นจนถึงการนำระบบขึ้นใช้งานจริง
            </p>
          </div>

          <div className="relative space-y-8 before:absolute before:bottom-2 before:left-4 before:top-2 before:w-px before:bg-gradient-to-b before:from-indigo-500 before:via-fuchsia-500 before:to-cyan-400 sm:before:left-6">
            {data.timeline.map((item, idx) => (
              <div key={idx} className="relative pl-12 sm:pl-16">
                {/* จุดวงกลมบนเส้น Timeline */}
                <span className="absolute left-2 top-6 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 ring-4 ring-fuchsia-500/40 sm:left-4">
                  <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
                </span>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:border-fuchsia-400/30 sm:p-7">
                  <span className="inline-block rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">
                    {item.period}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                      >
                        ✓ {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 6. CONTACT & LINKS ================= */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/10 py-20 lg:py-28"
        >
          <div className="rounded-[2rem] bg-gradient-to-br from-indigo-500/40 via-fuchsia-500/30 to-cyan-500/30 p-[1.5px] shadow-[0_30px_100px_-20px_rgba(168,85,247,0.3)]">
            <div className="rounded-[30px] bg-slate-900/95 px-6 py-12 text-center backdrop-blur-xl sm:px-12 sm:py-16">
              <span className="inline-block rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-semibold text-fuchsia-300">
                05 • Contact & Links
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {data.contact.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                {data.contact.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={`mailto:${data.contact.email}`}
                  className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  ✉️ {data.contact.email}
                </a>
                <a
                  href={data.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                >
                  GitHub ↗
                </a>
                <a
                  href={data.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={data.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:-translate-y-0.5 hover:bg-cyan-500/20 hover:text-white"
                >
                  📄 ดาวน์โหลด Resume
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= 7. FOOTER ================= */}
      <footer className="border-t border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-sm font-bold">
              ✦
            </div>
            <span className="text-sm font-bold text-white">{data.brandName}</span>
            <span className="text-xs text-slate-500">
              — {data.hero.role}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <Link href="/products" className="transition hover:text-fuchsia-300">
              ผลงานทั้งหมด
            </Link>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {data.hero.name}
          </p>
        </div>
      </footer>
    </div>
  );
}