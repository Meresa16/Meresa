import { useEffect, useMemo, useState } from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { portfolioApi, PortfolioRecord, PortfolioSection } from '../lib/portfolio-api';

const cvSections: PortfolioSection[] = ['profile', 'experience', 'education', 'certification', 'skill_category', 'skill'];

function value(record: PortfolioRecord | undefined, ...keys: string[]): string {
  for (const key of keys) {
    const item = record?.data[key];
    if (typeof item === 'string' && item.trim()) return item;
    if (typeof item === 'number') return String(item);
  }
  return '';
}

function items(record: PortfolioRecord, key: string): string[] {
  const item = record.data[key];
  return Array.isArray(item) ? item.map(String).filter(Boolean) : [];
}

function displayDate(date: string): string {
  if (!/^\\d{4}(-\\d{2}(-\\d{2})?)?$/.test(date)) return date;
  const [year, month] = date.split('-').map(Number);
  return month ? new Date(year, month - 1, 1).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : String(year);
}

function dateRange(record: PortfolioRecord): string {
  const period = value(record, 'period');
  if (period) return period;
  const start = displayDate(value(record, 'startDate'));
  const current = record.data.current === true || value(record, 'endDate') === 'Present';
  const end = current ? 'Present' : displayDate(value(record, 'endDate'));
  return [start, end].filter(Boolean).join(' – ');
}

function conciseResponsibilities(record: PortfolioRecord, index: number): string[] {
  const responsibilities = items(record, 'responsibilities');
  const limits = [3, 2, 2, 1, 1];
  return responsibilities.slice(0, limits[index] ?? 1);
}

export default function Resume() {
  const [records, setRecords] = useState<PortfolioRecord[]>([]);
  const [loading, setLoading] = useState(portfolioApi.configured);
  const [error, setError] = useState(portfolioApi.configured ? '' : 'The dynamic CV is not configured yet. The portfolio administrator must connect the database and publish CV records.');

  useEffect(() => {
    let active = true;
    if (!portfolioApi.configured) return;
    portfolioApi.publicListMany(cvSections)
      .then(data => { if (active) setRecords(data); })
      .catch(err => { if (active) setError(err instanceof Error ? err.message : 'Unable to load CV information.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const bySection = useMemo(() => {
    const grouped = new Map<PortfolioSection, PortfolioRecord[]>();
    records.forEach(record => {
      const current = grouped.get(record.section);
      if (current) current.push(record);
      else grouped.set(record.section, [record]);
    });
    return grouped;
  }, [records]);

  const profile = bySection.get('profile')?.[0];
  const experiences = bySection.get('experience') || [];
  const education = bySection.get('education') || [];
  const training = (bySection.get('certification') || []).slice(0, 8);
  const skillRecords = [...(bySection.get('skill_category') || []), ...(bySection.get('skill') || [])];
  const skills = [...new Set(skillRecords.flatMap(record => items(record, 'skills')))].slice(0, 22);

  function downloadPdf() {
    window.print();
  }

  return (
    <main className="min-h-screen bg-slate-100 px-3 py-10 dark:bg-gray-950 sm:px-6 sm:py-14">
      <style>{`
        .cv-page { box-sizing: border-box; width: 100%; max-width: 850px; min-height: 1050px; margin: 0 auto 24px; padding: 42px 48px; background: #fff; color: #172033; box-shadow: 0 12px 36px rgb(15 23 42 / .10); }
        .cv-page h2 { margin: 0 0 12px; padding-bottom: 6px; border-bottom: 1px solid #cbd5e1; color: #3730a3; font-size: 12px; font-weight: 800; letter-spacing: .11em; text-transform: uppercase; }
        .cv-role { break-inside: avoid; margin-bottom: 13px; }
        .cv-role:last-child { margin-bottom: 0; }
        .cv-bullet-list { margin: 4px 0 0; padding-left: 16px; list-style: disc; }
        .cv-bullet-list li { margin: 1px 0; }
        @page { size: A4; margin: 0; }
        @media print {
          html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
          body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
          #root > div > header, #root > div > footer, #root nav, .cv-controls { display: none !important; }
          main { min-height: 0 !important; padding: 0 !important; background: #fff !important; }
          .cv-page { width: 210mm; height: 297mm; min-height: 0; max-width: none; margin: 0; padding: 12mm 14mm; box-shadow: none; overflow: hidden; page-break-after: always; break-after: page; }
          .cv-page:last-of-type { page-break-after: auto; break-after: auto; }
          .cv-role, .cv-education-item, .cv-training-item { break-inside: avoid; }
          a { color: inherit !important; text-decoration: none !important; }
        }
      `}</style>

      <div className="cv-controls mx-auto mb-5 flex max-w-[850px] flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-gray-900">
        <div className="flex items-center gap-3">
          <FileText className="text-indigo-600" size={24} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">Professional profile</p>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Two-page professional CV</h1>
          </div>
        </div>
        <button onClick={downloadPdf} disabled={loading || !records.length} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50">
          <Download size={16} /> Download PDF
        </button>
      </div>

      {loading && <p className="cv-controls py-8 text-center text-gray-600 dark:text-gray-300">Loading published CV information…</p>}
      {error && <p role="alert" className="cv-controls mx-auto mb-5 max-w-[850px] rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{error}</p>}

      <article className="cv-page">
        <header className="mb-5 border-b-2 border-indigo-700 pb-4">
          <h1 className="text-[27px] font-extrabold leading-tight">{profile?.title || 'Meresa Gidey Welemariam'}</h1>
          <p className="mt-1 text-[13px] font-semibold text-indigo-800">{value(profile, 'headline', 'professionalHeadline') || 'Cyber Data Analytics | Data Science | Information Systems'}</p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[9.5px] text-slate-600">
            {['email', 'phone', 'location', 'website', 'linkedinUrl', 'githubUrl'].map(key => {
              const contact = value(profile, key);
              return contact ? <span key={key}>{contact}</span> : null;
            })}
          </div>
          <p className="mt-3 text-[10px] leading-[1.5]">{value(profile, 'summary', 'about')}</p>
        </header>

        <section>
          <h2>Professional Experience</h2>
          <div>
            {experiences.map((record, index) => (
              <div className="cv-role" key={record.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-[11px] font-bold leading-tight">{record.title}</h3>
                    <p className="mt-0.5 text-[9.5px] font-semibold text-slate-700">{value(record, 'organization')}</p>
                  </div>
                  <span className="shrink-0 text-right text-[9px] text-slate-600">{dateRange(record)}</span>
                </div>
                <ul className="cv-bullet-list text-[9.5px] leading-[1.38]">
                  {conciseResponsibilities(record, index).map((entry, i) => <li key={i}>{entry}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
        {!loading && !records.length && !error && <p className="py-12 text-center text-gray-500">No published CV records are available.</p>}
        <p className="mt-5 border-t border-slate-200 pt-2 text-[8px] text-slate-500">Meresa Gidey Welemariam · Professional CV</p>
      </article>

      <article className="cv-page">
        <section className="mb-5">
          <h2>Education</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {education.map(record => (
              <div className="cv-education-item rounded-lg border border-slate-200 p-3" key={record.id}>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[11px] font-bold">{record.title}</h3>
                  <span className="shrink-0 text-[9px] text-slate-600">{dateRange(record)}</span>
                </div>
                <p className="mt-1 text-[10px] font-semibold text-indigo-800">{value(record, 'institution')}</p>
                {value(record, 'location') && <p className="text-[9px] text-slate-600">{value(record, 'location')}</p>}
                {value(record, 'grade') && <p className="mt-1 text-[9px] font-semibold">CGPA: {value(record, 'grade')}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-5">
          <h2>Professional Training &amp; Courses</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-2">
            {training.map(record => (
              <div className="cv-training-item" key={record.id}>
                <p className="text-[10px] font-semibold leading-tight">{record.title}</p>
                <p className="mt-0.5 text-[9px] text-slate-600">{value(record, 'issuer')}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>Technical Skills</h2>
          <p className="text-[10px] leading-[1.65]">{skills.join(' · ')}</p>
        </section>
        <p className="mt-6 border-t border-slate-200 pt-2 text-[8px] text-slate-500">Meresa Gidey Welemariam · Professional CV</p>
      </article>

      <p className="cv-controls mx-auto mt-4 flex max-w-[850px] items-center justify-center gap-2 text-center text-xs text-gray-500 dark:text-gray-400">
        <Printer size={14} /> The PDF is formatted as two A4 pages. In the print dialog, select “Save as PDF” and disable browser headers and footers.
      </p>
    </main>
  );
}
