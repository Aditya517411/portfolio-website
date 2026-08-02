'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import type { Project } from '@/lib/types';

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))] as string[],
    [projects]
  );
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  if (!projects.length) return null;

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24">
      <h2 className="font-display text-3xl font-bold md:text-4xl">
        Featured <span className="text-gradient">Projects</span>
      </h2>

      {categories.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                active === cat ? 'bg-accent text-white shadow-glow' : 'glass text-muted hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <motion.article
            key={project._id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
            className="glass group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="relative aspect-video overflow-hidden bg-white/5">
              {project.coverImage?.url && (
                <Image
                  src={project.coverImage.url}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              {project.featured && (
                <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-white">
                  Featured
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold">{project.title}</h3>
              <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted">{project.summary}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.techStack?.slice(0, 4).map((t) => (
                  <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-muted">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-4 text-sm">
                <Link href={`/projects/${project.slug}`} className="font-semibold text-accent2 hover:underline">
                  View Details
                </Link>
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub repo" className="text-muted hover:text-ink">
                    <FiGithub />
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label="Live demo" className="text-muted hover:text-ink">
                    <FiExternalLink />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
