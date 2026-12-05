import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { LogOut, Plus, Save, Trash2, RefreshCw, ShieldCheck } from 'lucide-react';
import { portfolioApi, PortfolioRecord, PortfolioSection } from '../lib/portfolio-api';
import { parseListInput } from '../lib/portfolio-utils';

type Field = { key: string; label: string; kind?: 'text' | 'textarea' | 'list' | 'url' | 'date'; hint?: string };
const sections: { id: PortfolioSection; label: string }[] = [
  { id: 'profile', label: 'Profile' }, { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' }, { id: 'certification', label: 'Certificates & training' },
  { id: 'skill_category', label: 'Skill categories' }, { id: 'skill', label: 'Skills' },
  { id: 'project', label: 'Projects' }, { id: 'language', label: 'Languages' },
  { id: 'award', label: 'Awards' }, { id: 'publication', label: 'Publications' },
];

const fields: Record<PortfolioSection, Field[]> = {
  profile: [
    { key: 'headline', label: 'Professional headline' }, { key: 'summary', label: 'Professional summary', kind: 'textarea' },
    { key: 'email', label: 'Email', hint: 'Public contact email' }, { key: 'phone', label: 'Phone' },
    { key: 'location', label: 'Location' }, { key: 'website', label: 'Website URL', kind: 'url' },
    { key: 'linkedinUrl', label: 'LinkedIn URL', kind: 'url' }, { key: 'githubUrl', label: 'GitHub URL', kind: 'url' },
  ],
  experience: [
    { key: 'role', label: 'Job title' }, { key: 'organization', label: 'Organization' },
    { key: 'location', label: 'Location' }, { key: 'employmentType', label: 'Employment type' },
    { key: 'startDate', label: 'Start date', kind: 'date' }, { key: 'endDate', label: 'End date', hint: 'Use Present for a current role' },
    { key: 'description', label: 'Role overview', kind: 'textarea' },
    { key: 'responsibilities', label: 'Responsibilities', kind: 'list', hint: 'One item per line' },
    { key: 'achievements', label: 'Achievements', kind: 'list', hint: 'One item per line' },
    { key: 'technologies', label: 'Tools and technologies', kind: 'list', hint: 'Comma-separated or one per line' },
  ],
  education: [
    { key: 'degree', label: 'Degree / qualification' }, { key: 'institution', label: 'Institution' },
    { key: 'location', label: 'Location' }, { key: 'startDate', label: 'Start date', kind: 'date' },
    { key: 'endDate', label: 'End date', kind: 'date' }, { key: 'grade', label: 'Grade / CGPA' },
    { key: 'subjects', label: 'Relevant coursework', kind: 'list' }, { key: 'description', label: 'Additional details', kind: 'textarea' },
  ],
  certification: [
    { key: 'credentialType', label: 'Credential type' }, { key: 'issuer', label: 'Issuing organization' },
    { key: 'issueDate', label: 'Issue date', kind: 'date' }, { key: 'expirationDate', label: 'Expiration date', kind: 'date' },
    { key: 'credentialId', label: 'Credential ID' }, { key: 'verificationUrl', label: 'Verification URL', kind: 'url' },
    { key: 'description', label: 'Description', kind: 'textarea' },
  ],
  skill_category: [
    { key: 'description', label: 'Category description', kind: 'textarea' },
    { key: 'skills', label: 'Skills in this category', kind: 'list', hint: 'One skill per line' },
  ],
  skill: [
    { key: 'category', label: 'Skill category' }, { key: 'proficiency', label: 'Proficiency' },
    { key: 'description', label: 'Description', kind: 'textarea' },
  ],
  project: [
    { key: 'organization', label: 'Organization / client' }, { key: 'role', label: 'Your role' },
    { key: 'startDate', label: 'Start date', kind: 'date' }, { key: 'endDate', label: 'End date' },
    { key: 'description', label: 'Project description', kind: 'textarea' },
    { key: 'responsibilities', label: 'Your contributions', kind: 'list' },
    { key: 'technologies', label: 'Technologies', kind: 'list' },
    { key: 'githubUrl', label: 'Repository URL', kind: 'url' }, { key: 'liveUrl', label: 'Live project URL', kind: 'url' },
    { key: 'mediaUrl', label: 'Image / document URL', kind: 'url' },
  ],
  language: [
    { key: 'proficiency', label: 'Proficiency' }, { key: 'description', label: 'Additional details', kind: 'textarea' },
  ],
  award: [
    { key: 'issuer', label: 'Issuing organization' }, { key: 'issueDate', label: 'Date received', kind: 'date' },
    { key: 'description', label: 'Description', kind: 'textarea' }, { key: 'verificationUrl', label: 'Reference URL', kind: 'url' },
  ],
  publication: [
    { key: 'authors', label: 'Authors' }, { key: 'publisher', label: 'Publisher / journal' },
    { key: 'issueDate', label: 'Publication date', kind: 'date' }, { key: 'description', label: 'Abstract / description', kind: 'textarea' },
    { key: 'publicationUrl', label: 'Publication URL', kind: 'url' },
  ],
};

const listKeys = new Set(['responsibilities', 'achievements', 'technologies', 'subjects', 'skills']);
function valueForInput(value: unknown): string {
  if (Array.isArray(value)) return value.join('\n');
  return value == null ? '' : String(value);
}

function normalizeData(section: PortfolioSection, values: Record<string, string>) {
  const result: Record<string, unknown> = {};
  for (const field of fields[section]) {
    const value = values[field.key]?.trim() ?? '';
    if (!value) continue;
    result[field.key] = listKeys.has(field.key)
      ? parseListInput(value)
      : value;
  }
  if (values.mediaUrl?.trim()) result.mediaUrl = values.mediaUrl.trim();
  if (values.photoUrl?.trim()) result.photoUrl = values.photoUrl.trim();
  return result;
}

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(portfolioApi.isAuthenticated());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [section, setSection] = useState<PortfolioSection>('experience');
  const [records, setRecords] = useState<PortfolioRecord[]>([]);
  const [editing, setEditing] = useState<PortfolioRecord | null>(null);
  const [title, setTitle] = useState('');
  const [values, setValues] = useState<Record<string, string>>({});
  const [published, setPublished] = useState(false);
  const [order, setOrder] = useState('0');
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const mediaPreviewUrl = values.photoUrl || values.mediaUrl || '';
  const visibleRecords = useMemo(() => records.filter(record =>
    record.title.toLowerCase().includes(search.toLowerCase())), [records, search]);

  const load = useCallback(async () => {
    setBusy(true); setError('');
    try { setRecords(await portfolioApi.adminList(section)); }
    catch (err) { setError(err instanceof Error ? err.message : 'Unable to load records.'); }
    finally { setBusy(false); }
  }, [section]);

  useEffect(() => { if (authenticated) void load(); }, [authenticated, load]);

  function startNew() {
    setEditing(null); setTitle(''); setValues({}); setPublished(false); setOrder(String(records.length));
  }

  function startEdit(record: PortfolioRecord) {
    setEditing(record); setTitle(record.title);
    setValues({ ...Object.fromEntries(fields[section].map(field => [field.key, valueForInput(record.data[field.key])])), mediaUrl: valueForInput(record.data.mediaUrl), photoUrl: valueForInput(record.data.photoUrl) });
    setPublished(record.is_published); setOrder(String(record.sort_order));
  }

  async function signIn(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError('');
    try { await portfolioApi.login(email, password); setAuthenticated(true); setPassword(''); }
    catch (err) { setError(err instanceof Error ? err.message : 'Sign-in failed.'); }
    finally { setBusy(false); }
  }

  async function save(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const [savedRecord] = await portfolioApi.save({
        ...(editing ? { id: editing.id } : {}), section, title: title.trim(),
        data: normalizeData(section, values), is_published: published, sort_order: Number(order) || 0,
      });
      if (savedRecord) {
        setRecords(current => {
          const withoutPrevious = current.filter(record => record.id !== savedRecord.id);
          return [...withoutPrevious, savedRecord].sort((a, b) =>
            a.sort_order - b.sort_order || b.created_at.localeCompare(a.created_at));
        });
      }
      startNew();
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to save record.'); }
    finally { setBusy(false); }
  }

  async function uploadFile(file?: File) {
    if (!file) return;
    setBusy(true); setError('');
    try {
      const mediaUrl = await portfolioApi.uploadMedia(file);
      setValues(current => ({ ...current, [section === 'profile' && file.type.startsWith('image/') ? 'photoUrl' : 'mediaUrl']: mediaUrl }));
    } catch (err) { setError(err instanceof Error ? err.message : 'Upload failed.'); }
    finally { setBusy(false); }
  }

  async function remove(record: PortfolioRecord) {
    if (!window.confirm(`Delete "${record.title}" permanently?`)) return;
    setBusy(true); setError('');
    try { await portfolioApi.remove(record.id); await load(); if (editing?.id === record.id) startNew(); }
    catch (err) { setError(err instanceof Error ? err.message : 'Unable to delete record.'); }
    finally { setBusy(false); }
  }

  if (!authenticated) return (
    <main className="min-h-screen bg-slate-950 px-4 py-20 text-slate-100">
      <form onSubmit={signIn} className="mx-auto max-w-md space-y-5 rounded-2xl border border-white/10 bg-slate-900 p-8 shadow-2xl">
        <div className="flex items-center gap-3"><ShieldCheck className="text-indigo-400" size={30} /><div><p className="text-sm text-indigo-300">Portfolio administration</p><h1 className="text-2xl font-bold">Sign in</h1></div></div>
        <label className="block text-sm">Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" /></label>
        <label className="block text-sm">Password<input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" /></label>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <button disabled={busy || !portfolioApi.configured} className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold disabled:opacity-50">{busy ? 'Signing in…' : 'Sign in'}</button>
        {!portfolioApi.configured && <p className="text-sm text-amber-300">Database setup required. Configure the Supabase environment variables before signing in.</p>}
      </form>
    </main>
  );

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">Portfolio CMS</p><h1 className="text-3xl font-bold">Admin dashboard</h1><p className="mt-1 text-sm text-slate-400">Manage portfolio content and publication status.</p></div>
          <button onClick={() => { portfolioApi.logout(); setAuthenticated(false); }} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm"><LogOut size={16} /> Sign out</button>
        </header>
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            {sections.map(item => <button key={item.id} onClick={() => { setSection(item.id); setEditing(null); setTitle(''); setValues({}); setSearch(''); }} className={`whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm ${section === item.id ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}>{item.label}</button>)}
          </nav>
          <section className="grid gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(360px,1.2fr)]">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-semibold">{sections.find(item => item.id === section)?.label}</h2><button onClick={() => void load()} className="rounded-lg border border-slate-700 p-2" aria-label="Refresh"><RefreshCw size={16} /></button></div>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search records…" className="mb-4 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm" />
              <div className="space-y-2">
                {visibleRecords.map(record => <article key={record.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 p-3"><button onClick={() => startEdit(record)} className="min-w-0 flex-1 text-left"><span className="block truncate font-medium">{record.title}</span><span className="text-xs text-slate-400">Order {record.sort_order} · {record.is_published ? 'Published' : 'Draft'}</span></button><button onClick={() => void remove(record)} className="rounded-lg p-2 text-rose-300 hover:bg-rose-950" aria-label={`Delete ${record.title}`}><Trash2 size={16} /></button></article>)}
                {!visibleRecords.length && <p className="py-8 text-center text-sm text-slate-400">{busy ? 'Loading…' : 'No records found.'}</p>}
              </div>
              <button onClick={startNew} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold"><Plus size={16} /> Add record</button>
            </div>
            <form onSubmit={save} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h2 className="text-xl font-semibold">{editing ? 'Edit record' : 'New record'}</h2>
              <label className="block text-sm">Title<input required value={title} onChange={e => setTitle(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                {fields[section].map(field => <label key={field.key} className={`block text-sm ${field.kind === 'textarea' || field.kind === 'list' ? 'sm:col-span-2' : ''}`}>{field.label}
                  {field.kind === 'textarea' || field.kind === 'list'
                    ? <textarea rows={field.kind === 'list' ? 3 : 5} value={values[field.key] || ''} onChange={e => setValues(current => ({ ...current, [field.key]: e.target.value }))} placeholder={field.hint || ''} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3" />
                    : <input type={field.kind === 'url' ? 'url' : 'text'} value={values[field.key] || ''} onChange={e => setValues(current => ({ ...current, [field.key]: e.target.value }))} placeholder={field.kind === 'date' ? 'YYYY-MM or YYYY-MM-DD' : field.hint || ''} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" />}
                  {field.hint && field.kind !== 'list' && <span className="mt-1 block text-xs text-slate-400">{field.hint}</span>}
                </label>)}
              </div>
              <label className="block text-sm">Upload certificate, profile image or project media<input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf,application/pdf,image/jpeg,image/png,image/webp" onChange={e => void uploadFile(e.target.files?.[0])} className="mt-2 block w-full text-sm text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-700 file:px-3 file:py-2 file:text-slate-100" /><span className="mt-1 block text-xs text-slate-400">JPG, PNG, WebP or PDF · maximum 10 MB.</span></label>
              {mediaPreviewUrl && <div className="space-y-2 rounded-lg border border-slate-700 p-3"><p className="break-all text-xs text-emerald-300">Uploaded media: {mediaPreviewUrl}</p>{/\\.pdf(?:$|\\?)/i.test(mediaPreviewUrl) ? <a href={mediaPreviewUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-300 underline">Preview PDF</a> : <img src={mediaPreviewUrl} alt="Uploaded portfolio media preview" className="max-h-48 rounded-lg object-contain" />}</div>}
              <label className="block text-sm">Display order<input type="number" value={order} onChange={e => setOrder(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" /></label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={published} onChange={e => setPublished(e.target.checked)} /> Publish this record</label>
              {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
              <button disabled={busy || !title.trim()} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 font-semibold disabled:opacity-50"><Save size={16} /> {busy ? 'Saving…' : 'Save record'}</button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
