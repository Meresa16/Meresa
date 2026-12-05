-- Portfolio-wide content rewrite.
-- Updates existing public content and inserts missing records without changing the CMS schema.

drop table if exists pg_temp.portfolio_rewrite_seed;
create temporary table portfolio_rewrite_seed (
  section text not null,
  title text not null,
  data jsonb not null,
  sort_order integer not null
);

insert into portfolio_rewrite_seed(section,title,data,sort_order) values
('profile','Meresa Gidey Welemariam','{"headline":"Cyber Data Analyst","summary":"Data Science and Information Systems professional with more than eight years of experience across banking technology, enterprise fraud management, data analytics, data warehousing, cybersecurity and software development. Currently serving as a Cyber Data Analyst and System Administration Officer I at Wegagen Bank, supporting integrations into the Enterprise Fraud Management platform from core banking, digital channels and card systems. Experienced in monitoring API and batch data feeds, investigating data-processing issues, managing platform user access, supporting fraud-alert analysis, developing BI reports and contributing to application delivery. Holds an MSc in Data Science (CGPA 3.7/4.0) and a BSc in Information Systems.","email":"meresagidey0938@gmail.com","phone":"+251 938 140 959","location":"Addis Ababa, Ethiopia","website":"https://meresa.vercel.app","linkedinUrl":"https://www.linkedin.com/in/meresa-gidey-3a8b6b145","githubUrl":"https://github.com/meresa16","photoUrl":"/profile.jpg"}'::jsonb,0),
('experience','Cyber Data Analyst and System Administration Officer I','{"role":"Cyber Data Analyst and System Administration Officer I","organization":"Wegagen Bank S.C.","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2025-01","endDate":"Present","current":true,"description":"Support Enterprise Fraud Management data integration, platform administration, system monitoring and fraud analysis operations.","responsibilities":["Monitor data integration into the Enterprise Fraud Management (EFM) platform from core banking, mobile banking, internet banking, USSD and card systems.","Monitor API-based integrations for digital channels and batch data feeds for high-volume core-banking transactions.","Track data arrival and processing, review logs and metadata, and investigate integration or pipeline issues using SQL and operational checks.","Manage the EFM user lifecycle, role assignments, access rights and privileges for branch and head-office users.","Support fraud monitoring and alert analysis by reviewing transaction and system information and coordinating investigation when clarification is required."],"technologies":["Enterprise Fraud Management","SQL","REST APIs","Batch data processing","Digital banking","User access administration"]}'::jsonb,1),
('experience','Data Warehouse and Analytics Officer II','{"role":"Data Warehouse and Analytics Officer II","organization":"Wegagen Bank S.C.","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2022-12-26","endDate":"2024-12-31","current":false,"description":"Worked on banking data warehousing, ETL processes, business intelligence and management reporting.","responsibilities":["Worked with data warehouse structures and ETL processes to prepare banking data for analysis and reporting.","Developed dashboards and reports using Oracle BI to support business and management information needs.","Used Oracle SQL Developer and SQL to query, validate and investigate data for reporting requirements."],"technologies":["Oracle BI","Oracle SQL Developer","SQL","ETL","Data warehousing"]}'::jsonb,2),
('experience','Application Software Developer','{"role":"Application Software Developer","organization":"Information Network Security Administration (INSA)","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2019-12-22","endDate":"2022-12-24","current":false,"description":"Contributed to application development and delivery across the software development lifecycle.","responsibilities":["Participated in project planning, requirements analysis and solution design.","Implemented and tested application features and supported backend, database and API integration.","Prepared technical documentation and supported deployment.","Supported application monitoring, troubleshooting and maintenance after deployment."],"technologies":["Application development","REST APIs","Databases","JavaScript","Python","Software development lifecycle"]}'::jsonb,3),
('experience','Database and Data Warehouse Developer','{"role":"Database and Data Warehouse Developer","organization":"Information Network Security Administration (INSA)","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2019-02-22","endDate":"2019-12-21","current":false,"description":"Worked on database and data warehouse development activities.","responsibilities":["Supported database development and data warehouse implementation tasks.","Worked with database structures and SQL queries to support data preparation and reporting.","Assisted with data validation and database maintenance activities."],"technologies":["SQL","Databases","Data warehousing"]}'::jsonb,4),
('experience','Trainee','{"role":"Trainee","organization":"Information Network Security Administration (INSA)","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2018-02-22","endDate":"2019-02-21","current":false,"description":"Completed an early-career technical training and practical experience period.","responsibilities":["Built foundational practical experience in information systems, software development and database technologies.","Supported assigned technical tasks while developing workplace, collaboration and problem-solving skills."],"technologies":["Information systems","Software development","Databases"]}'::jsonb,5),
('education','MSc in Data Science','{"degree":"Master of Science (MSc) in Data Science","institution":"Emerald International College","location":"Addis Ababa, Ethiopia","startDate":"2023","endDate":"2025","grade":"3.7/4.0","level":"Graduate degree"}'::jsonb,1),
('education','BSc in Information Systems','{"degree":"Bachelor of Science (BSc) in Information Systems","institution":"Mekelle University","location":"Ethiopia","startDate":"2013","endDate":"2017","level":"Undergraduate degree"}'::jsonb,2),
('certification','Data Analysis Fundamentals Nanodegree','{"issuer":"Udacity","credentialType":"Training","description":"Data analysis learning programme."}'::jsonb,1),
('certification','Power BI Certificate of Achievement','{"issuer":"365 Data Science","credentialType":"Training","verificationUrl":"https://learn.365financialanalyst.com/certificates/CC-37AF3DC2A1/"}'::jsonb,2),
('certification','Introduction to Data and Data Science','{"issuer":"365 Data Science","credentialType":"Training","verificationUrl":"https://learn.365datascience.com/c/30fbcfc48a"}'::jsonb,3),
('certification','SQL Certificate of Completion','{"issuer":"365 Data Science","credentialType":"Training","verificationUrl":"https://learn.365datascience.com/c/bfb4a3ec89"}'::jsonb,4),
('certification','Introduction to Data Science','{"issuer":"Cisco Networking Academy","credentialType":"Training","verificationUrl":"https://www.credly.com/badges/5d708d94-ebe4-4bba-89fc-8f6516142140/public_url"}'::jsonb,5),
('certification','CCNA: Introduction to Networks','{"issuer":"Cisco Networking Academy","credentialType":"Training"}'::jsonb,6),
('certification','CCNA: Switching, Routing and Wireless Essentials','{"issuer":"Cisco Networking Academy","credentialType":"Training"}'::jsonb,7),
('certification','Apache Spark 4 Associate Developer Training','{"issuer":"Udemy","credentialType":"Training","description":"Training course; not represented as an official vendor certification."}'::jsonb,8),
('certification','CompTIA CySA+ Training','{"issuer":"Apptech Learning Center","credentialType":"Training","description":"Training; formal certification status is not asserted."}'::jsonb,9),
('certification','Data Science Training','{"issuer":"Emerald International College","credentialType":"Training"}'::jsonb,10),
('certification','Advanced MySQL Training','{"credentialType":"Training"}'::jsonb,11),
('skill_category','Enterprise Fraud Management & Banking Operations','{"description":"Operational support for fraud-monitoring platforms and connected banking systems.","skills":["Enterprise Fraud Management","Transaction monitoring","Fraud alert analysis","Banking data integration","User lifecycle administration","Role-based access control","Digital banking channels"]}'::jsonb,1),
('skill_category','Data Analytics & Business Intelligence','{"description":"Query, validate, analyze and communicate data for operational and management reporting.","skills":["SQL","Oracle SQL Developer","Oracle BI","Dashboard development","Data validation","Statistical analysis","Power BI"]}'::jsonb,2),
('skill_category','Data Engineering & Platforms','{"description":"Data integration, warehousing and pipeline concepts across enterprise platforms.","skills":["Data warehousing","ETL","API integration","Batch processing","Near-real-time data feeds","Apache Kafka","Apache Spark","Oracle","MongoDB","MySQL"]}'::jsonb,3),
('skill_category','Software Development & Delivery','{"description":"Application development and delivery across the software development lifecycle.","skills":["Python","Java","JavaScript","Node.js","Express.js","React","REST APIs","Git","Docker","Software development lifecycle"]}'::jsonb,4),
('skill_category','Cybersecurity & Access Administration','{"description":"Enterprise platform administration and controlled access to business systems.","skills":["System administration","User lifecycle management","Access control","Privilege management","Operational monitoring"]}'::jsonb,5),
('skill_category','Development Tools & Delivery Practices','{"description":"Tools and practices used to support collaborative application development and delivery.","skills":["Git","Docker","Swagger","CI/CD","Technical documentation"]}'::jsonb,6),
('project','Enterprise Fraud Management Data Integration & Monitoring','{"organization":"Wegagen Bank S.C.","category":"Banking Technology & Fraud Analytics","description":"Professional work supporting the flow of banking data into the Enterprise Fraud Management platform. Scope includes monitoring integrations from core banking, digital channels and card systems; checking API and batch data feeds; investigating data-arrival and processing issues; and supporting user access administration and fraud-alert analysis.","technologies":["Enterprise Fraud Management","SQL","APIs","Batch processing","Digital banking"]}'::jsonb,1),
('project','Banking Data Warehouse & Business Intelligence Reporting','{"organization":"Wegagen Bank S.C.","category":"Data Analytics & BI","description":"Data warehousing and reporting work involving SQL-based data investigation, ETL processes, and the preparation of dashboards and reports using Oracle BI to support business information needs.","technologies":["Oracle BI","Oracle SQL Developer","SQL","ETL","Data warehousing"]}'::jsonb,2),
('project','Application Software Development','{"organization":"Information Network Security Administration (INSA)","category":"Software Development","description":"Contributed to application delivery through requirements analysis, solution design, implementation, testing, technical documentation, deployment support, monitoring and maintenance.","technologies":["Application development","Databases","APIs","Software development lifecycle"]}'::jsonb,3),
('language','English','{"proficiency":"Professional working proficiency"}'::jsonb,1),
('language','Amharic','{}'::jsonb,2),
('language','Tigrinya','{}'::jsonb,3);

-- Apply canonical titles to older starter-seed records before synchronizing the full content.
update public.portfolio_content set title='Data Warehouse and Analytics Officer II'
where section='experience' and title='Data Warehouse and Analytics Officer'
  and not exists (select 1 from public.portfolio_content where section='experience' and title='Data Warehouse and Analytics Officer II');

update public.portfolio_content set title='Enterprise Fraud Management Data Integration & Monitoring'
where section='project' and title='Financial Fraud Detection & Monitoring'
  and not exists (select 1 from public.portfolio_content where section='project' and title='Enterprise Fraud Management Data Integration & Monitoring');

update public.portfolio_content set title='Application Software Development'
where section='project' and title='Application Lifecycle Management System'
  and not exists (select 1 from public.portfolio_content where section='project' and title='Application Software Development');

update public.portfolio_content set title='Data Analysis Fundamentals Nanodegree'
where section='certification' and title='Data Analysis Fundamentals'
  and not exists (select 1 from public.portfolio_content where section='certification' and title='Data Analysis Fundamentals Nanodegree');

update public.portfolio_content set title='Introduction to Data and Data Science'
where section='certification' and title='Introduction to Data & Data Science'
  and not exists (select 1 from public.portfolio_content where section='certification' and title='Introduction to Data and Data Science');

update public.portfolio_content set title='Data Science Training'
where section='certification' and title='Short-term Training on Data Science'
  and not exists (select 1 from public.portfolio_content where section='certification' and title='Data Science Training');

update public.portfolio_content set title='CompTIA CySA+ Training'
where section='certification' and title='Cybersecurity Analyst Training'
  and not exists (select 1 from public.portfolio_content where section='certification' and title='CompTIA CySA+ Training');

-- Normalize all existing training entries as training, not formal professional certifications.
update public.portfolio_content
set data = coalesce(data, '{}'::jsonb) || jsonb_build_object('credentialType','Training'), updated_at=now()
where section='certification';

-- Replace the first-seed legacy skills with the refined categories, then upsert all content.
update public.portfolio_content p
set title=s.title, data=s.data, sort_order=s.sort_order, is_published=true, updated_at=now()
from portfolio_rewrite_seed s
where p.section=s.section
  and (
    p.title=s.title
    or (s.section='profile')
    or (s.section='experience' and p.title ilike '%' || split_part(s.title,' ',1) || '%' and p.title ilike '%' || split_part(s.title,' ',2) || '%')
    or (s.section='skill_category' and p.sort_order=s.sort_order)
  );

insert into public.portfolio_content(section,title,data,is_published,sort_order)
select s.section,s.title,s.data,true,s.sort_order
from portfolio_rewrite_seed s
where not exists (
  select 1 from public.portfolio_content p
  where p.section=s.section and p.title=s.title
);

-- Ensure profile and every rewritten item is public.
update public.portfolio_content
set is_published=true, updated_at=now()
where section in ('profile','experience','education','certification','skill_category','project','language');
