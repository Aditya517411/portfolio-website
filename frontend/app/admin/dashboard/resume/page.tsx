'use client';

import { useEffect, useState } from 'react';
import { adminApi } from '@/lib/adminApi';
import type { Resume } from '@/lib/types';

export default function ResumeAdminPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [label, setLabel] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    const data = await adminApi.get<Resume[]>('/resume/admin/all');
    setResumes(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('label', label || 'Resume');
      form.append('active', 'true');
      await adminApi.post('/resume', form);
      setLabel('');
      setFile(null);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  async function activate(id: string) {
    await adminApi.put(`/resume/${id}/activate`, {});
    load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this resume version?')) return;
    await adminApi.del(`/resume/${id}`);
    load();
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Resume</h1>

      <form onSubmit={handleUpload} className="glass mt-6 flex flex-wrap items-end gap-4 rounded-2xl p-6">
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted">Label</label>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. 2026 — General"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted">PDF File</label>
          <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="text-xs" />
        </div>
        <button type="submit" disabled={uploading || !file} className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white shadow-glow disabled:opacity-60">
          {uploading ? 'Uploading…' : 'Upload as active'}
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}

      <div className="glass mt-6 rounded-2xl">
        {!resumes.length ? (
          <p className="p-6 text-sm text-muted">No resume uploaded yet.</p>
        ) : (
          <ul className="divide-y divide-white/5">
            {resumes.map((r) => (
              <li key={r._id} className="flex items-center justify-between px-5 py-4">
                <div>
                  <span className="text-sm font-semibold">{r.label}</span>
                  {r.active && <span className="ml-2 rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent2">Active</span>}
                  <p className="text-xs text-muted">{new Date(r.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-4 text-sm">
                  <a href={r.file.url} target="_blank" rel="noreferrer" className="text-accent2 hover:underline">
                    View
                  </a>
                  {!r.active && (
                    <button onClick={() => activate(r._id)} className="text-accent2 hover:underline">
                      Make active
                    </button>
                  )}
                  <button onClick={() => remove(r._id)} className="text-red-400 hover:underline">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
