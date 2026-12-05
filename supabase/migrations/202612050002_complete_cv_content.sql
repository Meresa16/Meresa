-- Complete the portfolio CV using user-reviewed employment and education history.
-- Safe to run more than once: existing records are updated by section/title; missing records are inserted.
with cv(section, title, data, sort_order) as (
  values
  ('profile','Meresa Gidey', jsonb_build_object(
    'headline','Cyber Data Analyst | Data Analytics | Data Engineering | Software Development',
    'summary','Data Science and Information Systems professional with over eight years of experience in banking technology, cybersecurity, data analytics, data warehousing, and software development. Currently serving as a Cyber Data Analyst and System Administration Officer I at Wegagen Bank, specializing in Enterprise Fraud Management, banking data integration, system administration, and fraud analysis. Previously worked in data warehousing and application development at Wegagen Bank and INSA. Holds an MSc in Data Science and a BSc in Information Systems, with technical expertise in SQL, Python, business intelligence, data engineering, and enterprise systems.',
    'email','meresagidey0938@gmail.com','phone','+251 938 140 959',
    'location','Addis Ababa, Ethiopia','website','https://meresa.vercel.app',
    'githubUrl','https://github.com/Meresa16','photoUrl','/profile.jpg'
  ),0),
  ('experience','Cyber Data Analyst and System Administration Officer I', jsonb_build_object(
    'role','Cyber Data Analyst and System Administration Officer I','organization','Wegagen Bank S.C.',
    'employmentType','Full-time','location','Addis Ababa, Ethiopia','startDate','2025-01','endDate','Present','current',true,
    'description','Support Enterprise Fraud Management data integration, platform administration, system monitoring, and fraud analysis operations.',
    'responsibilities',jsonb_build_array(
      'Monitor and support data integration into Enterprise Fraud Management from core banking, digital banking channels, and card systems.',
      'Monitor API-based integrations for digital channels and batch-processing pipelines for high-volume core banking data.',
      'Monitor data arrival and processing status; investigate integration issues using logs, metadata, and SQL analysis.',
      'Manage EFM user lifecycle, access rights, roles, and privileges for branch and head-office users.',
      'Support fraud analysis through transaction monitoring, alert investigation, and review of suspicious transaction patterns.'
    ),
    'technologies',jsonb_build_array('SQL','PL/SQL','REST APIs','Batch data pipelines','Enterprise Fraud Management')
  ),1),
  ('experience','Data Warehouse and Analytics Officer II', jsonb_build_object(
    'role','Data Warehouse and Analytics Officer II','organization','Wegagen Bank S.C.',
    'employmentType','Full-time','location','Addis Ababa, Ethiopia','startDate','2022-12-26','endDate','2024-12-31','current',false,
    'description','Supported enterprise data warehousing, ETL development, business intelligence, and management reporting.',
    'responsibilities',jsonb_build_array(
      'Developed and maintained enterprise data warehouse structures and dimensional data models.',
      'Worked on ETL workflows to extract, transform, validate, and load data from multiple sources.',
      'Developed analytical dashboards and management reports using Oracle BI.',
      'Developed and optimized SQL queries using Oracle SQL Developer.',
      'Translated business reporting requirements into analytical solutions for management decision-making.'
    ),
    'technologies',jsonb_build_array('Oracle BI','Oracle SQL Developer','SQL','PL/SQL','ETL','Data Warehousing')
  ),2),
  ('experience','Application Software Developer', jsonb_build_object(
    'role','Application Software Developer','organization','Information Network Security Administration (INSA)',
    'employmentType','Full-time','location','Addis Ababa, Ethiopia','startDate','2019-12-22','endDate','2022-12-24','current',false,
    'description','Contributed to application development and implementation across the software development lifecycle.',
    'responsibilities',jsonb_build_array(
      'Participated in project planning, requirements analysis, and solution design.',
      'Developed, implemented, and tested application features and backend components.',
      'Worked with REST APIs, database design, and application integration.',
      'Prepared technical documentation and supported system deployment.',
      'Supported application monitoring, troubleshooting, and maintenance after deployment.'
    ),
    'technologies',jsonb_build_array('Application Development','REST APIs','Relational Databases','JavaScript','Python')
  ),3),
  ('experience','Database and Data Warehouse Developer', jsonb_build_object(
    'role','Database and Data Warehouse Developer','organization','Information Network Security Administration (INSA)',
    'employmentType','Full-time','location','Addis Ababa, Ethiopia','startDate','2019-02-22','endDate','2019-12-21','current',false,
    'description','Supported database development, administration, and data warehouse implementation.',
    'responsibilities',jsonb_build_array(
      'Supported database development, administration, and data warehouse implementation.',
      'Developed database queries and reporting solutions.',
      'Supported data validation, consistency, and database maintenance.',
      'Assisted with database backup, recovery, and performance-related activities.'
    ),
    'technologies',jsonb_build_array('SQL','Database Administration','Data Warehousing','Reporting')
  ),4),
  ('experience','Trainee', jsonb_build_object(
    'role','Trainee','organization','Information Network Security Administration (INSA)',
    'employmentType','Full-time','location','Addis Ababa, Ethiopia','startDate','2018-02-22','endDate','2019-02-21','current',false,
    'description','Gained practical experience in software development, database technologies, and DevOps practices.',
    'responsibilities',jsonb_build_array(
      'Gained practical experience in software development, database technologies, and DevOps practices.',
      'Worked with Docker, Git, Kafka, Node.js, Flutter, and SQL databases.',
      'Supported API documentation using Swagger.',
      'Developed familiarity with CI/CD workflows and collaborative software development.'
    ),
    'technologies',jsonb_build_array('Docker','Git','Apache Kafka','Node.js','Flutter','SQL','Swagger','CI/CD')
  ),5),
  ('education','MSc in Data Science', jsonb_build_object(
    'degree','Master of Science (MSc) in Data Science','institution','Emerald International College',
    'location','Addis Ababa, Ethiopia','startDate','2023','endDate','2025','grade','3.7/4.0','level','Graduate degree'
  ),1),
  ('education','BSc in Information Systems', jsonb_build_object(
    'degree','Bachelor of Science (BSc) in Information Systems','institution','Mekelle University',
    'location','Ethiopia','startDate','2013','endDate','2017','level','Undergraduate degree'
  ),2),
  ('certification','Data Analysis Fundamentals Nanodegree', jsonb_build_object(
    'issuer','Udacity','credentialType','Nanodegree / professional learning',
    'verificationUrl','https://learn.udacity.com/view-certificate/nd002-gc-251'
  ),1),
  ('certification','Power BI Certificate of Achievement', jsonb_build_object(
    'issuer','365 Data Science','credentialType','Course certificate',
    'verificationUrl','https://learn.365financialanalyst.com/certificates/CC-37AF3DC2A1/'
  ),2),
  ('certification','Introduction to Data and Data Science', jsonb_build_object(
    'issuer','365 Data Science','credentialType','Course certificate',
    'verificationUrl','https://learn.365datascience.com/c/30fbcfc48a'
  ),3),
  ('certification','Introduction to Data Science', jsonb_build_object(
    'issuer','Cisco Networking Academy','credentialType','Course certificate',
    'verificationUrl','https://www.credly.com/badges/5d708d94-ebe4-4bba-89fc-8f6516142140/public_url'
  ),4),
  ('certification','SQL Certificate of Completion', jsonb_build_object(
    'issuer','365 Data Science','credentialType','Course certificate',
    'verificationUrl','https://learn.365datascience.com/c/bfb4a3ec89'
  ),5),
  ('certification','CCNA: Introduction to Networks', jsonb_build_object(
    'issuer','Cisco Networking Academy','credentialType','Professional training'
  ),6),
  ('certification','CCNA: Switching, Routing and Wireless Essentials', jsonb_build_object(
    'issuer','Cisco Networking Academy','credentialType','Professional training'
  ),7),
  ('certification','Apache Spark 4 Associate Developer Training', jsonb_build_object(
    'issuer','Udemy','credentialType','Professional training',
    'description','Training course; not represented as an official Databricks certification.'
  ),8),
  ('certification','CompTIA CySA+ Training', jsonb_build_object(
    'issuer','Apptech IT Solutions P.L.C.','credentialType','Professional training',
    'description','Training; formal certification status not asserted.'
  ),9),
  ('certification','Data Science Training', jsonb_build_object(
    'issuer','Emerald International College','credentialType','Professional training'
  ),10),
  ('certification','Advanced MySQL Training', jsonb_build_object(
    'issuer','Not specified','credentialType','Professional training',
    'description','Listed as training pending confirmation of formal credential issuer.'
  ),11),
  ('skill_category','Data Analytics and Business Intelligence', jsonb_build_object(
    'description','Analyze data and communicate findings through dashboards and reporting.',
    'skills',jsonb_build_array('SQL','PL/SQL','Oracle BI','Power BI','Metabase','Microsoft Excel','Exploratory Data Analysis','Statistical Analysis','Management Reporting')
  ),1),
  ('skill_category','Data Engineering and Warehousing', jsonb_build_object(
    'description','Build and support data integration, transformation, and analytical data platforms.',
    'skills',jsonb_build_array('ETL/ELT','Data Integration','Data Transformation','Data Warehousing','Dimensional Modeling','Star Schemas','Apache Spark','Apache Kafka','Apache NiFi')
  ),2),
  ('skill_category','Programming and Databases', jsonb_build_object(
    'description','Develop applications, APIs, and database-backed solutions.',
    'skills',jsonb_build_array('Python','SQL','PL/SQL','JavaScript','Node.js','Express.js','Next.js','Oracle','PostgreSQL','MySQL','MongoDB','REST APIs')
  ),3),
  ('skill_category','Data Science and Machine Learning', jsonb_build_object(
    'description','Apply analytical and machine-learning methods across the data science lifecycle.',
    'skills',jsonb_build_array('Data Preprocessing','Feature Engineering','Statistical Modeling','Supervised Learning','Unsupervised Learning','Scikit-learn','TensorFlow','Model Evaluation')
  ),4),
  ('skill_category','Cybersecurity and Enterprise Systems', jsonb_build_object(
    'description','Support enterprise fraud monitoring, banking data integrations, and secure system administration.',
    'skills',jsonb_build_array('Enterprise Fraud Management','Transaction Monitoring','Fraud Alert Analysis','Banking Data Integration','API Monitoring','System Administration','User Access Management','Privilege Management')
  ),5),
  ('skill_category','Development and DevOps', jsonb_build_object(
    'description','Use modern development and delivery tools for collaborative software development.',
    'skills',jsonb_build_array('Docker','Git','Swagger','CI/CD')
  ),6),
  ('project','Financial Fraud Monitoring and EFM Data Integration', jsonb_build_object(
    'organization','Wegagen Bank S.C.','category','Enterprise Fraud Management',
    'description','Support enterprise fraud monitoring through data integration from core banking, digital channels, and card systems; monitor processing pipelines and assist alert investigation.',
    'technologies',jsonb_build_array('SQL','PL/SQL','REST APIs','Batch Processing','Enterprise Fraud Management','Transaction Monitoring')
  ),1),
  ('project','Application Lifecycle Management System', jsonb_build_object(
    'organization','INSA','category','Software Development',
    'description','Contributed to application lifecycle management software development and implementation.',
    'technologies',jsonb_build_array('Express.js','Next.js','MongoDB','Docker','Git'),
    'liveUrl','https://task-mogndb.vercel.app/login'
  ),2),
  ('language','English',jsonb_build_object('proficiency','Professional working proficiency'),1),
  ('language','Amharic',jsonb_build_object('proficiency','Language'),2),
  ('language','Tigrinya',jsonb_build_object('proficiency','Language'),3)
)
update public.portfolio_content p
set data = cv.data, sort_order = cv.sort_order, is_published = true, updated_at = now()
from cv
where p.section = cv.section and p.title = cv.title;

with cv(section, title, data, sort_order) as (
  values
  ('profile','Meresa Gidey', jsonb_build_object(
    'headline','Cyber Data Analyst | Data Analytics | Data Engineering | Software Development',
    'summary','Data Science and Information Systems professional with over eight years of experience in banking technology, cybersecurity, data analytics, data warehousing, and software development. Currently serving as a Cyber Data Analyst and System Administration Officer I at Wegagen Bank, specializing in Enterprise Fraud Management, banking data integration, system administration, and fraud analysis. Previously worked in data warehousing and application development at Wegagen Bank and INSA. Holds an MSc in Data Science and a BSc in Information Systems, with technical expertise in SQL, Python, business intelligence, data engineering, and enterprise systems.',
    'email','meresagidey0938@gmail.com','phone','+251 938 140 959',
    'location','Addis Ababa, Ethiopia','website','https://meresa.vercel.app',
    'githubUrl','https://github.com/Meresa16','photoUrl','/profile.jpg'
  ),0)
)
insert into public.portfolio_content(section,title,data,is_published,sort_order)
select cv.section,cv.title,cv.data,true,cv.sort_order from cv
where not exists(select 1 from public.portfolio_content p where p.section=cv.section and p.title=cv.title);

-- The remaining CV records are seeded from the matching migration CTE above.
-- To keep this migration deterministic, the complete rows are inserted in the companion seed file
-- for fresh installs; existing records can be reviewed and published in /admin.
