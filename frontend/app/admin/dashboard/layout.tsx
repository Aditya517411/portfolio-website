'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FiLogOut } from 'react-icons/fi';
import AuthGuard from '@/components/admin/AuthGuard';
import { clearToken } from '@/lib/adminApi';

const NAV = [
  { href: '/admin/dashboard', label: 'Overview' },
  { href: '/admin/dashboard/projects', label: 'Projects' },
  { href: '/admin/dashboard/blog', label: 'Blog' },
  { href: '/admin/dashboard/education', label: 'Education' },
  { href: '/admin/dashboard/experience', label: 'Experience' },
  { href: '/admin/dashboard/certifications', label: 'Certifications' },
  { href: '/admin/dashboard/skills', label: 'Skills' },
  { href: '/admin/dashboard/achievements', label: 'Achievements' },
  { href: '/admin/dashboard/social-links', label: 'Social Links' },
  { href: '/admin/dashboard/resume', label: 'Resume' },
  { href: '/admin/dashboard/messages', label: 'Messages' },
  { href: '/admin/dashboard/settings', label: 'Site Settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <aside className="glass sticky top-0 hidden h-screen w-56 shrink-0 flex-col gap-1 rounded-none p-4 md:flex">
          <h1 className="mb-4 font-display text-sm font-bold text-gradient">Admin CMS</h1>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm transition ${
                pathname === item.href ? 'bg-accent/20 text-ink' : 'text-muted hover:bg-white/5 hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={() => {
              clearToken();
              router.push('/admin/login');
            }}
            className="mt-auto flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-muted hover:bg-white/5 hover:text-ink"
          >
            <FiLogOut /> Sign out
          </button>
        </aside>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </AuthGuard>
  );
}
