// All portfolio content lives here, taken from Prashant's resume.
// Edit this file to update text, links or projects without touching the layout.

import nokbyteShot from './assets/projects/nokbyte.webp'
import jobnedShot from './assets/projects/jobned.webp'

export const profile = {
  name: 'Prashant Singh',
  firstName: 'Prashant',
  // Rotating hero line: "I'm a <accent> <rest>"
  roles: [
    ['CSE', 'Undergrad'],
    ['Full-Stack', 'Developer'],
    ['Product', 'Builder'],
    ['Hackathon', 'Winner'],
  ],
  tagline:
    'I build web products end to end, from the database to the UI. Two of them, Nokbyte and JobNed, are live on the web today.',
  email: 'singhprashant8593@gmail.com',
  phone: '+91 95559 90193',
  phoneHref: 'tel:+919555990193',
  location: 'Lucknow, India',
  github: 'https://github.com/PrashantSingh4u',
  linkedin: 'https://www.linkedin.com/in/prashant-singh-4u/',
  resume: '/Prashant_Singh_Resume.pdf',
}

export const siteUrl = 'https://prashant4u.in'

// Site pages: used by the navbar, footer, browser-tab titles, and the
// prerender script (scripts/prerender.mjs) for search titles, descriptions and the sitemap.
export const pages = [
  {
    path: '/',
    label: 'Home',
    title: 'Prashant Singh | Full-Stack Web Developer, Lucknow',
    description:
      'Portfolio of Prashant Singh, full-stack web developer at Alightway Solutions and B.Tech CSE student at BBDU, Lucknow. Builder of Nokbyte and JobNed.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Prashant Singh | Web Developer & CSE Student',
    description:
      'About Prashant Singh: web developer at Alightway Solutions, B.Tech CSE at Babu Banarasi Das University (CGPA 7.8) and winner of the Kalpathon hackathon.',
  },
  {
    path: '/skills',
    label: 'Skills',
    title: 'Skills | Prashant Singh: React, Node.js, Astro, Cloudflare',
    description:
      'Skills of Prashant Singh: Python, JavaScript, TypeScript, React, Node.js, Astro, Cloudflare Workers, PostgreSQL and more, with the projects each was used in.',
  },
  {
    path: '/projects',
    label: 'Projects',
    title: 'Projects | Prashant Singh: Nokbyte, JobNed, Yojna Mitra',
    description:
      'Projects by Prashant Singh: Nokbyte, a QR and NFC Google review SaaS; JobNed, an AI recruitment platform; Yojna Mitra; and an AI blog summarizer extension.',
  },
  {
    path: '/experience',
    label: 'Experience',
    title: 'Experience | Prashant Singh, Web Developer at Alightway',
    description:
      'Work experience, education and awards of Prashant Singh: web developer at Alightway Solutions, B.Tech CSE at BBDU, Kalpathon winner and IIT Patna finalist.',
  },
  {
    path: '/linkedin',
    label: 'LinkedIn',
    title: 'LinkedIn | Prashant Singh',
    description:
      'Connect with Prashant Singh on LinkedIn: web developer at Alightway Solutions Pvt. Ltd., based in Lucknow, Uttar Pradesh, India.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact Prashant Singh | Hire a Full-Stack Developer',
    description:
      'Contact Prashant Singh for web development projects, freelance work or collaboration. Send a message, email singhprashant8593@gmail.com or call.',
  },
]

// Shown in the LinkedIn profile frame (mirrors the public LinkedIn profile).
export const linkedinProfile = {
  handle: 'linkedin.com/in/prashant-singh-4u',
  name: 'Prashant Singh',
  pronouns: 'He/Him',
  headline: 'Web Developer at Alightway Solutions Pvt. Ltd.',
  location: 'Lucknow, Uttar Pradesh, India',
  connections: '500+ connections',
  company: 'Alightway Solutions Pvt. Ltd.',
}

export const aboutPoints = [
  'Building JobNed and client platforms at Alightway',
  'Shipped Nokbyte and JobNed to production',
  'Won the Kalpathon hackathon (BBDU × IEEE)',
  'B.Tech CSE at BBDU, graduating in 2027',
]

export const stats = [
  { value: '7.8', label: 'CGPA', icon: 'cap' },
  { value: '5+', label: 'Projects', icon: 'folder' },
  { value: '4', label: 'Awards & Honors', icon: 'trophy' },
  { value: '2', label: 'Live Products', icon: 'globe' },
]

export const skills = [
  {
    title: 'Languages',
    icon: 'code',
    items: ['Python', 'JavaScript', 'Java', 'C++', 'SQL', 'PHP'],
  },
  {
    title: 'Frameworks',
    icon: 'atom',
    items: ['React.js', 'Node.js', 'Express.js', 'Django', 'Astro'],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Cloudflare D1'],
  },
  {
    title: 'Tools & Platforms',
    icon: 'github',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'Cloudflare Workers'],
  },
  {
    title: 'Core Concepts',
    icon: 'layers',
    items: ['DSA', 'OOP', 'DBMS', 'OS', 'Computer Networks'],
  },
  {
    title: 'Analytics',
    icon: 'chart',
    items: ['Power BI', 'Excel', 'KPI Tracking', 'Dashboarding', 'Data Analysis'],
  },
]

export const projects = [
  {
    id: 'nokbyte',
    title: 'Nokbyte',
    subtitle: 'QR & NFC Google Review Booster',
    url: 'https://nokbyte.com',
    urlLabel: 'nokbyte.com',
    image: nokbyteShot,
    live: true,
    summary:
      'A SaaS for local businesses: customers scan a QR stand or tap an NFC card, rate their visit, and happy customers are sent to Google Reviews while unhappy ones reach the owner privately.',
    highlights: [
      'Smart rating flow: 4–5 star visits go to the Google review page, lower ratings become private feedback with instant owner alerts.',
      'Analytics dashboard tracking scans, ratings and review conversions.',
      'AI-generated replies to public reviews and tools to win back unhappy customers.',
      'Custom branding (logo, colors, domain) plus print-ready table tents, stickers and NFC cards.',
      'Built for salons, clinics, restaurants, gyms, hotels and retail, with plans starting at ₹99.',
    ],
    tags: ['Astro', 'SaaS', 'QR & NFC', 'Analytics', 'AI Replies'],
  },
  {
    id: 'jobned',
    title: 'JobNed',
    subtitle: 'AI Recruitment Platform & ATS',
    url: 'https://jobned.com',
    urlLabel: 'jobned.com',
    image: jobnedShot,
    live: true,
    summary:
      'A full-stack, server-rendered recruitment platform and applicant tracking system with AI job matching, built on an edge-first serverless stack.',
    highlights: [
      'Multi-tier role-based access control for Employers, Candidates and Admins.',
      'Live Razorpay payments with server-side orders, webhooks and HMAC-SHA256 signature verification.',
      'Automated bulk interview scheduler with staggered slot allocation and real-time candidate notifications.',
      'Edge-first architecture: Cloudflare Workers, D1 relational database and object storage for resumes.',
      'Candidate screening, application lifecycle tracking and subscription quota enforcement.',
    ],
    tags: ['Astro.js', 'TypeScript', 'Cloudflare Workers', 'D1 / SQLite', 'Drizzle ORM', 'Razorpay'],
  },
  {
    id: 'yojna-mitra',
    title: 'Yojna Mitra',
    subtitle: 'AI Government Scheme Eligibility Platform',
    url: null,
    image: null,
    art: 'yojna',
    live: false,
    summary:
      'A full-stack platform that helps citizens discover government schemes they are eligible for, with an AI chatbot and multilingual support.',
    highlights: [
      'Personalised eligibility checks that match users to relevant government schemes.',
      'Gemini-powered chatbot for real-time query resolution and user assistance.',
      'Analytics dashboards tracking user interactions, eligibility checks and chatbot engagement.',
      'RESTful APIs with optimised database queries for faster, scalable responses.',
      'Multilingual support through the Google Translate API for wider accessibility.',
    ],
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'Gemini API', 'Google Translate API', 'NLP'],
  },
  {
    id: 'blog-summarizer',
    title: 'AI Blog Summarizer',
    subtitle: 'Chrome Extension',
    url: 'https://github.com/PrashantSingh4u/Blog-Summarizer',
    urlLabel: 'View on GitHub',
    image: null,
    art: 'summarizer',
    live: false,
    summary:
      'A Chrome extension that turns long-form blog posts into concise summaries with one click, using NLP.',
    highlights: [
      'Content extraction and text preprocessing for any article page.',
      'API integration for automated NLP summarization.',
      'Efficient messaging between background and content scripts with Chrome Extension APIs.',
      'One-click copy of key points to save reading time.',
    ],
    tags: ['JavaScript', 'Chrome Extension APIs', 'NLP'],
  },
]

export const journey = [
  {
    title: 'Web Developer · Alightway Solutions',
    period: 'June 2026 – Present',
    icon: 'briefcase',
    points: [
      'Develop and maintain JobNed: candidate/employer workflows, bulk interview scheduling and Razorpay payments.',
      'Built enterprise CRM modules and scalable backend APIs for InspiGlow, InspiJet and regional real-estate sites.',
      'Optimised apps end to end for sub-second load times, SEO and reliable database operations.',
    ],
  },
  {
    title: 'B.Tech (CSE) · Babu Banarasi Das University',
    period: '2023 – 2027 · CGPA 7.8',
    icon: 'cap',
    points: ['Operating Systems, Data Structures, AI, Software Engineering, Networking, Databases, Web Technologies.'],
  },
  {
    title: 'Hackathons',
    period: 'Alongside college',
    icon: 'trophy',
    points: ['Won Kalpathon (BBDU × IEEE), placed Top 5 at the Ivedx Code Hackathon, and reached the IIT Patna Hackathon finals.'],
  },
  {
    title: 'Intermediate · HAL School Korwa, Amethi',
    period: '2022 – 2023 · 72%',
    icon: 'school',
    points: ['Mathematics, Physics, Chemistry.'],
  },
]

export const awards = [
  {
    title: 'Winner: Kalpathon Hackathon',
    org: 'BBDU in collaboration with IEEE',
    text: 'Won the university-level Kalpathon hackathon organised by BBDU together with IEEE.',
  },
  {
    title: 'Top 5: Ivedx Code Hackathon',
    org: 'Ivedx',
    text: 'Placed in the top 5 by building an Event Management SaaS web app under hackathon time pressure.',
  },
  {
    title: 'Finalist: IIT Patna Hackathon',
    org: 'Zonal Round',
    text: 'Reached the finals of the IIT Patna Hackathon zonal round.',
  },
  {
    title: 'Science Exhibition Winner',
    org: 'School',
    text: 'Won the school science exhibition, where the habit of building things started.',
  },
]

// ---------- Detailed content for the individual pages ----------

export const education = [
  {
    school: 'Babu Banarasi Das University',
    place: 'Lucknow, India',
    degree: 'B.Tech, Computer Science Engineering',
    period: 'Aug 2023 – Jul 2027',
    score: 'CGPA 7.8',
    courses: [
      'Operating Systems',
      'Data Structures',
      'Artificial Intelligence',
      'Software Engineering',
      'Networking',
      'Databases',
      'Web Technologies',
    ],
  },
  {
    school: 'HAL School Korwa',
    place: 'Amethi, Uttar Pradesh',
    degree: 'Intermediate (Class XII)',
    period: 'Apr 2022 – Feb 2023',
    score: '72%',
    courses: ['Mathematics', 'Physics', 'Chemistry'],
  },
]

export const work = {
  company: 'Alightway Solutions Pvt. Ltd.',
  role: 'Web Developer',
  period: 'June 2026 – Present',
  points: [
    'Develop and maintain JobNed, a recruitment platform: candidate and employer workflows, bulk interview scheduling and Razorpay payment integration.',
    'Built enterprise CRM modules and scalable backend APIs for production platforms including InspiGlow, InspiJet and regional real-estate websites.',
    'Optimised web applications across frontend and backend for sub-second load times, SEO and reliable database operations.',
  ],
  products: ['JobNed', 'InspiGlow', 'InspiJet', 'Real-estate websites', 'CRM modules'],
  tech: ['Astro', 'Cloudflare Workers / D1', 'Node.js', 'PHP', 'JavaScript', 'Firebase', 'Tailwind CSS', 'REST APIs'],
}

// Full skills summary from the resume, plus tools used in shipped projects.
export const skillGroups = [
  { title: 'Languages', icon: 'code', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL', 'PHP'] },
  { title: 'Frameworks', icon: 'atom', items: ['React.js', 'Node.js', 'Express.js', 'Django', 'Astro', 'Tailwind CSS'] },
  { title: 'Databases', icon: 'database', items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Cloudflare D1', 'Drizzle ORM', 'Firebase'] },
  { title: 'Cloud & APIs', icon: 'cloud', items: ['Cloudflare Workers', 'REST APIs', 'Razorpay API', 'Gemini API', 'Google Translate API', 'Chrome Extension APIs'] },
  { title: 'Tools', icon: 'github', items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code'] },
  { title: 'Core CS', icon: 'layers', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
  {
    title: 'Analytics',
    icon: 'chart',
    items: [
      'Excel',
      'Power BI',
      'Google Sheets',
      'KPI Tracking',
      'Reporting',
      'Dashboarding',
      'Data Analysis',
      'Campaign Analytics',
      'Campaign Optimization',
      'CTR / CPC / CPM',
      'Quality Assurance',
    ],
  },
]

// Where each part of the stack has actually been used.
export const skillUsage = [
  { name: 'JobNed', where: 'Recruitment platform & ATS', tech: ['Astro.js', 'TypeScript', 'Cloudflare Workers', 'D1 / SQLite', 'Drizzle ORM', 'Razorpay API', 'Tailwind CSS'] },
  { name: 'Nokbyte', where: 'QR & NFC review SaaS', tech: ['Astro', 'Analytics dashboard', 'AI review replies'] },
  { name: 'Yojna Mitra', where: 'Government scheme eligibility', tech: ['React.js', 'Node.js', 'PostgreSQL', 'Gemini API', 'Google Translate API', 'NLP'] },
  { name: 'AI Blog Summarizer', where: 'Chrome extension', tech: ['JavaScript', 'Chrome Extension APIs', 'NLP'] },
  { name: 'Alightway Solutions', where: 'CRM modules & client platforms', tech: ['Node.js', 'PHP', 'JavaScript', 'Firebase', 'Tailwind CSS', 'REST APIs'] },
]
