import { useEffect, useMemo, useState } from 'react';
import { Award, BriefcaseBusiness, CalendarDays, ExternalLink, FileText, GraduationCap, MapPin } from 'lucide-react';
import { portfolioApi, PortfolioRecord, PortfolioSection } from '../lib/portfolio-api';
import { isSafeExternalUrl } from '../lib/portfolio-utils';

type Props = { title: string; eyebrow: string; description: string; sections: PortfolioSection[]; fallback?: PortfolioRecord[] };

function textValue(value: unknown): string {
  if (value == null || typeof value === 'object') return '';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
}

function displayDate(value: string): string {
  if (!/^\\d{4}(-\\d{2}(-\\d{2})?)?$/.test(value)) return value;
  const [year, month] = value.split('-').map(Number);
  if (!month) return String(year);
  return new Date(year, month - 1, 1).toLocaleDateString('en', { month: 'short', year: 'numeric' });
}

function dateRange(record: PortfolioRecord): string {
  const period = textValue(record.data.period);
  if (period) return period;
  const start = displayDate(textValue(record.data.startDate));
  const end = record.data.current || textValue(record.data.endDate) === 'Present'
    ? 'Present'
    : displayDate(textValue(record.data.endDate));
  return [start, end].filter(Boolean).join(' – ');
}

function ExternalLinkText({ href, children }: { href: string; children: string }) {
  if (!isSafeExternalUrl(href)) return null;
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-800 hover:underline dark:text-indigo-300">{children}<ExternalLink size={13}/></a>;
}

function ExperienceCard({ record, index }: { record: PortfolioRecord; index: number }) {
  const responsibilities = Array.isArray(record.data.responsibilities) ? record.data.responsibilities.map(String) : [];
  const achievements = Array.isArray(record.data.achievements) ? record.data.achievements.map(String) : [];
  const technologies = Array.isArray(record.data.technologies) ? record.data.technologies.map(String) : [];
  const organization = textValue(record.data.organization);
  const location = textValue(record.data.location);
  const visibleResponsibilities = responsibilities.slice(0, 3);
  const additionalResponsibilities = responsibilities.slice(3);
  return (
    <article className="relative ml-3 border-l border-slate-200 pb-7 pl-7 last:border-transparent last:pb-0 dark:border-slate-700">
      <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-indigo-600 bg-white ring-4 ring-indigo-50 dark:border-indigo-400 dark:bg-gray-950 dark:ring-indigo-950"/>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-gray-900/80 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-300">{index === 0 ? 'Current position' : 'Previous position'}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-slate-900 dark:text-white">{record.title}</h3>
            {organization && <p className="mt-1 font-semibold text-slate-700 dark:text-slate-200">{organization}</p>}
          </div>
          {dateRange(record) && <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-200"><CalendarDays size={14}/>{dateRange(record)}</span>}
        </div>
        {location && <p className="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"><MapPin size={13}/>{location}</p>}
        {textValue(record.data.description) && <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{textValue(record.data.description)}</p>}
        {visibleResponsibilities.length > 0 && <div className="mt-4">
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Key contributions</h4>
          <ul className="space-y-1.5">{visibleResponsibilities.map((item, i) => <li key={i} className="flex gap-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"/><span>{item}</span></li>)}</ul>
          {additionalResponsibilities.length > 0 && <details className="mt-3 text-sm">
            <summary className="w-fit cursor-pointer font-semibold text-indigo-700 hover:underline dark:text-indigo-300">Show {additionalResponsibilities.length} more responsibilities</summary>
            <ul className="mt-2 space-y-1.5">{additionalResponsibilities.map((item, i) => <li key={i} className="flex gap-2.5 leading-6 text-slate-600 dark:text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"/><span>{item}</span></li>)}</ul>
          </details>}
        </div>}
        {achievements.length > 0 && <div className="mt-4"><h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Selected achievements</h4><ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">{achievements.map((item, i) => <li key={i}>{item}</li>)}</ul></div>}
        {technologies.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{technologies.map((item, i) => <span key={i} className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">{item}</span>)}</div>}
      </div>
    </article>
  );
}

function EducationCard({ record }: { record: PortfolioRecord }) {
  const level = textValue(record.data.level || record.data.degree);
  const isGraduate = /master|msc|graduate/i.test(level);
  return <article className="flex h-full gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-gray-900/80 sm:p-6">
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300"><GraduationCap size={22}/></span>
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">{record.title}</h3>
        {dateRange(record) && <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{dateRange(record)}</span>}
      </div>
      <p className="mt-1 font-semibold text-indigo-700 dark:text-indigo-300">{textValue(record.data.institution)}</p>
      {textValue(record.data.location) && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{textValue(record.data.location)}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {textValue(record.data.grade) && <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">CGPA: {textValue(record.data.grade)}</span>}
        {level && <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">{isGraduate ? 'Graduate degree' : 'Undergraduate degree'}</span>}
      </div>
    </div>
  </article>;
}

function TrainingCard({ record }: { record: PortfolioRecord }) {
  const issuer = textValue(record.data.issuer);
  const kind = textValue(record.data.credentialType);
  const verificationUrl = textValue(record.data.verificationUrl);
  return <article className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-gray-900/80">
    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300"><Award size={18}/></span>
    <div className="min-w-0 flex-1">
      <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">{record.title}</h3>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
        {issuer && <span>{issuer}</span>}
        {kind && <span className="rounded-full bg-slate-100 px-2 py-0.5 dark:bg-white/5">{kind}</span>}
      </div>
      {verificationUrl && <p className="mt-2 text-xs"><ExternalLinkText href={verificationUrl}>View credential</ExternalLinkText></p>}
    </div>
  </article>;
}

export default function PortfolioContentPage({ title, eyebrow, description, sections, fallback = [] }: Props) {
  const [records, setRecords] = useState<PortfolioRecord[]>(portfolioApi.configured ? [] : fallback);
  const [loading, setLoading] = useState(portfolioApi.configured);
  const [failed, setFailed] = useState(false);
  const sectionKey = sections.join('|');
  const requestedSections = useMemo(() => sections, [sectionKey]);
  useEffect(() => {
    let active = true;
    if (!portfolioApi.configured) return;
    setFailed(false);
    portfolioApi.publicListMany(requestedSections)
      .then(data => { if (active) setRecords(data.sort((a, b) => a.sort_order - b.sort_order)); })
      .catch(() => { if (active) { setFailed(true); setRecords([]); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [requestedSections]);
  const grouped = useMemo(() => records.reduce<Record<string, PortfolioRecord[]>>((acc, record) => {
    (acc[record.section] ||= []).push(record);
    return acc;
  }, {}), [records]);
  const sectionTitles: Record<string, string> = { experience: 'Professional experience', education: 'Academic qualifications', certification: 'Professional training & courses', skill_category: 'Skill categories', skill: 'Additional skills', project: 'Selected projects' };
  const iconFor = (section: string) => section === 'experience' ? BriefcaseBusiness : section === 'education' ? GraduationCap : Award;

  return <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4 py-16 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 sm:px-6 sm:py-20">
    <header className="mx-auto mb-10 max-w-4xl text-center">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">{eyebrow}</p>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">{title}</h1>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">{description}</p>
    </header>
    {loading && <p className="mx-auto max-w-5xl py-10 text-center text-gray-500">Loading published content…</p>}
    {failed && <p role="alert" className="mx-auto mb-6 max-w-5xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Portfolio content could not be loaded. Please try again later.</p>}
    {!loading && !failed && records.length === 0 && <p className="mx-auto max-w-5xl py-12 text-center text-gray-500">No content has been published in this section yet.</p>}
    <div className="mx-auto max-w-5xl space-y-12">
      {sections.map(section => {
        const sectionRecords = grouped[section] || [];
        if (!sectionRecords.length) return null;
        const Icon = iconFor(section);
        return <section key={section}>
          {sections.length > 1 && <div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300"><Icon size={20}/></span><div><h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">{sectionTitles[section] || section}</h2>{section === 'education' && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Formal academic qualifications</p>}</div></div>}
          {section === 'experience' && <div className="mx-auto max-w-4xl">{sectionRecords.map((record, index) => <ExperienceCard key={record.id} record={record} index={index}/>)}</div>}
          {section === 'education' && <div className="grid gap-4 md:grid-cols-2">{sectionRecords.map(record => <EducationCard key={record.id} record={record}/>)}</div>}
          {section === 'certification' && <div className="mx-auto grid max-w-4xl gap-3 md:grid-cols-2">{sectionRecords.map(record => <TrainingCard key={record.id} record={record}/>)}</div>}
          {!['experience', 'education', 'certification'].includes(section) && <div className="grid gap-5 md:grid-cols-2">
            {sectionRecords.map(record => {
              const media = textValue(record.data.mediaUrl || record.data.photoUrl || record.data.imageUrl);
              const mediaIsLocal = media.startsWith('/');
              const mediaIsPdf = /\\.pdf(?:$|\\?)/i.test(media);
              return <article key={record.id} className="overflow-hidden rounded-xl border border-gray-200/80 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-gray-900/70">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{record.title}</h3>
                {textValue(record.data.organization || record.data.institution || record.data.issuer) && <p className="mt-1 font-medium text-indigo-700 dark:text-indigo-300">{textValue(record.data.organization || record.data.institution || record.data.issuer)}</p>}
                {media && (isSafeExternalUrl(media) || mediaIsLocal) && (mediaIsPdf
                  ? <a href={media} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 underline dark:text-indigo-300"><FileText size={16}/> View attachment</a>
                  : <a href={media} target="_blank" rel="noopener noreferrer"><img src={media} alt={record.title} loading="lazy" decoding="async" className="mt-4 max-h-64 w-full rounded-xl object-cover"/></a>)}
                <div className="mt-4 space-y-3 text-sm">
                  {Object.entries(record.data).filter(([key, item]) => !['mediaUrl', 'photoUrl', 'imageUrl'].includes(key) && item !== null && item !== undefined && item !== '').map(([key, item]) => {
                    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
                    const url = typeof item === 'string' && key.toLowerCase().includes('url');
                    return <div key={key}><p className="font-semibold text-gray-600 dark:text-gray-300">{label}</p><p className="mt-0.5 whitespace-pre-wrap leading-relaxed text-gray-600 dark:text-gray-400">{url && isSafeExternalUrl(item) ? <ExternalLinkText href={item}>Open link</ExternalLinkText> : Array.isArray(item) ? item.join(' · ') : textValue(item)}</p></div>;
                  })}
                </div>
              </article>;
            })}
          </div>}
        </section>;
      })}
    </div>
  </main>;
}
