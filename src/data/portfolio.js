export const PROFILE = {
  name: 'Muhammed Salih P V',
  shortName: 'MUHAMMED SALIH',
  roleLabel: 'FULL-STACK DEV',
  headline: ['Building Scalable', 'Web & AI', 'Products'],
  about:
    "Hi, I'm Salih — a Computer Science undergraduate at Easwari Engineering College building full-stack web apps and AI-powered tools. I focus on clean architecture, intuitive interfaces, and solving real-world problems from database schema to final pixel.",
  location: 'Chennai, India',
  email: 'pvmuhammedsalih07@gmail.com',
  phone: '+91-7708951979',
  github: 'https://github.com/Salih-pv',
  linkedin: 'https://linkedin.com/in/muhammed-salih-pv',
  avatarUrl: '/profile.jpg',
  resumeUrl: '/resume.pdf',
  resumeDownloadName: 'Muhammed_Salih_PV_Resume.pdf',
  education: {
    institution: 'Easwari Engineering College',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2025 — Present',
    cgpa: '8.5 / 10',
  },
};

export const EXPERTISE = [
  'C',
  'C++',
  'JavaScript',
  'React.js',
  'Next.js 14',
  'Node.js',
  'Express.js',
  'Python',
  'Java',
  'PostgreSQL',
  'MongoDB',
  'Tailwind CSS',
  'DSA',
];

export const PROJECTS = [
  {
    id: 'banksphere',
    number: '01',
    title: 'BankSphere.AI',
    shortLabel: 'BankSphere.AI — Secure Banking',
    category: 'Secure Digital Banking',
    period: 'Jul 2026 — Aug 2026',
    year: '2026',
    role: 'Full-Stack Developer',
    summary:
      'A security-centric digital banking platform engineered to protect users with limited digital literacy from financial fraud and social engineering attacks.',
    highlights: [
      'Engineered an "I Feel Pressured" distress alert routing real-time notifications to trusted guardians.',
      'Built an Auto-Abort transaction protocol paired with a Reversible Escrow Hold mechanism.',
      'Integrated a plain-language Read Aloud accessibility workflow using the Web Speech API and Guardian Oversight.',
    ],
    tech: ['Next.js 14', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Web Speech API', 'n8n'],
    githubUrl: 'https://github.com/Salih-pv/UniNotes',
    liveUrl: 'https://your-uninotes-url.onrender.com',
    thumbTheme: 'periwinkle',
  },
  {
    id: 'learnsphere',
    number: '02',
    title: 'LearnSphere-AI',
    shortLabel: 'LearnSphere-AI — AI EdTech',
    category: 'AI Educational Platform',
    period: 'Mar 2026 — May 2026',
    year: '2026',
    role: 'Full-Stack / AI Developer',
    summary:
      'An intelligent learning management system powered by LLM APIs that dynamically generates personalized study paths and adaptive quizzes.',
    highlights: [
      'Built a microservices architecture separating responsive frontend delivery, core backend APIs, and async AI services.',
      'Integrated LLM pipelines to generate targeted quizzes and adaptive revision tracks from student performance.',
      'Implemented secure user authentication and a real-time progress tracking dashboard backed by MongoDB.',
    ],
    tech: ['React.js', 'Node.js', 'Python (FastAPI)', 'MongoDB', 'LLM APIs'],
    githubUrl: 'https://github.com/Salih-pv',
    liveUrl: '',
    thumbTheme: 'stone',
  },
  {
    id: 'uninotes',
    number: '03',
    title: 'UniNotes',
    shortLabel: 'UniNotes — Academic Hub',
    category: 'Peer Academic Platform',
    period: 'Nov 2025 — Jan 2026',
    year: '2025',
    role: 'Full-Stack Developer',
    summary:
      'A centralized peer-to-peer note-sharing web platform built to organize and rank university study resources automatically.',
    highlights: [
      'Built an automated categorization pipeline that maps uploaded notes directly to university curriculum modules.',
      'Designed a dynamic rating algorithm computing real-time quality scores from peer feedback to surface top notes.',
      'Engineered cloud asset storage and retrieval workflows using MongoDB and AWS S3.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AWS S3'],
    githubUrl: 'https://github.com/Salih-pv',
    liveUrl: '',
    thumbTheme: 'slate',
  },
];

export const STATS = [
  { value: '5', label: 'Shipped Web & AI Apps' },
  { value: '100+', label: 'DSA problems solved' },
  { value: 'Top 5', label: "of 1,800 at technoVIT'26" },
];

export const ACHIEVEMENTS = [
  {
    title: "Top 5 Team — technoVIT'26",
    year: '2026',
    detail: 'Built a smart-campus solution and finished among the top 5 teams out of 50+ finalists.',
    tag: 'Hackathon',
  },
  {
    title: '100+ DSA Problems Solved',
    year: 'Ongoing',
    detail: 'Consistent algorithmic problem-solving across LeetCode focusing on core Data Structures & Algorithms.',
    tag: 'Competitive Programming',
  },
  {
    title: 'NPTEL Elite — The Joy of Computing Using Python',
    year: '2026',
    detail: 'Earned Elite certification for Python programming fundamentals and computational thinking.',
    tag: 'Certification',
  },
  {
    title: 'NPTEL Elite — Enhancing Soft Skills & Personality',
    year: '2025',
    detail: 'Earned Elite certification for professional communication and team leadership.',
    tag: 'Certification',
  },
];

export const RESUME_SKILLS = [
  { group: 'Languages', items: 'C, C++, Java, Python, JavaScript, HTML/CSS' },
  { group: 'Frameworks', items: 'React.js, Next.js 14, Node.js, Express.js, Tailwind CSS, Bootstrap' },
  { group: 'Databases & Tools', items: 'PostgreSQL, Supabase, MongoDB, MySQL, AWS S3, Git, GitHub, Postman' },
  { group: 'Core Coursework', items: 'Data Structures & Algorithms (DSA), OOPs, DBMS' },
];
