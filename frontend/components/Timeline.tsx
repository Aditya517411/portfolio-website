'use client';

import { motion } from 'framer-motion';
import type { Education, Experience } from '@/lib/types';

type TimelineItem = (Education | Experience) & {
  __title: string;
  __subtitle: string;
  __period: string;
};

function fmt(d?: string) {
  if (!d) return '';
  return new Date(d).toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
}

function toItems(list: Education[] | Experience[], kind: 'education' | 'experience'): TimelineItem[] {
  return (list as any[]).map((entry) => ({
    ...entry,
    __title: kind === 'education' ? entry.degree || entry.institution : entry.position,
    __subtitle: kind === 'education' ? entry.institution : entry.company,
    __period: `${fmt(entry.startDate)} — ${entry.endDate ? fmt(entry.endDate) : 'Present'}`,
  }));
}

export default function Timeline({
  title,
  education,
  experience,
}: {
  title: string;
  education?: Education[];
  experience?: Experience[];
}) {
  const items = education ? toItems(education, 'education') : toItems(experience || [], 'experience');
  if (!items.length) return null;

  return (
    <section className="mx-auto max-w-4xl px-4 py-24">
      <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>

      <div className="relative mt-10 space-y-8 border-l border-white/10 pl-8">
        {items
          .sort((a, b) => a.order - b.order)
          .map((item, i) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass relative rounded-2xl p-6"
            >
              <span className="absolute -left-[41px] top-7 h-3 w-3 rounded-full bg-accent2 shadow-glow" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold">{item.__title}</h3>
                <span className="font-mono text-xs text-muted">{item.__period}</span>
              </div>
              <p className="text-sm text-accent2">{item.__subtitle}</p>
              {(item as Education).description && (
                <p className="mt-2 text-sm text-muted">{(item as Education).description}</p>
              )}
              {(item as Experience).responsibilities && (
                <p className="mt-2 text-sm text-muted">{(item as Experience).responsibilities}</p>
              )}
              {(item as Experience).achievements && (
                <p className="mt-2 text-sm text-muted">{(item as any).achievements}</p>
              )}
            </motion.div>
          ))}
      </div>
    </section>
  );
}
