'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { SiteSettings } from '@/lib/types';

function useTypingEffect(words: string[]) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const current = words[wordIndex % words.length];
    const speed = deleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1200);
        return;
      }
      if (deleting && text === '') {
        setDeleting(false);
        setWordIndex((i) => i + 1);
        return;
      }
      setText(current.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

const STAT_LABELS: Record<string, string> = {
  totalProjects: 'Projects',
  certifications: 'Certifications',
  labsSolved: 'Labs Solved',
  tryHackMeRank: 'TryHackMe Rank',
  githubRepos: 'GitHub Repos',
  yearsLearning: 'Years Learning',
  blogPosts: 'Blog Posts',
};

export default function Hero({ settings, resumeUrl }: { settings: SiteSettings; resumeUrl?: string }) {
  const typed = useTypingEffect(settings.roles?.length ? settings.roles : ['Cybersecurity Student']);

  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-20 md:pt-32">
      <div className="cyber-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-3 font-mono text-sm text-accent2">Hey, I&apos;m</p>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
            {settings.name}
          </h1>
          <p className="mt-4 h-8 font-mono text-lg text-gradient md:text-2xl">
            {typed}
            <span className="animate-pulse">_</span>
          </p>
          <p className="mt-6 max-w-xl text-muted">{settings.introduction}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110">
              Hire Me
            </a>
            <a href="#contact" className="glass rounded-full px-6 py-3 text-sm font-semibold transition hover:shadow-glow">
              Contact Me
            </a>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="glass rounded-full px-6 py-3 text-sm font-semibold transition hover:shadow-glow">
                Download Resume
              </a>
            )}
            <a href="#projects" className="glass rounded-full px-6 py-3 text-sm font-semibold transition hover:shadow-glow">
              View Projects
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="glass relative mx-auto aspect-square w-56 overflow-hidden rounded-full shadow-glow md:w-72"
        >
          {settings.profilePhoto?.url ? (
            <Image src={settings.profilePhoto.url} alt={settings.name} fill className="object-cover" priority />
          ) : (
            <div className="grid h-full w-full place-items-center font-display text-4xl text-gradient">
              {settings.name?.[0] || 'A'}
            </div>
          )}
        </motion.div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
        {Object.entries(settings.stats || {}).map(([key, value]) => (
          <div key={key} className="glass rounded-2xl px-4 py-5 text-center">
            <div className="font-display text-2xl font-bold text-gradient">{value}</div>
            <div className="mt-1 text-xs text-muted">{STAT_LABELS[key] || key}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
