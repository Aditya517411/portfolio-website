'use client';

import { useEffect, useState } from 'react';
import { adminApi } from '@/lib/adminApi';
import type { ContactMessage } from '@/lib/types';

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const data = await adminApi.get<ContactMessage[]>('/contact');
    setMessages(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRead(msg: ContactMessage) {
    await adminApi.put(`/contact/${msg._id}/read`, { read: !msg.read });
    load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this message?')) return;
    await adminApi.del(`/contact/${id}`);
    load();
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Messages</h1>

      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="text-sm text-muted">Loading…</p>
        ) : !messages.length ? (
          <p className="text-sm text-muted">No messages yet.</p>
        ) : (
          messages.map((m) => (
            <div key={m._id} className={`glass rounded-2xl p-5 ${m.read ? 'opacity-70' : ''}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-semibold">{m.name}</span>{' '}
                  <span className="text-sm text-muted">&lt;{m.email}&gt;</span>
                  {m.phone && <span className="ml-2 text-sm text-muted">· {m.phone}</span>}
                </div>
                <span className="font-mono text-xs text-muted">
                  {new Date(m.createdAt).toLocaleString()}
                </span>
              </div>
              {m.subject && <p className="mt-1 text-sm font-semibold text-accent2">{m.subject}</p>}
              <p className="mt-2 whitespace-pre-line text-sm text-muted">{m.message}</p>
              <div className="mt-3 flex gap-4 text-sm">
                <button onClick={() => toggleRead(m)} className="text-accent2 hover:underline">
                  Mark {m.read ? 'unread' : 'read'}
                </button>
                <button onClick={() => remove(m._id)} className="text-red-400 hover:underline">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
