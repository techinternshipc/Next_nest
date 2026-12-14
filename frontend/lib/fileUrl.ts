export const getApiUrl = (): string => {
  if (typeof window !== 'undefined') {
    return '/api';
  }
  return process.env.INTERNAL_API_URL || 'http://backend:3001/api';
};

// export const getFileUrl = (path?: string | null): string => {
//   if (!path) return '';
//   if (path.startsWith('blob:') || path.startsWith('http')) return path;

//   return path.startsWith('/') ? path : `/${path}`;
// };
export function getFileUrl(path?: string | null): string {
  if (!path) return '';
  // ถ้าเป็น Full URL จาก MinIO / Cloud Storage แล้ว ให้คืนค่าตรงๆ ได้เลย
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  // รองรับไฟล์เก่าที่เคยเก็บใน /uploads
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, '') || 'http://192.168.1.10:40000';
  return `${baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
}