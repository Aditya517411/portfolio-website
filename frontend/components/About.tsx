import type { SiteSettings } from '@/lib/types';

function Chips({ title, items }: { title: string; items: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold text-muted">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="glass rounded-full px-3 py-1 text-xs">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function About({ settings }: { settings: SiteSettings }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24">
      <h2 className="font-display text-3xl font-bold md:text-4xl">
        About <span className="text-gradient">Me</span>
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="glass space-y-4 rounded-2xl p-6">
          <p className="text-muted">{settings.biography}</p>
          {settings.professionalSummary && <p className="text-muted">{settings.professionalSummary}</p>}
        </div>

        <div className="grid gap-4">
          {settings.mission && (
            <div className="glass rounded-2xl p-5">
              <h3 className="mb-1 font-display text-sm font-semibold text-accent2">Mission</h3>
              <p className="text-sm text-muted">{settings.mission}</p>
            </div>
          )}
          {settings.vision && (
            <div className="glass rounded-2xl p-5">
              <h3 className="mb-1 font-display text-sm font-semibold text-accent2">Vision</h3>
              <p className="text-sm text-muted">{settings.vision}</p>
            </div>
          )}
          {settings.careerGoal && (
            <div className="glass rounded-2xl p-5">
              <h3 className="mb-1 font-display text-sm font-semibold text-accent2">Career Goal</h3>
              <p className="text-sm text-muted">{settings.careerGoal}</p>
            </div>
          )}
        </div>
      </div>

      <div className="glass mt-8 grid gap-6 rounded-2xl p-6 md:grid-cols-3">
        <Chips title="Interests" items={settings.interests} />
        <Chips title="Languages" items={settings.languages} />
        <Chips title="Soft Skills" items={settings.softSkills} />
      </div>
    </section>
  );
}
