'use client';

import { useEffect, useState } from 'react';
import { adminApi, uploadFile } from '@/lib/adminApi';

export type FieldType = 'text' | 'textarea' | 'number' | 'date' | 'checkbox' | 'tags' | 'select' | 'image';

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  options?: string[]; // for 'select'
}

interface Item {
  _id: string;
  [key: string]: any;
}

function emptyForm(fields: FieldConfig[]): Record<string, any> {
  const obj: Record<string, any> = {};
  fields.forEach((f) => {
    if (f.type === 'checkbox') obj[f.name] = false;
    else if (f.type === 'tags') obj[f.name] = '';
    else if (f.type === 'number') obj[f.name] = 0;
    else obj[f.name] = '';
  });
  return obj;
}

// Converts a stored item into editable form state (tags array -> comma string, etc).
function toFormState(item: Item, fields: FieldConfig[]) {
  const state: Record<string, any> = {};
  fields.forEach((f) => {
    const v = item[f.name];
    if (f.type === 'tags') state[f.name] = Array.isArray(v) ? v.join(', ') : v || '';
    else if (f.type === 'date') state[f.name] = v ? String(v).slice(0, 10) : '';
    else if (f.type === 'image') state[f.name] = v || null;
    else state[f.name] = v ?? (f.type === 'checkbox' ? false : '');
  });
  return state;
}

// Converts form state back to the API payload shape (comma string -> array, etc).
function toPayload(form: Record<string, any>, fields: FieldConfig[]) {
  const payload: Record<string, any> = { ...form };
  fields.forEach((f) => {
    if (f.type === 'tags') {
      payload[f.name] = String(form[f.name] || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (f.type === 'number') payload[f.name] = Number(form[f.name]) || 0;
  });
  return payload;
}

export default function GenericCrudManager({
  title,
  basePath,
  listPath,
  fields,
  sortLabel,
}: {
  title: string;
  basePath: string; // e.g. '/education' — used for create/update/delete
  listPath?: string; // e.g. '/projects/admin/all' — defaults to basePath if omitted
  fields: FieldConfig[];
  sortLabel: string; // field name shown as the row title, e.g. 'institution'
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Item | null>(null);
  const [form, setForm] = useState<Record<string, any>>(emptyForm(fields));
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await adminApi.get<Item[]>(listPath || basePath);
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [basePath]);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm(fields));
    setShowForm(true);
  }

  function openEdit(item: Item) {
    setEditing(item);
    setForm(toFormState(item, fields));
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const payload = toPayload(form, fields);
      if (editing) await adminApi.put(`${basePath}/${editing._id}`, payload);
      else await adminApi.post(basePath, payload);
      setShowForm(false);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this item? This cannot be undone.')) return;
    await adminApi.del(`${basePath}/${id}`);
    load();
  }

  async function handleImageUpload(fieldName: string, file: File) {
    setUploading(fieldName);
    try {
      const result = await uploadFile(file);
      setForm((prev) => ({ ...prev, [fieldName]: result }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(null);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <button onClick={openCreate} className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white shadow-glow hover:brightness-110">
          + Add
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      <div className="mt-6 glass rounded-2xl">
        {loading ? (
          <p className="p-6 text-sm text-muted">Loading…</p>
        ) : !items.length ? (
          <p className="p-6 text-sm text-muted">Nothing here yet — click Add to create the first one.</p>
        ) : (
          <ul className="divide-y divide-white/5">
            {items.map((item) => (
              <li key={item._id} className="flex items-center justify-between px-5 py-4">
                <span className="text-sm">{item[sortLabel] || item._id}</span>
                <div className="flex gap-3 text-sm">
                  <button onClick={() => openEdit(item)} className="text-accent2 hover:underline">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item._id)} className="text-red-400 hover:underline">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
          <form onSubmit={handleSubmit} className="glass max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold">{editing ? 'Edit' : 'Add'} {title}</h2>

            <div className="mt-4 space-y-4">
              {fields.map((f) => (
                <div key={f.name}>
                  <label className="mb-1 block text-xs font-semibold text-muted">{f.label}</label>

                  {f.type === 'textarea' && (
                    <textarea
                      rows={3}
                      value={form[f.name] || ''}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
                    />
                  )}

                  {f.type === 'checkbox' && (
                    <input
                      type="checkbox"
                      checked={!!form[f.name]}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.checked })}
                      className="h-4 w-4"
                    />
                  )}

                  {f.type === 'select' && (
                    <select
                      value={form[f.name] || ''}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
                    >
                      <option value="">Select…</option>
                      {f.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}

                  {f.type === 'image' && (
                    <div>
                      {form[f.name]?.url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={form[f.name].url} alt="" className="mb-2 h-16 w-16 rounded-lg object-cover" />
                      )}
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => e.target.files?.[0] && handleImageUpload(f.name, e.target.files[0])}
                        className="text-xs"
                      />
                      {uploading === f.name && <p className="mt-1 text-xs text-muted">Uploading…</p>}
                    </div>
                  )}

                  {['text', 'number', 'date', 'tags'].includes(f.type) && (
                    <input
                      type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'}
                      value={form[f.name] || ''}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      placeholder={f.type === 'tags' ? 'Comma-separated' : ''}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent2"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="rounded-full px-5 py-2 text-sm text-muted hover:text-ink">
                Cancel
              </button>
              <button type="submit" className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white shadow-glow hover:brightness-110">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
