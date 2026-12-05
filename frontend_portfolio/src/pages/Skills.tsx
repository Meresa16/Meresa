import PortfolioContentPage from '../components/PortfolioContentPage';
import type { PortfolioRecord } from '../lib/portfolio-api';
const fallback: PortfolioRecord[] = [
  {id:'fallback-skill-1',section:'skill_category',title:'Data Analytics & BI',data:{description:'Query, explore, and communicate data for decision-making.',skills:['SQL','Excel','Power BI','Oracle BI']},is_published:true,sort_order:1,created_at:'',updated_at:''},
  {id:'fallback-skill-2',section:'skill_category',title:'Data Engineering',data:{description:'Build and support data workflows, platforms, and storage.',skills:['ETL Pipelines','Data Warehousing','Apache Kafka','Oracle','MongoDB']},is_published:true,sort_order:2,created_at:'',updated_at:''},
  {id:'fallback-skill-3',section:'skill_category',title:'Programming & Delivery',data:{description:'Develop applications and support software delivery.',skills:['Python','Java','JavaScript','Docker','Git']},is_published:true,sort_order:3,created_at:'',updated_at:''},
];
export default function Skills() {
  return <PortfolioContentPage title="Technical Skills" eyebrow="Tools I work with" description="A practical toolkit spanning analytics, data platforms, fraud monitoring, and software delivery." sections={['skill_category','skill']} fallback={fallback}/>;
}
