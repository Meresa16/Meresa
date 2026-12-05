import PortfolioContentPage from '../components/PortfolioContentPage';
import type { PortfolioRecord } from '../lib/portfolio-api';

const fallback: PortfolioRecord[] = [
  { id: 'fallback-skill-1', section: 'skill_category', title: 'Enterprise Fraud Management & Banking Operations', data: { description: 'Operational support for fraud-monitoring platforms and connected banking systems.', skills: ['Enterprise Fraud Management', 'Transaction monitoring', 'Alert analysis', 'User lifecycle administration', 'Role-based access control', 'Digital banking channels'] }, is_published: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 'fallback-skill-2', section: 'skill_category', title: 'Data Analytics & Business Intelligence', data: { description: 'Query, validate, analyze and communicate data for operational and management reporting.', skills: ['SQL', 'Oracle SQL Developer', 'Oracle BI', 'Dashboard development', 'Data validation', 'Statistical analysis', 'Power BI'] }, is_published: true, sort_order: 2, created_at: '', updated_at: '' },
  { id: 'fallback-skill-3', section: 'skill_category', title: 'Data Engineering & Platforms', data: { description: 'Data integration, warehousing and pipeline concepts across enterprise platforms.', skills: ['Data warehousing', 'ETL', 'API integration', 'Batch processing', 'Near-real-time data feeds', 'Apache Kafka', 'Apache Spark', 'Oracle', 'MongoDB', 'MySQL'] }, is_published: true, sort_order: 3, created_at: '', updated_at: '' },
  { id: 'fallback-skill-4', section: 'skill_category', title: 'Software Development & Delivery', data: { description: 'Application development and delivery across the software development lifecycle.', skills: ['Python', 'Java', 'JavaScript', 'Node.js', 'Express.js', 'React', 'REST APIs', 'Git', 'Docker', 'Software development lifecycle'] }, is_published: true, sort_order: 4, created_at: '', updated_at: '' },
  { id: 'fallback-skill-5', section: 'skill_category', title: 'Cybersecurity & Access Administration', data: { description: 'Enterprise platform administration and controlled access to business systems.', skills: ['System administration', 'User lifecycle management', 'Access control', 'Privilege management', 'Operational monitoring'] }, is_published: true, sort_order: 5, created_at: '', updated_at: '' }
];

export default function Skills() {
  return <PortfolioContentPage title="Technical Skills" eyebrow="Technical capabilities" description="A focused overview of the platforms, methods and tools used across banking technology, analytics, data integration and software development." sections={['skill_category', 'skill']} fallback={fallback} />;
}
