import Image from 'next/image';
import type { Certification } from '@/lib/types';

export default function CertificationsGrid({ certifications }: { certifications: Certification[] }) {
  if (!certifications.length) return null;

  return (
    <section id="certifications" className="mx-auto max-w-6xl px-4 py-24">
      <h2 className="font-display text-3xl font-bold md:text-4xl">
        Certifications <span className="text-gradient">&amp; Credentials</span>
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications
          .sort((a, b) => a.order - b.order)
          .map((cert) => (
            <div key={cert._id} className="glass flex gap-4 rounded-2xl p-5">
              {cert.image?.url && (
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white/5">
                  <Image src={cert.image.url} alt={cert.organization || cert.title} fill className="object-contain p-1" />
                </div>
              )}
              <div>
                <h3 className="font-display text-sm font-semibold">{cert.title}</h3>
                <p className="text-xs text-accent2">{cert.organization}</p>
                {cert.date && (
                  <p className="mt-1 font-mono text-xs text-muted">
                    {new Date(cert.date).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                  </p>
                )}
                <div className="mt-2 flex gap-3 text-xs">
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="text-accent2 hover:underline">
                      Verify
                    </a>
                  )}
                  {cert.pdf?.url && (
                    <a href={cert.pdf.url} target="_blank" rel="noreferrer" className="text-accent2 hover:underline">
                      Certificate
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
