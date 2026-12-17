import { getPublicBaseUrl } from './config';

export function getFileUrl(path?: string | null): string {
  if (!path) return '';

  // รองรับ Full URL จาก MinIO / Cloud Storage และไฟล์ Preview (blob:) ก่อนอัปโหลด
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  // รองรับไฟล์เก่าที่เคยเก็บใน /uploads
  const baseUrl = getPublicBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
}