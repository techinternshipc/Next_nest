export interface UserInfo {
  id?: number;
  email: string;
  name?: string;
  role: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description?: string | null;
  imageUrl?: string | null;
  images?: string[] | null;
  pdfUrl?: string | null;
  videoUrl?: string | null;
  createdAt?: string;
}