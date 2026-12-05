import PortfolioContentPage from '../components/PortfolioContentPage';
import type { PortfolioRecord } from '../lib/portfolio-api';

const fallback: PortfolioRecord[] = [
  { id: 'fallback-project-1', section: 'project', title: 'Financial Fraud Monitoring and EFM Data Integration', data: { organization: 'Wegagen Bank S.C.', period: 'Current', category: 'Enterprise Fraud Management', description: 'Support enterprise fraud monitoring through data integration from core banking, digital channels, and card systems; monitor processing pipelines and assist alert investigation.', technologies: ['SQL', 'PL/SQL', 'REST APIs', 'Batch Processing', 'Enterprise Fraud Management', 'Transaction Monitoring'] }, is_published: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 'fallback-project-2', section: 'project', title: 'Application Lifecycle Management System', data: { organization: 'INSA', period: '2019 – 2022', category: 'Software Development', description: 'Contributed to application lifecycle management software development and implementation.', technologies: ['Express.js', 'Next.js', 'MongoDB', 'Docker', 'Git'], liveUrl: 'https://task-mogndb.vercel.app/login' }, is_published: true, sort_order: 2, created_at: '', updated_at: '' },
];

export default function Projects() {
  return <PortfolioContentPage title="Selected Projects" eyebrow="Selected work" description="A selection of work in banking analytics and software development, highlighting contributions and technologies." sections={['project']} fallback={fallback} />;
}
