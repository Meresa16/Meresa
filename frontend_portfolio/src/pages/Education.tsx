import PortfolioContentPage from '../components/PortfolioContentPage';
import type { PortfolioRecord } from '../lib/portfolio-api';

const fallback: PortfolioRecord[] = [
  { id: 'fallback-edu-1', section: 'education', title: 'Master of Science in Data Science', data: { degree: 'Master of Science in Data Science', institution: 'Emerald International College', location: 'Addis Ababa, Ethiopia', period: '2023 – 2025', level: 'Graduate degree', grade: '3.7/4.0' }, is_published: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 'fallback-edu-2', section: 'education', title: 'Bachelor of Science in Information Systems', data: { degree: 'Bachelor of Science in Information Systems', institution: 'Mekelle University', location: 'Ethiopia', period: '2013 – 2017', level: 'Undergraduate degree' }, is_published: true, sort_order: 2, created_at: '', updated_at: '' },
  { id: 'fallback-cert-1', section: 'certification', title: 'Data Analysis Fundamentals Nanodegree', data: { issuer: 'Udacity', credentialType: 'Training' }, is_published: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 'fallback-cert-2', section: 'certification', title: 'Introduction to Data Science', data: { issuer: 'Cisco Networking Academy', credentialType: 'Training', verificationUrl: 'https://www.credly.com/badges/5d708d94-ebe4-4bba-89fc-8f6516142140/public_url' }, is_published: true, sort_order: 2, created_at: '', updated_at: '' },
  { id: 'fallback-cert-3', section: 'certification', title: 'CCNA: Introduction to Networks', data: { issuer: 'Cisco Networking Academy', credentialType: 'Training' }, is_published: true, sort_order: 3, created_at: '', updated_at: '' },
  { id: 'fallback-cert-4', section: 'certification', title: 'CCNA: Switching, Routing and Wireless Essentials', data: { issuer: 'Cisco Networking Academy', credentialType: 'Training' }, is_published: true, sort_order: 4, created_at: '', updated_at: '' },
  { id: 'fallback-cert-5', section: 'certification', title: 'Apache Spark 4 Associate Developer Training', data: { issuer: 'Udemy', credentialType: 'Training' }, is_published: true, sort_order: 5, created_at: '', updated_at: '' },
  { id: 'fallback-cert-6', section: 'certification', title: 'CompTIA CySA+ Training', data: { issuer: 'Apptech Learning Center', credentialType: 'Training' }, is_published: true, sort_order: 6, created_at: '', updated_at: '' },
  { id: 'fallback-cert-7', section: 'certification', title: 'Data Science Training', data: { issuer: 'Emerald International College', credentialType: 'Training' }, is_published: true, sort_order: 7, created_at: '', updated_at: '' },
  { id: 'fallback-cert-8', section: 'certification', title: 'Advanced MySQL Training', data: { issuer: 'Professional training', credentialType: 'Training' }, is_published: true, sort_order: 8, created_at: '', updated_at: '' }
];

export default function Education() {
  return <PortfolioContentPage title="Education & Professional Training" eyebrow="Academic background & continued learning" description="Formal academic qualifications are presented separately from technical courses and professional training." sections={['education', 'certification']} fallback={fallback} />;
}
