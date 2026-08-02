'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#certifications', label: 'Certifications' },
  { href: '/blog', label: 'Blog' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar({ name }: { name: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <nav className="glass mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full px-5 py-3">
        <Link href="/" className="font-display text-lg font-bold text-gradient">
          {name}
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted transition hover:text-ink">
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <button
          className="glass grid h-10 w-10 place-items-center rounded-full md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <div className="glass mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-4 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <div className="px-3 pt-2">
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
