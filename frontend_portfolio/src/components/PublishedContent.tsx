import { useEffect, useState } from 'react';
import { portfolioApi, PortfolioRecord, PortfolioSection } from '../lib/portfolio-api';

const labels: Record<string, string> = {
  startDate: 'Start date', endDate: 'End date', employmentType: 'Employment type',
  organization: 'Organization', institution: 'Institution', issuer: 'Issuer',
  location: 'Location', description: 'Description', responsibilities: 'Responsibilities',
  achievements: 'Achievements', technologies: 'Technologies', credentialType: 'Credential type',
  issueDate: 'Issue date', expirationDate: 'Expiration date', credentialId: 'Credential ID',
  verificationUrl: 'Verification', degree: 'Degree', grade: 'Grade', subjects: 'Subjects',
  proficiency: 'Proficiency', category: 'Category', githubUrl: 'GitHub', liveUrl: 'Live demo',
  headline: 'Headline', summary: 'Summary', interests: 'Interests',
};

function displayValue(value: unknown): string {
  if (Array.isArray(value)) return value.map(item => String(item)).join(' · ');
  if (value === null || value === undefined || value === '') return '';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

export default function PublishedContent({ section, heading }: { section: PortfolioSection | PortfolioSection[]; heading?: string }) {
  const [records, setRecords] = useState<PortfolioRecord[]>([]);
  const [failed, setFailed] = useState(false);
  const sectionKey = Array.isArray(section) ? section.join('|') : section;

  useEffect(() => {
    if (!portfolioApi.configured) return;
    let active = true;
    Promise.all(sectionKey.split('|').map(item => portfolioApi.publicList(item as PortfolioSection)))
      .then(groups => { if (active) setRecords(groups.flat().sort((a,b) => a.sort_order - b.sort_order)); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [sectionKey]);

  if (failed || !records.length) return null;

  return (
    <section className="mx-auto mt-12 w-full max-w-6xl px-6" aria-label={heading || 'Additional published portfolio content'}>
      {heading && <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">{heading}</h2>}
      <div className="grid gap-4 md:grid-cols-2">
        {records.map(record => (
          <article key={record.id} className="rounded-2xl border border-gray-200/80 bg-white/85 p-5 shadow-sm dark:border-white/10 dark:bg-gray-900/70">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{record.title}</h3>
            <dl className="mt-3 space-y-2">
              {Object.entries(record.data).filter(([, value]) => value !== null && value !== '' && value !== undefined)
                .map(([key, value]) => (
                  <div key={key} className="text-sm">
                    <dt className="font-semibold text-gray-600 dark:text-gray-300">{labels[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase())}</dt>
                    <dd className="mt-0.5 whitespace-pre-wrap leading-relaxed text-gray-600 dark:text-gray-400">
                      {key.toLowerCase().includes('url') && typeof value === 'string'
                        ? <a href={value} target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline dark:text-indigo-300">Open link</a>
                        : displayValue(value)}
                    </dd>
                  </div>
                ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
