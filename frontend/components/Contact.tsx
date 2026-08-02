'use client';

import { useState } from 'react';
import type { SiteSettings, SocialLink } from '@/lib/types';
import SocialIcons from './SocialIcons';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Contact({ settings, socialLinks }: { settings: SiteSettings; socialLinks: SocialLink[] }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong');
      setStatus('sent');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24">
      <h2 className="font-display text-3xl font-bold md:text-4xl">
        Get In <span className="text-gradient">Touch</span>
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="glass grid gap-4 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-accent2"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-accent2"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Phone (optional)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-accent2"
            />
            <input
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-accent2"
            />
          </div>
          <textarea
            required
            rows={5}
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-accent2"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'sent' && <p className="text-sm text-accent2">Message sent — thanks! I&apos;ll get back to you soon.</p>}
          {status === 'error' && <p className="text-sm text-red-400">{errorMsg}</p>}
        </form>

        <div className="glass flex flex-col gap-4 rounded-2xl p-6">
          {settings.officeAddress && (
            <div>
              <h3 className="text-sm font-semibold text-muted">Location</h3>
              <p className="mt-1 text-sm">{settings.officeAddress}</p>
            </div>
          )}
          {settings.workingHours && (
            <div>
              <h3 className="text-sm font-semibold text-muted">Working Hours</h3>
              <p className="mt-1 text-sm">{settings.workingHours}</p>
            </div>
          )}
          <div className="flex gap-4 text-sm">
            {settings.whatsapp && (
              <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="text-accent2 hover:underline">
                WhatsApp
              </a>
            )}
            {settings.telegram && (
              <a href={`https://t.me/${settings.telegram}`} target="_blank" rel="noreferrer" className="text-accent2 hover:underline">
                Telegram
              </a>
            )}
          </div>
          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted">Find me online</h3>
            <SocialIcons links={socialLinks} />
          </div>
        </div>
      </div>
    </section>
  );
}
