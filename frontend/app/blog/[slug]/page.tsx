import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import { apiGet } from '@/lib/api';
import type { BlogPost, SiteSettings } from '@/lib/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const data = await apiGet<{ post: BlogPost }>(`/blog/${params.slug}`);
  if (!data?.post) return {};
  return { title: data.post.title, description: data.post.excerpt };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const [data, settings] = await Promise.all([
    apiGet<{ post: BlogPost; related: BlogPost[] }>(`/blog/${params.slug}`),
    apiGet<SiteSettings>('/settings'),
  ]);

  if (!data?.post) notFound();
  const { post, related } = data;

  return (
    <main>
      <Navbar name={settings?.name || 'Aditya'} />

      <article className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <FiArrowLeft /> Back to blog
        </Link>

        <p className="mt-6 text-xs text-accent2">
          {post.category} · {post.readingTimeMinutes} min read
          {post.publishedAt && ` · ${new Date(post.publishedAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}`}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-5xl">{post.title}</h1>

        {post.coverImage?.url && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl">
            <Image src={post.coverImage.url} alt={post.title} fill className="object-cover" priority />
          </div>
        )}

        <div className="prose prose-invert mt-8 max-w-none whitespace-pre-line text-muted">{post.content}</div>

        {!!post.tags?.length && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs">
                #{t}
              </span>
            ))}
          </div>
        )}
      </article>

      {!!related?.length && (
        <div className="mx-auto max-w-3xl px-4 pb-16">
          <h2 className="font-display text-xl font-semibold">Related Posts</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r._id} href={`/blog/${r.slug}`} className="glass rounded-xl p-4 text-sm hover:shadow-glow">
                {r.title}
              </Link>
            ))}
          </div>
        </div>
      )}

      <Footer name={settings?.name || 'Aditya'} />
    </main>
  );
}
