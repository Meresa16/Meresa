import PortfolioContentPage from '../components/PortfolioContentPage';
import type { PortfolioRecord } from '../lib/portfolio-api';

const fallback: PortfolioRecord[] = [
  { id: 'fallback-edu-1', section: 'education', title: 'MSc in Data Science', data: { institution: 'Emerald International College', location: 'Addis Ababa, Ethiopia', period: '2023 – 2025', level: 'Graduate degree', grade: '3.7/4.0' }, is_published: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 'fallback-edu-2', section: 'education', title: 'BSc in Information Systems', data: { institution: 'Mekelle University', location: 'Ethiopia', period: '2013 – 2017', level: 'Undergraduate degree' }, is_published: true, sort_order: 2, created_at: '', updated_at: '' },
  { id: 'fallback-cert-1', section: 'certification', title: 'Data Analysis Fundamentals Nanodegree', data: { issuer: 'Udacity', credentialType: 'Nanodegree / professional learning', verificationUrl: 'https://learn.udacity.com/view-certificate/nd002-gc-251' }, is_published: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 'fallback-cert-2', section: 'certification', title: 'Power BI Certificate of Achievement', data: { issuer: '365 Data Science', credentialType: 'Course certificate', verificationUrl: 'https://learn.365financialanalyst.com/certificates/CC-37AF3DC2A1/' }, is_published: true, sort_order: 2, created_at: '', updated_at: '' },
  { id: 'fallback-cert-3', section: 'certification', title: 'Introduction to Data and Data Science', data: { issuer: '365 Data Science', credentialType: 'Course certificate', verificationUrl: 'https://learn.365datascience.com/c/30fbcfc48a' }, is_published: true, sort_order: 3, created_at: '', updated_at: '' },
  { id: 'fallback-cert-4', section: 'certification', title: 'Introduction to Data Science', data: { issuer: 'Cisco Networking Academy', credentialType: 'Course certificate', verificationUrl: 'https://www.credly.com/badges/5d708d94-ebe4-4bba-89fc-8f6516142140/public_url' }, is_published: true, sort_order: 4, created_at: '', updated_at: '' },
  { id: 'fallback-cert-5', section: 'certification', title: 'SQL Certificate of Completion', data: { issuer: '365 Data Science', credentialType: 'Course certificate', verificationUrl: 'https://learn.365datascience.com/c/bfb4a3ec89' }, is_published: true, sort_order: 5, created_at: '', updated_at: '' },
  { id: 'fallback-cert-6', section: 'certification', title: 'CCNA: Introduction to Networks', data: { issuer: 'Cisco Networking Academy', credentialType: 'Professional training' }, is_published: true, sort_order: 6, created_at: '', updated_at: '' },
  { id: 'fallback-cert-7', section: 'certification', title: 'CCNA: Switching, Routing and Wireless Essentials', data: { issuer: 'Cisco Networking Academy', credentialType: 'Professional training' }, is_published: true, sort_order: 7, created_at: '', updated_at: '' },
  { id: 'fallback-cert-8', section: 'certification', title: 'Apache Spark 4 Associate Developer Training', data: { issuer: 'Udemy', credentialType: 'Professional training' }, is_published: true, sort_order: 8, created_at: '', updated_at: '' },
  { id: 'fallback-cert-9', section: 'certification', title: 'CompTIA CySA+ Training', data: { issuer: 'Apptech IT Solutions P.L.C.', credentialType: 'Professional training' }, is_published: true, sort_order: 9, created_at: '', updated_at: '' },
  { id: 'fallback-cert-10', section: 'certification', title: 'Data Science Training', data: { issuer: 'Emerald International College', credentialType: 'Professional training' }, is_published: true, sort_order: 10, created_at: '', updated_at: '' },
  { id: 'fallback-cert-11', section: 'certification', title: 'Advanced MySQL Training', data: { issuer: 'Not specified', credentialType: 'Professional training' }, is_published: true, sort_order: 11, created_at: '', updated_at: '' },
];

export default function Education() {
  return <PortfolioContentPage title="Education & Professional Training" eyebrow="Learning & development" description="Academic qualifications, professional courses, and technical training." sections={['education', 'certification']} fallback={fallback} />;
}
