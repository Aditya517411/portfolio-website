import type { Metadata } from 'next';
import { Unbounded, Outfit } from 'next/font/google';
import './globals.css';
import { apiGet } from '@/lib/api';
import type { SiteSettings } from '@/lib/types';

const display = Unbounded({ subsets: ['latin'], variable: '--font-display', weight: ['500', '700', '900'] });
const body = Outfit({ subsets: ['latin'], variable: '--font-body', weight: ['300', '400', '500', '600'] });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await apiGet<SiteSettings>('/settings');
  return {
    title: settings?.seoTitle || `${settings?.name || 'Aditya'} — Cybersecurity Portfolio`,
    description:
      settings?.seoDescription ||
      'Cybersecurity student, ethical hacker, and full-stack developer — projects, certifications, and research.',
    openGraph: {
      title: settings?.seoTitle || `${settings?.name || 'Aditya'} — Cybersecurity Portfolio`,
      description: settings?.seoDescription || '',
      images: settings?.ogImage?.url ? [settings.ogImage.url] : [],
    },
  };
}

// Inline, pre-hydration script — reads the saved theme (or system preference)
// and sets data-theme before paint, so there's no flash of the wrong theme.
const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
