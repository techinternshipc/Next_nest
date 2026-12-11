export const getApiUrl = (): string => {
  if (typeof window !== 'undefined') {
    return `${window.location.protocol}//${window.location.hostname}:3001/api`;
  }
  return process.env.INTERNAL_API_URL || 'http://backend:3001/api';
};

export const getFileUrl = (path?: string | null): string => {
  if (!path) return '';
  if (path.startsWith('blob:') || path.startsWith('http')) return path;

  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  if (typeof window !== 'undefined') {
    return `${window.location.protocol}//${window.location.hostname}:3001${cleanPath}`;
  }

  return `http://backend:3001${cleanPath}`;
};