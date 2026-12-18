export const profile = {
  name: 'Gowri Rohith Chirra',
  tagline: 'Business Intelligence, Data Engineering & Automation',
  specialties: [
    'Business Intelligence',
    'Data Engineering',
    'Business Analytics',
    'Enterprise Applications',
    'Intelligent Automation',
    'AI-Assisted Development',
  ],
  bio: 'I help business teams understand what drives costs, find bottlenecks, and decide where to improve. I also automate routine work so teams can act faster.',
  areas: [
    'Business Intelligence',
    'Data Engineering',
    'Business Analytics',
    'Enterprise Application Development',
    'Business Process Automation',
    'AI-Assisted Development',
  ] as const,
  email: 'gowrirohith2000@gmail.com',
  resumeUrl: '/resume.pdf',
  LinkedIn: 'https://www.linkedin.com/in/gowri-rohith-chirra-39bb91250',
  GitHub: 'https://github.com/GowriRohithChirra',
}
export const sections = [
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['projects', 'Projects'],
  ['impact', 'Impact'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
].map(([id, label]) => ({ id, label }))

export const results = [
  [3, '+', 'Years of professional experience'],
  [60, '%', 'Reduction in manual reporting effort'],
  [50, '%', 'Improvement in data accuracy'],
  [40, '%', 'Improvement in operational visibility'],
  [33, '%', 'Improvement in operational efficiency'],
  [27, '%', 'Reduction in quality defects'],
] as const

export const about = {
  summary:
    'I translate business needs into reliable reports, applications and workflows that help teams make decisions.',
  story:
    'In my current role as a Quality & Data Analyst at Hyve Solutions, I use Power BI and Power Platform to help teams track performance and investigate changes. I start with the decision a team needs to make, then identify the information they need to make it.',
  current:
    'Today, I connect data from different systems and build dashboards that help teams see what changed and where to act. I also develop enterprise applications that capture information at the source and automate repeated tasks, so teams spend less time preparing reports and more time improving operations.',
  approach:
    'I work with business users to define what success looks like, agree on how to measure it and identify where work slows down. I design reports and applications around those requirements, using shared data and consistent definitions so the solution can grow across teams without duplicating work.',
}
export const roles = [
  {
    company: 'Hyve Solutions',
    title: 'Quality & Data Analyst',
    dates: 'July 2025 – Present',
    summary:
      'I work with manufacturing, quality and engineering teams to investigate production delays, inventory discrepancies and defects. I also calculate how much time and money proposed changes could save.',
    highlights: [
      'Built Power BI scorecards that compare production output and turnaround times against targets. Automated recurring reports with Excel, SharePoint and Python, cutting manual reporting effort by 60%.',
      'Reconciled records across Excel, SharePoint and Dataverse and flagged unusual values for review, reducing reporting discrepancies by 52%.',
      'Built Power Apps Code Apps with React and TypeScript to replace spreadsheet workflows. Supervisors can check stock levels, and quality teams can track corrective actions across sites.',
      'Worked with operations and engineering teams to identify root causes and track improvements. Together, we improved operational efficiency by 33% and reduced quality defects by 27%.',
    ],
    tools: ['Power BI', 'SQL', 'Python', 'Power Apps', 'Power Automate', 'SharePoint'],
  },
  {
    company: 'University of Memphis',
    title: 'Data & Systems Support Analyst',
    dates: 'May 2024 – May 2025',
    summary:
      'I combined technical support with data analysis to help university users work with operational reports.',
    highlights: [
      'Used SQL to retrieve records and Python and R to analyze the data behind reporting requests.',
      'Built Power BI and Tableau views to make patterns easier to explore and explain.',
      'Automated recurring reporting tasks to reduce manual preparation and supported users with technical issues.',
    ],
    tools: ['SQL', 'Python', 'R', 'Power BI', 'Tableau'],
  },
  {
    company: 'InnovaPath, INC.',
    title: 'Data Analyst',
    dates: 'February 2022 – May 2023',
    summary:
      'I prepared operational data for analysis and reporting, from initial transformation to the final business report.',
    highlights: [
      'Used SQL and Python to turn source records into consistent datasets for analysis.',
      'Applied statistical analysis to identify trends and variation in operational performance.',
      'Presented findings in Excel reports and Power BI dashboards so teams could review performance over time.',
    ],
    tools: ['SQL', 'Python', 'Power BI', 'Excel'],
  },
]
export const groups = {
  'Programming Languages': ['Python', 'SQL', 'R'],
  'Frontend Development': [
    'React',
    'TypeScript',
    'JavaScript',
    'HTML',
    'CSS',
    'Tailwind CSS',
  ],
  'Analytics and Business Intelligence': [
    'Power BI',
    'Tableau',
    'Excel',
    'DAX',
    'Power Query',
  ],
  'Data Engineering': [
    'SQL Server',
    'Snowflake',
    'Azure SQL',
    'ETL/ELT',
    'Data Modeling',
  ],
  'Cloud Platforms': ['Microsoft Azure', 'AWS', 'Microsoft Fabric'],
  'Enterprise Applications': ['Power Apps', 'Code Apps', 'SharePoint'],
  'Workflow Automation': ['Power Automate', 'Workflow Automation'],
  'Development and AI Tools': [
    'VS Code',
    'Git',
    'GitHub',
    'Codex',
    'ChatGPT',
    'Claude',
  ],
}
export const professional = [
  'DAX',
  'Power Query',
  'Data Modeling',
  'React',
  'TypeScript',
  'Workflow Automation',
  'Python',
  'SQL',
  'R',
  'Power BI',
  'Tableau',
  'Excel',
  'Code Apps',
  'SharePoint',
  'Power Automate',
  'Power Apps',
]
export const personal = ['HTML', 'CSS', 'Tailwind CSS']
export const degree = [
  'Master of Science in Information Systems',
  'University of Memphis · Fogelman College of Business & Economics',
  'August 2023 – May 2025',
  'GPA 3.64/4.0',
]
