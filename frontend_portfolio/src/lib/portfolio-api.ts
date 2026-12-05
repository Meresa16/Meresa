const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export type PortfolioSection =
  | 'profile' | 'experience' | 'education' | 'certification'
  | 'skill_category' | 'skill' | 'project' | 'language' | 'award' | 'publication';

export interface PortfolioRecord {
  id: string;
  section: PortfolioSection;
  title: string;
  data: Record<string, unknown>;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

const tokenKey = 'portfolio-admin-session';
const refreshKey = 'portfolio-admin-refresh';
const PUBLIC_CACHE_TTL_MS = 60_000;
const publicCache = new Map<string, { expiresAt: number; records: PortfolioRecord[] }>();
const publicRequests = new Map<string, Promise<PortfolioRecord[]>>();

function clearPublicCache() {
  publicCache.clear();
}

function config() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error('Portfolio database is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }
  return { url: SUPABASE_URL.replace(/\/$/, ''), key: SUPABASE_ANON_KEY };
}

function accessToken() {
  return sessionStorage.getItem(tokenKey);
}

async function request<T>(path: string, init: RequestInit = {}, authenticated = false): Promise<T> {
  const { url, key } = config();
  const send = (token: string | null) => fetch(`${url}${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${token || key}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  let token = authenticated ? accessToken() : null;
  let response = await send(token);
  if (response.status === 401 && authenticated) {
    const refreshToken = sessionStorage.getItem(refreshKey);
    if (refreshToken) {
      const refreshed = await fetch(`${url}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { apikey: key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });
      if (refreshed.ok) {
        const session = await refreshed.json() as { access_token: string; refresh_token: string };
        sessionStorage.setItem(tokenKey, session.access_token);
        sessionStorage.setItem(refreshKey, session.refresh_token);
        token = session.access_token;
        response = await send(token);
      } else {
        sessionStorage.removeItem(tokenKey);
        sessionStorage.removeItem(refreshKey);
      }
    }
  }
  if (!response.ok) {
    if (authenticated && response.status === 401) { sessionStorage.removeItem(tokenKey); sessionStorage.removeItem(refreshKey); }
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || body.msg || body.error_description || `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const portfolioApi = {
  configured: Boolean(SUPABASE_URL && SUPABASE_ANON_KEY),
  async publicListMany(sections: PortfolioSection[]) {
    const uniqueSections = [...new Set(sections)];
    if (!uniqueSections.length) return [] as PortfolioRecord[];
    const cacheKey = uniqueSections.slice().sort().join(',');
    const cached = publicCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) return cached.records;

    const pending = publicRequests.get(cacheKey);
    if (pending) return pending;

    const sectionFilter = `in.(${uniqueSections.map(section => encodeURIComponent(section)).join(',')})`;
    const query = `/rest/v1/portfolio_content?select=*&section=${sectionFilter}&is_published=eq.true&order=sort_order.asc,created_at.desc`;
    const requestPromise = request<PortfolioRecord[]>(query)
      .then(records => {
        publicCache.set(cacheKey, { records, expiresAt: Date.now() + PUBLIC_CACHE_TTL_MS });
        return records;
      })
      .finally(() => publicRequests.delete(cacheKey));
    publicRequests.set(cacheKey, requestPromise);
    return requestPromise;
  },
  async publicList(section: PortfolioSection) {
    return this.publicListMany([section]);
  },
  async login(email: string, password: string) {
    const result = await request<{ access_token: string; refresh_token: string; user: { email?: string } }>(
      '/auth/v1/token?grant_type=password',
      { method: 'POST', body: JSON.stringify({ email, password }) },
    );
    sessionStorage.setItem(tokenKey, result.access_token);
    sessionStorage.setItem(refreshKey, result.refresh_token);
    return result.user;
  },
  logout() {
    const token = accessToken();
    sessionStorage.removeItem(tokenKey);
    sessionStorage.removeItem(refreshKey);
    if (token && SUPABASE_URL && SUPABASE_ANON_KEY) {
      void fetch(`${SUPABASE_URL.replace(/\/$/, '')}/auth/v1/logout`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
      });
    }
  },
  isAuthenticated() {
    return Boolean(accessToken());
  },
  async adminList(section: PortfolioSection) {
    return request<PortfolioRecord[]>(
      `/rest/v1/portfolio_content?select=*&section=eq.${encodeURIComponent(section)}&order=sort_order.asc,created_at.desc`,
      {}, true,
    );
  },
  async save(record: Partial<PortfolioRecord> & { section: PortfolioSection; title: string; data: Record<string, unknown> }) {
    const isNew = !record.id;
    const result = await request<PortfolioRecord[]>(
      `/rest/v1/portfolio_content${isNew ? '' : `?id=eq.${record.id}`}`,
      {
        method: isNew ? 'POST' : 'PATCH',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify(record),
      }, true,
    );
    clearPublicCache();
    return result;
  },
  async uploadMedia(file: File) {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type)) throw new Error('Only JPG, PNG, WebP and PDF files are accepted.');
    if (file.size > 10 * 1024 * 1024) throw new Error('File size must not exceed 10 MB.');
    const { url, key } = config();
    const token = accessToken();
    if (!token) throw new Error('Please sign in again before uploading.');
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
    const path = `uploads/${crypto.randomUUID()}-${safeName}`;
    const response = await fetch(`${url}/storage/v1/object/portfolio-media/${path}`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${token}`, 'Content-Type': file.type, 'x-upsert': 'false' },
      body: file,
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.message || body.error || `Upload failed (${response.status})`);
    }
    return `${url}/storage/v1/object/public/portfolio-media/${path}`;
  },
  async remove(id: string) {
    await request<void>(`/rest/v1/portfolio_content?id=eq.${id}`, { method: 'DELETE' }, true);
    clearPublicCache();
  },
};

export function parseRecordData(value: string): Record<string, unknown> {
  const parsed: unknown = JSON.parse(value);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Record details must be a JSON object.');
  }
  return parsed as Record<string, unknown>;
}
