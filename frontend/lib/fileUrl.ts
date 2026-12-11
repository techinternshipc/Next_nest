export const getFileUrl = (path?: string | null): string => {
  if (!path) return '';
  if (path.startsWith('blob:') || path.startsWith('http')) return path;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://192.168.1.10:40000/api';
  const baseUrl = apiUrl.replace(/\/api\/?$/, '');
  return `${baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
};