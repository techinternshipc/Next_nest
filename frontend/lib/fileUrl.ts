export const getApiUrl = (): string => {
  if (typeof window !== 'undefined') {
    return '/api';
  }
  return process.env.INTERNAL_API_URL || 'http://backend:3001/api';
};

export const getFileUrl = (path?: string | null): string => {
  if (!path) return '';
  if (path.startsWith('blob:') || path.startsWith('http')) return path;

  return path.startsWith('/') ? path : `/${path}`;
};