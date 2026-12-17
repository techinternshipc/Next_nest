export function getApiUrl(): string {
  // ฝั่ง Server (Server Component / ใน Docker Container)
  if (typeof window === 'undefined') {
    return (
      process.env.INTERNAL_API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      'http://localhost:3001/api'
    );
  }

  // ฝั่ง Browser: ถ้ามี NEXT_PUBLIC_API_URL (เช่น Local dev) ให้ใช้ก่อน ไม่งั้นใช้ '/api' ผ่าน Nginx
  return process.env.NEXT_PUBLIC_API_URL || '/api';
}

export function getPublicBaseUrl(): string {
  const publicApi = process.env.NEXT_PUBLIC_API_URL;
  if (!publicApi) return ''; // ถ้าไม่ได้ตั้งค่า ให้ใช้ path แบบ relative (ตามโดเมน/IP ที่เปิดอยู่)
  return publicApi.replace(/\/api\/?$/, '');
}