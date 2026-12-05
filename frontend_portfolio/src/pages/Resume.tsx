import { useEffect, useMemo, useState } from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioApi, PortfolioRecord, PortfolioSection } from '../lib/portfolio-api';

const cvSections: PortfolioSection[] = ['profile','experience','education','certification','skill_category','skill','project','language','award','publication'];

function value(record: PortfolioRecord | undefined, ...keys: string[]): string {
  for (const key of keys) {
    const item = record?.data[key];
    if (typeof item === 'string' && item.trim()) return item;
    if (typeof item === 'number') return String(item);
  }
  return '';
}

function list(record: PortfolioRecord, key: string): string[] {
  const item = record.data[key];
  return Array.isArray(item) ? item.map(String).filter(Boolean) : [];
}

export default function Resume() {
  const [records, setRecords] = useState<PortfolioRecord[]>([]);
  const [format, setFormat] = useState<'full' | 'concise'>('full');
  const [loading, setLoading] = useState(portfolioApi.configured);
  const [error, setError] = useState(portfolioApi.configured ? '' : 'The dynamic CV is not configured yet. The portfolio administrator must connect the database and publish CV records.');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    if (!portfolioApi.configured) return;
    portfolioApi.publicListMany(cvSections)
      .then(items => { if (active) setRecords(items); })
      .catch(err => { if (active) setError(err instanceof Error ? err.message : 'Unable to load CV information.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const bySection = useMemo(() => {
    const grouped = new Map<PortfolioSection, PortfolioRecord[]>();
    records.forEach(record => {
      const sectionRecords = grouped.get(record.section);
      if (sectionRecords) sectionRecords.push(record);
      else grouped.set(record.section, [record]);
    });
    return grouped;
  }, [records]);
  const profile = bySection.get('profile')?.[0];
  const experiences = bySection.get('experience') || [];
  const education = bySection.get('education') || [];
  const credentials = bySection.get('certification') || [];
  const skills = [...(bySection.get('skill_category') || []), ...(bySection.get('skill') || [])];
  const projects = bySection.get('project') || [];
  const other = [...(bySection.get('language') || []), ...(bySection.get('award') || []), ...(bySection.get('publication') || [])];

  const sections = [
    { title: 'Professional Experience', records: experiences },
    { title: 'Education', records: education },
    { title: 'Professional Training & Courses', records: credentials },
    { title: 'Technical Skills', records: skills },
    ...(format === 'full' ? [{ title: 'Selected Projects', records: projects }, { title: 'Additional Information', records: other }] : []),
  ].filter(section => section.records.length);

  function printCv() {
    window.print();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-100 to-indigo-50 px-4 py-16 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 sm:px-6">
      <style>{`@page { size: A4; margin: 14mm; } @media print { html, body { background: white !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; } .cv-controls { display:none !important; } .cv-sheet { box-shadow:none !important; border:0 !important; max-width:none !important; padding:0 !important; } .cv-section { break-inside:avoid; } a { color: inherit !important; text-decoration: none !important; } }`}</style>
      <div className="mx-auto max-w-5xl">
        <motion.header initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="cv-controls mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/85 p-5 shadow-lg dark:border-white/10 dark:bg-gray-900/75">
          <div className="flex items-center gap-3"><FileText className="text-indigo-600" size={26} /><div><p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">Professional profile</p><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dynamic CV</h1></div></div>
          <div className="flex flex-wrap items-center gap-3">
            <select value={format} onChange={e => setFormat(e.target.value as 'full' | 'concise')} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white"><option value="full">Full CV</option><option value="concise">Concise CV</option></select>
            <button onClick={printCv} disabled={loading || !records.length} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"><Download size={16} /> Download PDF</button>
          </div>
        </motion.header>
        {loading && <p className="py-10 text-center text-gray-600 dark:text-gray-300">Loading published CV information…</p>}
        {error && <p role="alert" className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{error}</p>}
        <article className="cv-sheet mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-8 text-gray-900 shadow-xl sm:p-12">
          <header className="border-b-2 border-indigo-600 pb-6">
            <h1 className="text-3xl font-bold">{profile?.title || 'Professional Profile'}</h1>
            <p className="mt-2 text-lg font-semibold text-indigo-700">{value(profile, 'headline', 'professionalHeadline')}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
              {['email','phone','location','website','linkedinUrl','githubUrl'].map(key => profile?.data[key] ? <span key={key}>{String(profile.data[key])}</span> : null)}
            </div>
            {value(profile, 'summary','about') && <p className="mt-4 text-sm leading-relaxed">{value(profile, 'summary','about')}</p>}
          </header>
          {sections.map(section => (
            <section key={section.title} className="cv-section mt-7">
              <h2 className="border-b border-gray-300 pb-2 text-base font-bold uppercase tracking-wider text-indigo-800">{section.title}</h2>
              <div className="space-y-4 pt-3">
                {section.records.map(record => (
                  <div key={record.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-bold">{record.title}</h3>
                      <span className="text-xs text-gray-600">{value(record,'period') || [value(record,'startDate'), value(record,'current') ? 'Present' : value(record,'endDate')].filter(Boolean).join(' – ')}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-700">{value(record,'organization','institution','issuer','category','position')}</p>
                    {value(record,'credentialType') && <p className="text-xs text-gray-600">{value(record,'credentialType')}</p>}
                    {value(record,'description','summary') && <p className="mt-1 text-sm leading-relaxed">{value(record,'description','summary')}</p>}
                    {value(record,'verificationUrl','githubUrl','liveUrl','publicationUrl') && <p className="mt-1 break-all text-xs text-gray-600">{value(record,'verificationUrl','githubUrl','liveUrl','publicationUrl')}</p>}
                    {['responsibilities','achievements','technologies','skills','subjects'].map(key => {
                      const items = list(record,key);
                      if (!items.length) return null;
                      return <div key={key} className="mt-1 text-sm">
                        <strong className="capitalize">{key}:</strong>
                        <ul className="ml-5 mt-1 list-disc space-y-0.5">
                          {items.map((item,index) => <li key={index}>{item}</li>)}
                        </ul>
                      </div>;
                    })}
                  </div>
                ))}
              </div>
            </section>
          ))}
          {!loading && !records.length && !error && <p className="py-12 text-center text-gray-500">No published CV records are available.</p>}
        </article>
        <p className="cv-controls mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-500 dark:text-gray-400"><Printer size={14} /> Download PDF opens your browser print dialog. Choose “Save as PDF”.</p>
      </div>
    </div>
  );
}
