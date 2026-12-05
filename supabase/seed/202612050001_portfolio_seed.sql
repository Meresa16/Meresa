-- Idempotent starter content copied from the current public portfolio.
-- Review dates and descriptions in /admin before publishing changes.
insert into public.portfolio_content (section, title, data, is_published, sort_order)
select 'profile', 'Meresa Gidey', jsonb_build_object(
  'headline', 'Cyber Data Analytics and System Administration Officer I',
  'summary', 'Data Science and Information Systems professional with experience in banking technology, enterprise fraud management, data analytics, data warehousing, cybersecurity and software development.',
  'location', 'Addis Ababa, Ethiopia',
  'photoUrl', '/profile.jpg'
), true, 0
where not exists (select 1 from public.portfolio_content where section = 'profile');

insert into public.portfolio_content (section, title, data, is_published, sort_order)
select 'experience', seed.title, seed.data, true, seed.position
from (values
  ('Cyber Data Analytics and System Administration Officer I',
   '{"organization":"Wegagen Bank S.C.","position":"Cyber Data Analytics and System Administration Officer I","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2025-01","current":true,"description":"Supports enterprise fraud management data integration, platform administration and fraud analysis operations.","responsibilities":["Monitor data integration into Enterprise Fraud Management from core banking, digital channels and card systems","Monitor API-based digital-channel feeds and batch data pipelines for large core-banking datasets","Monitor data arrival and investigate integration or processing failures","Manage EFM user lifecycle, access and privileges for branch and head-office users","Support fraud analysis and operational investigation"],"technologies":["SQL","APIs","Batch data pipelines","Enterprise Fraud Management"]}'::jsonb, 1),
  ('Data Warehouse and Analytics Officer',
   '{"organization":"Wegagen Bank S.C.","position":"Data Warehouse and Analytics Officer","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2022-12","endDate":"2024-12","current":false,"description":"Worked on data warehousing, analytics, reporting and business intelligence.","responsibilities":["Developed and maintained data warehouse structures","Built ETL workflows to integrate and prepare data","Created dashboards and reports using Oracle BI and SQL","Translated reporting requirements into analytical outputs"],"technologies":["Oracle BI","Oracle SQL Developer","SQL","ETL"]}'::jsonb, 2),
  ('Application Software Developer',
   '{"organization":"Information Network Security Administration (INSA)","position":"Application Software Developer","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2019-12-22","endDate":"2022-12-24","current":false,"description":"Contributed to application development across the software development lifecycle.","responsibilities":["Participated in planning, requirements analysis and solution design","Implemented and tested application features","Prepared technical documentation and supported deployment","Supported monitoring and maintenance after deployment"],"technologies":["Python","JavaScript","MongoDB"]}'::jsonb, 3),
  ('Database and Data Warehouse Developer',
   '{"organization":"Information Network Security Administration (INSA)","position":"Database and Data Warehouse Developer","employmentType":"Full-time","location":"Addis Ababa, Ethiopia","startDate":"2019-02","endDate":"2019-11","current":false,"description":"Supported database and data warehouse development activities.","responsibilities":["Supported database operations and data warehouse implementation","Prepared data and reporting outputs","Supported data accuracy and consistency"],"technologies":["SQL","Databases","Data warehousing"]}'::jsonb, 4),
  ('IT Trainee',
   '{"organization":"Information Network Security Administration (INSA)","position":"IT Trainee","employmentType":"Trainee","location":"Addis Ababa, Ethiopia","startDate":"2018-02","endDate":"2019-01","current":false,"description":"Developed foundational experience in IT operations and software delivery."}'::jsonb, 5)
) as seed(title,data,position)
where not exists (select 1 from public.portfolio_content where section = 'experience');

insert into public.portfolio_content (section, title, data, is_published, sort_order)
select 'education', seed.title, seed.data, true, seed.position
from (values
  ('MSc in Data Science', '{"degree":"MSc in Data Science","institution":"Emerald International College","period":"2023 – 2025","level":"Graduate degree","grade":"3.7/4.0"}'::jsonb, 1),
  ('BSc in Information Systems', '{"degree":"BSc in Information Systems","institution":"Mekelle University","period":"2013 – 2017","level":"Undergraduate degree"}'::jsonb, 2)
) as seed(title,data,position)
where not exists (select 1 from public.portfolio_content where section = 'education');

insert into public.portfolio_content (section, title, data, is_published, sort_order)
select 'certification', seed.title, seed.data, true, seed.position
from (values
  ('CompTIA CySA+ (Cybersecurity Analyst)', '{"issuer":"Apptech Learning Center","credentialType":"training"}'::jsonb, 1),
  ('Data Analysis Fundamentals', '{"issuer":"Udacity","credentialType":"course","verificationUrl":"https://learn.udacity.com/view-certificate/nd002-gc-251"}'::jsonb, 2),
  ('Power BI Certificate of Achievement', '{"issuer":"365 Data Science","credentialType":"course","verificationUrl":"https://learn.365financialanalyst.com/certificates/CC-37AF3DC2A1/"}'::jsonb, 3),
  ('Introduction to Data & Data Science', '{"issuer":"365 Data Science","credentialType":"course","verificationUrl":"https://learn.365datascience.com/c/30fbcfc48a"}'::jsonb, 4),
  ('Introduction to Data Science', '{"issuer":"Cisco Networking Academy","credentialType":"course","verificationUrl":"https://www.credly.com/badges/5d708d94-ebe4-4bba-89fc-8f6516142140/public_url"}'::jsonb, 5),
  ('SQL Certificate of Completion', '{"issuer":"365 Data Science","credentialType":"course","verificationUrl":"https://learn.365datascience.com/c/bfb4a3ec89"}'::jsonb, 6),
  ('Short-term Training on Data Science', '{"issuer":"Emerald International College","credentialType":"training"}'::jsonb, 7)
) as seed(title,data,position)
where not exists (select 1 from public.portfolio_content where section = 'certification');

insert into public.portfolio_content (section, title, data, is_published, sort_order)
select 'skill_category', seed.title, seed.data, true, seed.position
from (values
  ('Data Analytics & BI', '{"description":"Query, explore, and communicate data for decision-making.","skills":["SQL","Excel","Power BI"]}'::jsonb, 1),
  ('Data Engineering', '{"description":"Build and support data workflows, platforms, and storage.","skills":["ETL Pipelines","Data Warehousing","Apache Spark","Apache Kafka","Apache NiFi","Oracle","MongoDB"]}'::jsonb, 2),
  ('Data Science & Machine Learning', '{"description":"Use statistical and machine-learning methods to explore patterns and predictions.","skills":["TensorFlow","Scikit-learn","Predictive Modeling"]}'::jsonb, 3),
  ('Programming & Delivery', '{"description":"Develop applications and support reliable software delivery.","skills":["Python","Java","JavaScript","Docker","Git"]}'::jsonb, 4)
) as seed(title,data,position)
where not exists (select 1 from public.portfolio_content where section = 'skill_category');

insert into public.portfolio_content (section, title, data, is_published, sort_order)
select 'project', seed.title, seed.data, true, seed.position
from (values
  ('Financial Fraud Detection & Monitoring', '{"organization":"Wegagen Bank S.C.","period":"2025 – Present","category":"Data Analytics","description":"Fraud-monitoring work combining rule-based logic and statistical analysis to support identification and assessment of potential financial fraud risks.","technologies":["SQL","Statistical Analysis"]}'::jsonb, 1),
  ('App Lifecycle Management System', '{"organization":"INSA","period":"2019 – 2022","category":"Software Development","description":"Contributed to application lifecycle management software development.","technologies":["Express.js","Next.js","MongoDB","Docker","Git"],"liveUrl":"https://task-mogndb.vercel.app/login"}'::jsonb, 2)
) as seed(title,data,position)
where not exists (select 1 from public.portfolio_content where section = 'project');
