'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi, getToken, clearToken } from '@/lib/adminApi';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/admin/login');
      return;
    }
    adminApi
      .get('/auth/me')
      .then(() => setChecking(false))
      .catch(() => {
        clearToken();
        router.replace('/admin/login');
      });
  }, [router]);

  if (checking) {
    return (
      <div className="grid min-h-screen place-items-center text-muted">
        Checking session…
      </div>
    );
  }

  return <>{children}</>;
}
