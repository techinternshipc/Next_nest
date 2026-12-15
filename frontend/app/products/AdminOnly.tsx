'use client';

import { useEffect, useState } from 'react';

export default function AdminOnly({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        setIsAdmin(user.role === 'ADMIN');
      }
    } catch {
      setIsAdmin(false);
    }
  }, []);

  if (!isAdmin) return null;
  return <>{children}</>;
}