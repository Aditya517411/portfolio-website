import Link from 'next/link';
import Image from 'next/image';
import type { BlogPost } from '@/lib/types';

export default function BlogPreview({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          From the <span className="text-gradient">Blog</span>
        </h2>
        <Link href="/blog" className="text-sm font-semibold text-accent2 hover:underline">
          View all
        </Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <Link key={post._id} href={`/blog/${post.slug}`} className="glass group overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-glow">
            {post.coverImage?.url && (
              <div className="relative aspect-video overflow-hidden bg-white/5">
                <Image src={post.coverImage.url} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
            )}
            <div className="p-5">
              <p className="text-xs text-accent2">{post.category} · {post.readingTimeMinutes} min read</p>
              <h3 className="mt-1 font-display text-base font-semibold">{post.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
