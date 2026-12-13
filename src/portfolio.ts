export const profile = {
  name: 'Gowri Rohith Chirra',
  role: 'Business Intelligence Engineer',
  bio: 'Transforming complex data into actionable business insights, scalable digital solutions and intelligent enterprise systems.',
  areas: [
    'Business Intelligence',
    'Data Engineering',
    'Business Analytics',
    'Enterprise Application Development',
    'Business Process Automation',
    'AI-Assisted Development',
  ] as const,
  email: 'gowrirohith2000@gmail.com',
  resumeUrl: '',
  LinkedIn: 'https://www.linkedin.com/in/gowri-rohith-chirra-39bb91250',
  GitHub: 'https://github.com/GowriRohithChirra',
}
export const sections = [
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['impact', 'Impact'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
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
    'As a Business Intelligence Engineer, I translate business needs into reliable reports, applications and workflows that help teams make decisions.',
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
      'I build Power Platform applications and data pipelines for manufacturing and quality operations.',
    highlights: [
      'Build data pipelines that bring manufacturing records into reports for production and quality teams.',
      'Use AI-assisted development to build Power Platform Code Apps for quality workflows.',
      'Automate recurring workflows and use manufacturing analytics to help teams review production and quality trends.',
    ],
    tools: ['Power Apps', 'Power Automate', 'SharePoint', 'Power BI'],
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
export const personal = ['React', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS']
export const degree = [
  'Master of Science in Information Systems',
  'University of Memphis · Fogelman College of Business & Economics',
  'August 2023 – May 2025',
  'GPA 3.64/4.0',
]
export const awards = [
  ['Employee of the Month', '2025'],
  ['Lean Manufacturing Award', 'Q4 2025'],
  ['Lean Manufacturing Award', 'Q1 2026'],
]
export const certificates = [
  ['Python Bootcamp', 'Udemy · 2022'],
  ['Python Full Stack Training', 'JSpiders · 2023'],
  ['Tableau Essential Training', '2024'],
  ['Foundations: Data, Data, Everywhere', 'Google/Coursera · 2025'],
]
