export interface StatItem {
  label: string;
  value: string;
  sublabel?: string;
}

export interface SkillGroup {
  category: string;
  accent: string;
  items: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface LandingData {
  brandName: string;
  hero: {
    badge: string;
    name: string;
    role: string;
    headlineHighlight: string;
    headlineRest: string;
    description: string;
    coverImageUrl: string | null; // เตรียมเชื่อมกับ /admin/hero ในขั้นถัดไป
  };
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    stats: StatItem[];
  };
  skills: SkillGroup[];
  timeline: TimelineItem[];
  contact: {
    title: string;
    description: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    resumeUrl: string; // วางลิงก์ไฟล์ PDF หรือปล่อย '#' ไว้ก่อนได้
  };
}

export const defaultLandingData: LandingData = {
  brandName: 'InternPort',
  hero: {
    badge: 'Internship Portfolio 2026',
    name: 'ชื่อ-นามสกุลของคุณ',
    role: 'Full-Stack Developer Intern',
    headlineHighlight: 'บันทึกผลงานและระบบจริง',
    headlineRest: 'ตลอดการฝึกงานสายพัฒนาเว็บ',
    description:
      'รวบรวมโปรเจกต์ ระบบที่ลงมือออกแบบ พัฒนา และนำขึ้นใช้งานจริงระหว่างฝึกงาน ตั้งแต่หน้าบ้าน หลังบ้าน ฐานข้อมูล ไปจนถึงการ Deploy บน Server',
    coverImageUrl: null,
  },
  about: {
    title: 'เกี่ยวกับฉัน & ภาพรวมการฝึกงาน',
    subtitle: 'บทบาทหน้าที่และประสบการณ์ที่ได้ลงมือทำจริงในทีมพัฒนา',
    paragraphs: [
      'เข้ามาฝึกงานในตำแหน่ง Full-Stack Developer Intern โดยได้รับผิดชอบพัฒนาเว็บแอปพลิเคชันแบบครบวงจร ตั้งแต่การออกแบบโครงสร้าง Frontend ด้วย Next.js การสร้าง RESTful API ด้วย NestJS ไปจนถึงการจัดการฐานข้อมูลและการอัปโหลดไฟล์สื่อ',
      'เว็บไซต์นี้สร้างขึ้นเพื่อเป็นพื้นที่รวบรวมผลงานจริงทั้งหมดที่ทำระหว่างฝึกงาน พร้อมระบบหลังบ้านสำหรับเพิ่ม แก้ไข และอัปเดตผลงานได้ตลอดเวลา',
    ],
    stats: [
      { label: 'ระยะเวลาฝึกงาน', value: '4 เดือน', sublabel: 'เต็มเวลา (Full-time)' },
      { label: 'บทบาทหลัก', value: 'Full-Stack', sublabel: 'Next.js & NestJS' },
      { label: 'ระบบที่พัฒนา', value: 'End-to-End', sublabel: 'UI / API / DB / Deploy' },
      { label: 'โครงสร้างระบบ', value: 'Docker', sublabel: 'CI/CD Automated' },
    ],
  },
  skills: [
    {
      category: 'Frontend',
      accent: 'from-indigo-500 to-cyan-400',
      items: ['Next.js (App Router)', 'React', 'TypeScript', 'Tailwind CSS'],
    },
    {
      category: 'Backend & API',
      accent: 'from-fuchsia-500 to-pink-500',
      items: ['NestJS', 'RESTful API', 'JWT Authentication', 'Role-Based Guard'],
    },
    {
      category: 'Database & Storage',
      accent: 'from-emerald-500 to-teal-400',
      items: ['PostgreSQL', 'Prisma ORM', 'MinIO Object Storage', 'File Upload'],
    },
    {
      category: 'Deployment & Tools',
      accent: 'from-amber-500 to-orange-500',
      items: ['Docker & Compose', 'GitHub Actions CI/CD', 'Nginx', 'Git / Postman'],
    },
  ],
  timeline: [
    {
      period: 'ช่วงที่ 1 • เดือนที่ 1',
      title: 'เรียนรู้ Tech Stack และวางโครงสร้างระบบ',
      description:
        'ศึกษา Next.js, NestJS, Prisma ORM และออกแบบสถาปัตยกรรมฐานข้อมูล รวมถึงสร้าง API พื้นฐานสำหรับระบบ CRUD',
      highlights: ['ตั้งค่าโปรเจกต์ Next.js + NestJS', 'เชื่อมต่อ PostgreSQL ด้วย Prisma', 'ทดสอบ API ด้วย Postman'],
    },
    {
      period: 'ช่วงที่ 2 • เดือนที่ 2–3',
      title: 'พัฒนาระบบ Authentication, สื่อ และแยกสิทธิ์ Admin',
      description:
        'ทำระบบ Login/Register ด้วย JWT แยกสิทธิ์ User/Admin เชื่อมต่อ MinIO สำหรับเก็บรูปภาพ เอกสาร PDF และวิดีโอ พร้อมจัดโครงสร้างโค้ดให้รองรับการขยายระบบ',
      highlights: ['JWT Auth & Role Guard', 'อัปโหลดรูป แกลเลอรี PDF วิดีโอผ่าน MinIO', 'แยกโครงสร้างหน้าบ้าน-หลังบ้าน'],
    },
    {
      period: 'ช่วงที่ 3 • เดือนที่ 4',
      title: 'Deploy ขึ้น Server จริงและจัดทำระบบโชว์ผลงาน',
      description:
        'ทำ Docker Containerization วางระบบ Automated Deploy ด้วย GitHub Actions และสร้างหน้า Landing Page เพื่อสรุปและนำเสนอผลงานทั้งหมด',
      highlights: ['Docker Compose บน Ubuntu Server', 'GitHub Actions CI/CD Pipeline', 'Portfolio Landing Page & CMS'],
    },
  ],
  contact: {
    title: 'สนใจพูดคุยหรือดูผลงานเพิ่มเติม?',
    description:
      'สามารถติดต่อสอบถามรายละเอียดโปรเจกต์ หรือดูซอร์สโค้ดและเอกสารสรุปการฝึกงานได้จากช่องทางด้านล่างครับ',
    email: 'your.email@example.com',
    githubUrl: 'https://github.com/techinternshipc',
    linkedinUrl: 'https://linkedin.com',
    resumeUrl: '#',
  },
};