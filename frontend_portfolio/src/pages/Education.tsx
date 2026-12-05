import PortfolioContentPage from '../components/PortfolioContentPage';
import type { PortfolioRecord } from '../lib/portfolio-api';
const fallback: PortfolioRecord[] = [
  {id:'fallback-edu-1',section:'education',title:'MSc in Data Science',data:{institution:'Emerald International College',period:'2023 – 2025',level:'Graduate degree'},is_published:true,sort_order:1,created_at:'',updated_at:''},
  {id:'fallback-edu-2',section:'education',title:'BSc in Information Systems',data:{institution:'Mekelle University',period:'2013 – 2017',level:'Undergraduate degree'},is_published:true,sort_order:2,created_at:'',updated_at:''},
  {id:'fallback-cert-1',section:'certification',title:'Data Analysis Fundamentals',data:{issuer:'Udacity',verificationUrl:'https://learn.udacity.com/view-certificate/nd002-gc-251',credentialType:'Course'},is_published:true,sort_order:3,created_at:'',updated_at:''},
  {id:'fallback-cert-2',section:'certification',title:'Introduction to Data Science',data:{issuer:'Cisco Networking Academy',verificationUrl:'https://www.credly.com/badges/5d708d94-ebe4-4bba-89fc-8f6516142140/public_url'},is_published:true,sort_order:4,created_at:'',updated_at:''},
];
export default function Education() {
  return <PortfolioContentPage title="Education & Certifications" eyebrow="Learning & development" description="Academic foundations and professional learning across data science, analytics, and cybersecurity." sections={['education','certification']} fallback={fallback}/>;
}
