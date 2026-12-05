import { useEffect, useMemo, useState } from 'react';
import { Award, BriefcaseBusiness, CalendarDays, ExternalLink, FileText, GraduationCap, MapPin } from 'lucide-react';
import { portfolioApi, PortfolioRecord, PortfolioSection } from '../lib/portfolio-api';
import { isSafeExternalUrl } from '../lib/portfolio-utils';

type Props = { title: string; eyebrow: string; description: string; sections: PortfolioSection[]; fallback?: PortfolioRecord[] };
const labelMap: Record<string,string> = {
  organization:'Organization', institution:'Institution', issuer:'Issuer', location:'Location',
  startDate:'From', endDate:'To', issueDate:'Issued', expirationDate:'Expires', period:'Period',
  employmentType:'Employment type', degree:'Qualification', grade:'Grade', description:'Description',
  responsibilities:'Responsibilities', achievements:'Achievements', technologies:'Tools & technologies',
  subjects:'Relevant coursework', proficiency:'Proficiency', category:'Category', credentialType:'Type',
  credentialId:'Credential ID', verificationUrl:'Credential verification', githubUrl:'Source code',
  liveUrl:'Live project', publicationUrl:'Publication', publisher:'Publisher', authors:'Authors',
  mediaUrl:'Attachment', photoUrl:'Photo',
};
function formatValue(key: string, value: unknown) {
  if (Array.isArray(value)) return value.map(String).join(' · ');
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (value == null) return '';
  if (typeof value === 'object') return '';
  return String(value);
}
function isMediaKey(key: string) { return ['mediaUrl','photoUrl','imageUrl'].includes(key); }

export default function PortfolioContentPage({ title, eyebrow, description, sections, fallback = [] }: Props) {
  const [records,setRecords] = useState<PortfolioRecord[]>([]);
  const [loading,setLoading] = useState(portfolioApi.configured);
  const [failed,setFailed] = useState(false);
  const sectionKey = sections.join('|');
  useEffect(() => {
    let active = true;
    if (!portfolioApi.configured) { setRecords(fallback); setLoading(false); return; }
    setLoading(true); setFailed(false);
    Promise.all(sectionKey.split('|').map(section => portfolioApi.publicList(section as PortfolioSection)))
      .then(groups => { if(active) setRecords(groups.flat().sort((a,b)=>a.sort_order-b.sort_order)); })
      .catch(() => { if(active) { setFailed(true); setRecords([]); } })
      .finally(() => { if(active) setLoading(false); });
    return () => { active = false; };
  }, [sectionKey, fallback]);
  const grouped = useMemo(() => records.reduce<Record<string,PortfolioRecord[]>>((acc,record) => {
    (acc[record.section] ||= []).push(record); return acc;
  },{}),[records]);
  const sectionTitles: Record<string,string> = { experience:'Professional experience', education:'Academic degrees', certification:'Certifications & training', skill_category:'Skill categories', skill:'Additional skills', project:'Selected projects' };
  const iconFor = (section: string) => section === 'experience' ? BriefcaseBusiness : section === 'education' ? GraduationCap : Award;

  return <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-6 py-24 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
    <header className="mx-auto mb-14 max-w-4xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">{eyebrow}</p>
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">{title}</h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>
    </header>
    {loading && <p className="mx-auto max-w-5xl py-10 text-center text-gray-500">Loading published content…</p>}
    {failed && <p role="alert" className="mx-auto mb-6 max-w-5xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Portfolio content could not be loaded. Please try again later.</p>}
    {!loading && !failed && records.length === 0 && <p className="mx-auto max-w-5xl py-12 text-center text-gray-500">No content has been published in this section yet.</p>}
    <div className="mx-auto max-w-6xl space-y-12">
      {sections.map(section => {
        const items = grouped[section] || [];
        if (!items.length) return null;
        const Icon = iconFor(section);
        return <section key={section}>
          {sections.length > 1 && <div className="mb-5 flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300"><Icon size={22}/></span><h2 className="text-2xl font-bold text-gray-900 dark:text-white">{sectionTitles[section] || section}</h2></div>}
          <div className="grid gap-5 md:grid-cols-2">
            {items.map(record => {
              const media = String(record.data.mediaUrl || record.data.photoUrl || record.data.imageUrl || '');
              const mediaIsLocal = media.startsWith('/');
              const mediaIsPdf = /\.pdf(?:$|\?)/i.test(media);
              return <article key={record.id} className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white/90 p-6 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-gray-900/70">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{record.title}</h3>
                {record.data.organization || record.data.institution || record.data.issuer ? <p className="mt-1 font-medium text-indigo-700 dark:text-indigo-300">{String(record.data.organization || record.data.institution || record.data.issuer)}</p> : null}
                {(record.data.period || record.data.startDate || record.data.location) ? <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
                  {(record.data.period || record.data.startDate) && <span className="inline-flex items-center gap-1"><CalendarDays size={14}/>{String(record.data.period || [record.data.startDate,record.data.current ? 'Present' : record.data.endDate].filter(Boolean).join(' – '))}</span>}
                  {record.data.location && <span className="inline-flex items-center gap-1"><MapPin size={14}/>{String(record.data.location)}</span>}
                </p> : null}
                {media && (isSafeExternalUrl(media) || mediaIsLocal) && (mediaIsPdf
                  ? <a href={media} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 underline dark:text-indigo-300"><FileText size={16}/> View attachment</a>
                  : <a href={media} target="_blank" rel="noopener noreferrer"><img src={media} alt={record.title} loading="lazy" className="mt-4 max-h-64 w-full rounded-xl object-cover"/></a>)}
                <dl className="mt-4 space-y-3">
                  {Object.entries(record.data).filter(([key,value]) => !isMediaKey(key) && value !== null && value !== undefined && value !== '').map(([key,value]) => {
                    const label = labelMap[key] || key.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase());
                    const url = typeof value === 'string' && (key.toLowerCase().includes('url') || key === 'verificationUrl');
                    return <div key={key} className="text-sm">
                      <dt className="font-semibold text-gray-600 dark:text-gray-300">{label}</dt>
                      <dd className="mt-0.5 whitespace-pre-wrap leading-relaxed text-gray-600 dark:text-gray-400">
                        {url && isSafeExternalUrl(value as string) ? <a href={value as string} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-indigo-600 underline dark:text-indigo-300">Open link <ExternalLink size={12}/></a> : formatValue(key,value)}
                      </dd>
                    </div>;
                  })}
                </dl>
              </article>;
            })}
          </div>
        </section>;
      })}
    </div>
  </main>;
}
