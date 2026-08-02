import Link from 'next/link';
import Image from 'next/image';
import { apiGet } from '@/lib/api';
import type { BlogPost, SiteSettings } from '@/lib/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const revalidate = 60;
export const metadata = { title: 'Blog' };

export default async function BlogIndexPage() {
  const [posts, settings] = await Promise.all([
    apiGet<BlogPost[]>('/blog'),
    apiGet<SiteSettings>('/settings'),
  ]);

  return (
    <main>
      <Navbar name={settings?.name || 'Aditya'} />

      <div className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="font-display text-3xl font-bold md:text-5xl">
          <span className="text-gradient">Blog</span>
        </h1>

        {!posts?.length ? (
          <p className="mt-8 text-muted">No posts published yet — check back soon.</p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post._id} href={`/blog/${post.slug}`} className="glass group overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-glow">
                {post.coverImage?.url && (
                  <div className="relative aspect-video overflow-hidden bg-white/5">
                    <Image src={post.coverImage.url} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-5">
                  <p className="text-xs text-accent2">{post.category} · {post.readingTimeMinutes} min read</p>
                  <h2 className="mt-1 font-display text-base font-semibold">{post.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer name={settings?.name || 'Aditya'} />
    </main>
  );
}
