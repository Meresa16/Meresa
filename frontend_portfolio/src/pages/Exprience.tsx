import PortfolioContentPage from '../components/PortfolioContentPage';
import type { PortfolioRecord } from '../lib/portfolio-api';
const fallback: PortfolioRecord[] = [
  {id:'fallback-exp-1',section:'experience',title:'Cyber Data Analytics and System Administration Officer I',data:{organization:'Wegagen Bank S.C.',location:'Addis Ababa, Ethiopia',period:'Current role',current:true,responsibilities:['Monitor EFM integrations from core banking, digital channels and card systems','Monitor API-based digital-channel feeds and batch data pipelines','Manage EFM user lifecycle, access and privileges','Support fraud analysis and investigate integration issues']},is_published:true,sort_order:1,created_at:'',updated_at:''},
  {id:'fallback-exp-2',section:'experience',title:'Data Warehouse and Analytics Officer',data:{organization:'Wegagen Bank S.C.',location:'Addis Ababa, Ethiopia',period:'Previous role',responsibilities:['Worked on data warehouse structures and ETL workflows','Prepared dashboards and reports using Oracle BI and SQL']},is_published:true,sort_order:2,created_at:'',updated_at:''},
  {id:'fallback-exp-3',section:'experience',title:'Application Software Developer',data:{organization:'Information Network Security Administration (INSA)',location:'Addis Ababa, Ethiopia',period:'December 2019 – December 2022',responsibilities:['Contributed across planning, analysis, design, implementation, documentation, deployment and maintenance']},is_published:true,sort_order:3,created_at:'',updated_at:''},
];
export default function Experience() {
  return <PortfolioContentPage title="Professional Experience" eyebrow="Career journey" description="Experience across enterprise fraud management, banking data analytics, data warehousing, and software development." sections={['experience']} fallback={fallback}/>;
}
