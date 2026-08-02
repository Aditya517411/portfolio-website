const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Server-side fetch wrapper with a short revalidate window, so freshly-published
// admin edits show up within a minute without needing a full redeploy.
async function apiGet<T>(path: string, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}/api${path}`, { next: { revalidate } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export { apiGet, API_URL };
