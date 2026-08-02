'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { adminApi } from '@/lib/adminApi';

const RESOURCES = [
  { key: 'projects', path: '/projects/admin/all', label: 'Projects' },
  { key: 'blog', path: '/blog/admin/all', label: 'Blog Posts' },
  { key: 'messages', path: '/contact', label: 'Messages' },
  { key: 'certifications', path: '/certifications', label: 'Certifications' },
];

export default function DashboardOverviewPage() {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    RESOURCES.forEach(({ key, path }) => {
      adminApi
        .get<unknown[]>(path)
        .then((data) => setCounts((prev) => ({ ...prev, [key]: data.length })))
        .catch(() => {});
    });
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Overview</h1>
      <p className="mt-1 text-sm text-muted">Quick snapshot of your content. Use the sidebar to manage everything.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RESOURCES.map((r) => (
          <Link key={r.key} href={`/admin/dashboard/${r.key === 'blog' ? 'blog' : r.key}`} className="glass rounded-2xl p-5 hover:shadow-glow">
            <div className="font-display text-3xl font-bold text-gradient">{counts[r.key] ?? '—'}</div>
            <div className="mt-1 text-sm text-muted">{r.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
