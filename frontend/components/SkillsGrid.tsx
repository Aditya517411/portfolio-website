'use client';

import { motion } from 'framer-motion';
import type { Skill } from '@/lib/types';

export default function SkillsGrid({ skills }: { skills: Skill[] }) {
  if (!skills.length) return null;

  const byCategory = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    const cat = s.category || 'Other';
    acc[cat] = acc[cat] || [];
    acc[cat].push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-24">
      <h2 className="font-display text-3xl font-bold md:text-4xl">
        Skills <span className="text-gradient">&amp; Tools</span>
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(byCategory).map(([category, items]) => (
          <div key={category} className="glass rounded-2xl p-6">
            <h3 className="mb-4 font-display text-sm font-semibold text-accent2">{category}</h3>
            <div className="space-y-4">
              {items
                .sort((a, b) => a.order - b.order)
                .map((skill) => (
                  <div key={skill._id}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span>{skill.name}</span>
                      <span className="text-muted">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
