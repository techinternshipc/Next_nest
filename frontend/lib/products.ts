import { getApiUrl } from './config';
import { fetchWithAuth } from './api';
import type { Product } from './types';

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${getApiUrl()}/products`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Fetch products failed:', err);
    return [];
  }
}

export async function getProductById(id: string | number): Promise<Product | null> {
  try {
    const res = await fetch(`${getApiUrl()}/products/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error(`Fetch product ${id} failed:`, err);
    return null;
  }
}

export async function uploadProductFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetchWithAuth('/products/upload', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) throw new Error('อัปโหลดไฟล์ไม่สำเร็จ');
  const data = await res.json();
  return data.url;
}

export async function uploadProductFiles(files: File[]): Promise<string[]> {
  return Promise.all(files.map((file) => uploadProductFile(file)));
}