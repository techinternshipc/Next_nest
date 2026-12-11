export const getFileUrl = (path?: string | null): string => {
  if (!path) return '';
  if (path.startsWith('blob:') || path.startsWith('http')) return path;

  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  // กรณีรันบน Browser ให้ต่อกับ Host ปัจจุบันที่พอร์ต 3001 (เช่น http://192.168.1.10:3001/uploads/...)
  if (typeof window !== 'undefined') {
    return `${window.location.protocol}//${window.location.hostname}:3001${cleanPath}`;
  }

  // กรณี Server-side Render
  const baseUrl =
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    (process.env.NEXT_PUBLIC_API_URL?.startsWith('http')
      ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, '')
      : 'http://192.168.1.10:3001');

  return `${baseUrl}${cleanPath}`;
};