import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiGithub, FiExternalLink, FiFigma, FiFileText, FiArrowLeft } from 'react-icons/fi';
import { apiGet } from '@/lib/api';
import type { Project, SiteSettings, SocialLink } from '@/lib/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = await apiGet<Project>(`/projects/${params.slug}`);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const [project, settings] = await Promise.all([
    apiGet<Project>(`/projects/${params.slug}`),
    apiGet<SiteSettings>('/settings'),
  ]);

  if (!project) notFound();

  return (
    <main>
      <Navbar name={settings?.name || 'Aditya'} />

      <article className="mx-auto max-w-4xl px-4 py-16">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <FiArrowLeft /> Back to projects
        </Link>

        <h1 className="mt-6 font-display text-3xl font-bold md:text-5xl">{project.title}</h1>
        {project.summary && <p className="mt-4 text-lg text-muted">{project.summary}</p>}

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="glass flex items-center gap-2 rounded-full px-4 py-2 hover:shadow-glow">
              <FiGithub /> GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="glass flex items-center gap-2 rounded-full px-4 py-2 hover:shadow-glow">
              <FiExternalLink /> Live Demo
            </a>
          )}
          {project.figmaUrl && (
            <a href={project.figmaUrl} target="_blank" rel="noreferrer" className="glass flex items-center gap-2 rounded-full px-4 py-2 hover:shadow-glow">
              <FiFigma /> Figma
            </a>
          )}
          {project.documentation?.url && (
            <a href={project.documentation.url} target="_blank" rel="noreferrer" className="glass flex items-center gap-2 rounded-full px-4 py-2 hover:shadow-glow">
              <FiFileText /> {project.documentation.label || 'Documentation'}
            </a>
          )}
        </div>

        {project.coverImage?.url && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl">
            <Image src={project.coverImage.url} alt={project.title} fill className="object-cover" priority />
          </div>
        )}

        {!!project.screenshots?.length && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
            {project.screenshots.map((s, i) => (
              <div key={s.publicId || i} className="relative aspect-video overflow-hidden rounded-xl">
                {s.url && <Image src={s.url} alt={`${project.title} screenshot ${i + 1}`} fill className="object-cover" />}
              </div>
            ))}
          </div>
        )}

        {project.videoUrl && (
          <div className="mt-6 aspect-video overflow-hidden rounded-2xl">
            <video src={project.videoUrl} controls className="h-full w-full" />
          </div>
        )}

        <div className="glass mt-8 flex flex-wrap gap-2 rounded-2xl p-4">
          {project.techStack?.map((t) => (
            <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-10 space-y-8">
          {project.description && (
            <section>
              <h2 className="font-display text-xl font-semibold text-accent2">Overview</h2>
              <p className="mt-2 whitespace-pre-line text-muted">{project.description}</p>
            </section>
          )}
          {project.challenges && (
            <section>
              <h2 className="font-display text-xl font-semibold text-accent2">Challenges</h2>
              <p className="mt-2 whitespace-pre-line text-muted">{project.challenges}</p>
            </section>
          )}
          {project.solutions && (
            <section>
              <h2 className="font-display text-xl font-semibold text-accent2">Solutions</h2>
              <p className="mt-2 whitespace-pre-line text-muted">{project.solutions}</p>
            </section>
          )}
          {project.lessonsLearned && (
            <section>
              <h2 className="font-display text-xl font-semibold text-accent2">Lessons Learned</h2>
              <p className="mt-2 whitespace-pre-line text-muted">{project.lessonsLearned}</p>
            </section>
          )}
        </div>
      </article>

      <Footer name={settings?.name || 'Aditya'} />
    </main>
  );
}
