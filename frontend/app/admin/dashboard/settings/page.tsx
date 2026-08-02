'use client';

import { useEffect, useState } from 'react';
import { adminApi, uploadFile } from '@/lib/adminApi';
import type { SiteSettings } from '@/lib/types';

const TEXT_FIELDS: [keyof SiteSettings, string][] = [
  ['introduction', 'Introduction'],
  ['biography', 'Biography'],
  ['careerGoal', 'Career Goal'],
  ['mission', 'Mission'],
  ['vision', 'Vision'],
  ['professionalSummary', 'Professional Summary'],
];

export default function SettingsAdminPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    adminApi.get<SiteSettings>('/settings').then(setSettings);
  }, []);

  function update<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  function updateList(key: keyof SiteSettings, csv: string) {
    update(key, csv.split(',').map((s) => s.trim()).filter(Boolean) as any);
  }

  function updateStat(key: keyof SiteSettings['stats'], value: string) {
    setSettings((prev) =>
      prev ? { ...prev, stats: { ...prev.stats, [key]: key === 'tryHackMeRank' ? value : Number(value) || 0 } } : prev
    );
  }

  async function handlePhotoUpload(file: File) {
    const result = await uploadFile(file);
    update('profilePhoto', result);
  }

  async function handleSave() {
    if (!settings) return;
    setSaving(true);
    setMessage('');
    try {
      await adminApi.put('/settings', settings);
      setMessage('Saved.');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  if (!settings) return <p className="text-sm text-muted">Loading…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl font-bold">Site Settings</h1>

      <div className="glass mt-6 space-y-4 rounded-2xl p-6">
        <h2 className="font-display text-sm font-semibold text-accent2">Hero</h2>
        <input
          value={settings.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="Name"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
        <input
          value={settings.roles?.join(', ') || ''}
          onChange={(e) => updateList('roles', e.target.value)}
          placeholder="Roles, comma-separated (typing effect)"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
        <div>
          {settings.profilePhoto?.url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={settings.profilePhoto.url} alt="" className="mb-2 h-16 w-16 rounded-full object-cover" />
          )}
          <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && handlePhotoUpload(e.target.files[0])} className="text-xs" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {(Object.keys(settings.stats) as (keyof SiteSettings['stats'])[]).map((key) => (
            <div key={key}>
              <label className="mb-1 block text-xs text-muted">{key}</label>
              <input
                value={settings.stats[key]}
                onChange={(e) => updateStat(key, e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="glass mt-6 space-y-4 rounded-2xl p-6">
        <h2 className="font-display text-sm font-semibold text-accent2">About</h2>
        {TEXT_FIELDS.map(([key, label]) => (
          <div key={key}>
            <label className="mb-1 block text-xs text-muted">{label}</label>
            <textarea
              rows={2}
              value={(settings[key] as string) || ''}
              onChange={(e) => update(key, e.target.value as any)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
            />
          </div>
        ))}
        <input
          value={settings.interests?.join(', ') || ''}
          onChange={(e) => updateList('interests', e.target.value)}
          placeholder="Interests, comma-separated"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
        <input
          value={settings.languages?.join(', ') || ''}
          onChange={(e) => updateList('languages', e.target.value)}
          placeholder="Languages, comma-separated"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
        <input
          value={settings.softSkills?.join(', ') || ''}
          onChange={(e) => updateList('softSkills', e.target.value)}
          placeholder="Soft skills, comma-separated"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
      </div>

      <div className="glass mt-6 space-y-4 rounded-2xl p-6">
        <h2 className="font-display text-sm font-semibold text-accent2">Contact</h2>
        <input
          value={settings.officeAddress}
          onChange={(e) => update('officeAddress', e.target.value)}
          placeholder="Office address"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
        <input
          value={settings.workingHours}
          onChange={(e) => update('workingHours', e.target.value)}
          placeholder="Working hours"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            value={settings.whatsapp}
            onChange={(e) => update('whatsapp', e.target.value)}
            placeholder="WhatsApp number"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
          />
          <input
            value={settings.telegram}
            onChange={(e) => update('telegram', e.target.value)}
            placeholder="Telegram username"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
          />
        </div>
      </div>

      <div className="glass mt-6 space-y-4 rounded-2xl p-6">
        <h2 className="font-display text-sm font-semibold text-accent2">SEO</h2>
        <input
          value={settings.seoTitle}
          onChange={(e) => update('seoTitle', e.target.value)}
          placeholder="SEO title"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
        <textarea
          rows={2}
          value={settings.seoDescription}
          onChange={(e) => update('seoDescription', e.target.value)}
          placeholder="SEO description"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
        />
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-6 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow hover:brightness-110 disabled:opacity-60"
      >
        {saving ? 'Saving…' : 'Save Settings'}
      </button>
      {message && <p className="mt-2 text-sm text-accent2">{message}</p>}
    </div>
  );
}
