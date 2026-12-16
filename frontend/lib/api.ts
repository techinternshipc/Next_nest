import { getApiUrl } from './fileUrl';

export async function fetchWithAuth(
  endpoint: string,
  options: RequestInit = {},
): Promise<Response> {
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers = new Headers(options.headers);

  // 1. แนบ Token ให้อัตโนมัติถ้ามี
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  // 2. ตั้ง Content-Type เป็น JSON เฉพาะเมื่อไม่ได้ส่ง FormData (อัปโหลดไฟล์)
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const url = endpoint.startsWith('http')
    ? endpoint
    : `${getApiUrl()}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const res = await fetch(url, {
    ...options,
    headers,
  });

  // 3. ถ้า Token หมดอายุหรือไม่ถูกต้อง (401) ให้ล้างข้อมูลแล้วเด้งไปหน้า Login
  if (res.status === 401 && typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  return res;
}