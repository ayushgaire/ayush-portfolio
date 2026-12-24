// Portfolio content — single source of truth for the written site.
// Every fact here is confirmed by Ayush Gaire. Where a detail is intentionally
// unconfirmed (e.g. a project's full tech stack), it is left empty or marked
// rather than guessed. Detailed/verified context lives in the AI knowledge
// base (src/data/facts.js); the website itself stays concise.

// ─────────────────────────────────────────────
// CONFIGURABLE ASSETS  (portrait + résumé)
// ─────────────────────────────────────────────
// Replace public/profile.jpg or public/resume.pdf to change these; set either
// to null to hide it (gray portrait circle / hidden résumé links).
export const ASSETS = {
  portrait: '/profile.jpg',
  resume: '/resume.pdf',
}

// ─────────────────────────────────────────────
// BOOKING  (30-minute call) — hidden until a verified URL is set
// ─────────────────────────────────────────────
export const BOOKING = {
  url: null, // e.g. 'https://calendly.com/ayushgaire/30min'
  label: 'Book a 30-minute call',
}

// ─────────────────────────────────────────────
// SOCIAL / IDENTITY / CONTACT
// ─────────────────────────────────────────────
export const SOCIALS = {
  github: 'https://github.com/ayushgaire',
  linkedin: 'https://www.linkedin.com/in/ayush-gaire-131612345/',
  email: 'aayushgairay143@gmail.com',
  codyza: 'https://codyza.com',
  website: 'https://www.ayushgaire.com/',
}

// ─────────────────────────────────────────────
// NAVIGATION  ("Résumé" shown only when ASSETS.resume is set)
// ─────────────────────────────────────────────
// "Say hi to Ayush" is the nav's own CTA pill (mailto), not a text link here.
export const NAV_LINKS = [
  { label: 'Work', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'About', to: '/about' },
  { label: 'Résumé', to: '/resume', requiresResume: true },
]

export const IDENTITY = 'Full-Stack Developer & Computer Science Student'

// The hero, built for a 7-second read: name, role, the four facts a
// recruiter checks first, then the project table starts on the same screen.
export const HERO = {
  name: 'Ayush Gaire',
  role: 'Full-stack developer · Computer Science student',
  line: 'each row shows exactly which parts were mine',
  facts: [
    { k: 'Seeking', v: 'SWE internship · Summer 2027' },
    { k: 'School', v: 'SMSU · B.S. CS · May 2028' },
    { k: 'Now', v: 'Founder, Codyza · Intern, YMCA' },
    { k: 'Based', v: 'Marshall, MN · will relocate' },
  ],
  photo: { src: '/profile-480.jpg', small: '/profile-160.jpg', caption: 'Ayush Gaire · Marshall, MN' },
}

export const HERO_INTRO =
  'I’m a full-stack developer and computer science student in Marshall, Minnesota. I independently built bilingual restaurant software for two locations in Japan and contribute to flood and emergency information tools for Nepal. I like building practical software for real-world problems.'

// ─────────────────────────────────────────────
// JOURNEY  (personal background — About page)
// ─────────────────────────────────────────────
export const JOURNEY = [
  {
    country: 'Nepal',
    period: 'Origin',
    text: 'Where I grew up and first started building things.',
  },
  {
    country: 'Japan',
    period: '2020 — 2024',
    text: 'About four years in Kagoshima, where I studied agriculture at a Japanese high school.',
  },
  {
    country: 'United States',
    period: '2024 — Present',
    text: 'Studying Computer Science at Southwest Minnesota State University and building full-stack software.',
  },
]

// ─────────────────────────────────────────────
// EDUCATION
// ─────────────────────────────────────────────
export const EDUCATION = {
  school: 'Southwest Minnesota State University',
  location: 'Marshall, Minnesota',
  degree: 'Bachelor of Science in Computer Science',
  graduation: 'Expected May 2028',
  gpa: '3.2/4.0',
  coursework: [
    'Software Engineering',
    'Database Management Systems',
    'Computer Networking',
    'Advanced UNIX Programming',
    'Statistics',
    'R Programming',
  ],
}

// ─────────────────────────────────────────────
// TECHNICAL SKILLS
// ─────────────────────────────────────────────
export const SKILLS = [
  {
    group: 'Programming & Web',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'R', 'Bash', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Vite', 'Tailwind CSS', 'Spring Boot', 'Flask'],
  },
  {
    group: 'Databases & Backend',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase'],
  },
  {
    group: 'Development Tools',
    items: ['Git', 'GitHub', 'Docker', 'GitHub Actions', 'VS Code', 'Linux/UNIX', 'REST APIs', 'RBAC'],
  },
  {
    group: 'Deployment',
    items: ['Vercel', 'Render', 'Nginx'],
  },
]

// ─────────────────────────────────────────────
// CERTIFICATIONS
// ─────────────────────────────────────────────
export const CERTIFICATIONS = [
  { name: 'JLPT N3', org: 'Japanese Language Proficiency Test' },
]

// ─────────────────────────────────────────────
// CAREER  (internship search — kept concise on site, detailed in AI)
// ─────────────────────────────────────────────
export const CAREER = {
  objective:
    'Seeking a Summer 2027 internship to apply my technical skills, gain professional software development experience, and contribute to meaningful real-world projects while growing as a full-stack developer.',
  availability: 'Summer 2027',
  relocation: 'Open to relocation, anywhere in the United States',
  roles: [
    'Software Engineering Intern',
    'Full-Stack Developer Intern',
    'Frontend Developer Intern',
    'Backend Developer Intern',
    'Web Developer Intern',
    'IT Intern',
  ],
}

// ─────────────────────────────────────────────
// FEATURED PROJECTS
// Order: NepalDisaster.com · Namaste Kalika · NepalBuddy.com · FORESIGHT
// ─────────────────────────────────────────────
export const PROJECTS = [
  {
    slug: 'nepaldisaster',
    ledger: {
      whatIs: 'Flood and emergency information platform for Nepal',
      did: 'Software engineer and technical researcher on the team. I guide product decisions, test the platform, find bugs, review live-data and alert behavior, and write technical documentation.',
      // No ownership percentage on a team project — the dashed bar says "shared".
      ownership: { kind: 'team', label: 'Team · contributor' },
      proof: { label: 'Credits page', href: 'https://www.nepaldisaster.com/about-developer' },
      details: [
        'Created and led by Prashant Subedi; I joined as a contributor.',
        'I supported the live-data pipeline, the flood-alert system and the bilingual Nepali/English interface.',
        'Drew more than 2,000 visitors during Nepal’s 2026 flood response.',
      ],
    },
    name: 'NepalDisaster.com',
    tagline: 'Disaster Information Platform · Live · 2026–present',
    attribution: 'team', // contributor; created by Prashant Subedi
    techNamed: ['JavaScript', 'Live Data Pipelines', 'Service Workers'],
    links: [
      { label: 'Visit nepaldisaster.com', href: 'https://nepaldisaster.com' },
      { label: 'Contributor page', href: 'https://www.nepaldisaster.com/about-developer' },
    ],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'A disaster-information platform for Nepal — alerts, flood info, emergency helplines, highway conditions, interactive maps, and automated data pipelines, with a bilingual interface. Ayush is a contributor: product decisions, testing, live-data and alert review, and documentation.',
    role: 'Software Engineer & Technical Researcher (contributor)',
    live: 'https://nepaldisaster.com',
    github: null,
    image: '/projects/nepaldisaster.jpg',
  },

  {
    slug: 'namaste-kalika',
    ledger: {
      whatIs: 'Bilingual restaurant platform for two locations in Japan',
      did: 'Everything. I designed, built and maintain it on my own: menus, the admin with sign-in and row-level security, the QR daily-curry flow, and both languages.',
      ownership: { kind: 'solo', value: 100, label: 'Solo · 100%' },
      proof: { label: 'Live site', href: 'https://www.namastekalika.com/' },
      details: [
        'Staff publish the daily curry by scanning a QR code, so nobody has to sign in during a busy shift.',
        'Japanese and English are written side by side, not one translated from the other.',
        'Two restaurants, one platform: Namaste Kalika in Miyazaki and Bhawana in Kanoya.',
      ],
    },
    name: 'Namaste Kalika & Bhawana',
    tagline: 'Restaurant Platform · Japan · Live · 2026–present',
    attribution: 'individual',
    techNamed: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'],
    links: [{ label: 'Visit namastekalika.com', href: 'https://www.namastekalika.com/' }],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'A production bilingual Japanese/English platform for two restaurant locations in Japan — menus, daily curry updates, restaurant info, admin management, and a QR-based daily-curry publishing flow. Built independently.',
    role: 'Independent Full-Stack Developer',
    live: 'https://www.namastekalika.com/',
    github: null,
    image: '/projects/namaste-kalika.jpg',
  },

  {
    slug: 'nepalbuddy',
    ledger: {
      whatIs: 'Nepal travel planner',
      did: 'Primary developer, with a small Codyza team. Destination search, the trip planner, the backend data model, and database performance fixes.',
      // Counted from the repository's main branch on 2026-12-24:
      // 201 of 219 commits are under Ayush's three author identities.
      ownership: {
        kind: 'commits', value: 201, total: 219, label: '201 of 219 commits',
        source: 'https://github.com/ayushgaire/nepalbuddy/graphs/contributors',
      },
      proof: { label: 'Live site', href: 'https://nepalbuddy.com' },
      details: [
        '122 places and 47 multi-day journeys, each on a map (counted on the live site, Dec 24, 2026).',
        'A trip-length filter lets people start from how many days they have.',
        'Fixed Supabase row-level security performance warnings and added missing foreign-key indexes.',
      ],
    },
    name: 'NepalBuddy.com',
    tagline: 'Travel Planning Platform · Live · 2026–present',
    attribution: 'team', // primary developer (201 of 219 commits on main, counted Dec 24, 2026); built with a small Codyza team
    techNamed: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'],
    links: [{ label: 'Visit nepalbuddy.com', href: 'https://nepalbuddy.com' }],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'A live, independent Nepal travel guide — 122 places and 47 journeys on a map, a trip-length filter, stays, getting-around notes and permits. Ayush is the primary developer, built with a small Codyza team.',
    role: 'Full-Stack Developer, Primary Developer',
    live: 'https://nepalbuddy.com',
    github: null,
    image: '/projects/nepalbuddy.jpg',
  },

  {
    slug: 'foresight',
    ledger: {
      whatIs: 'Workforce-risk tool built at a 24-hour hackathon',
      did: 'Team member, one of four. We built it in 24 hours at Southwest MN Hacks 2026 and placed 3rd.',
      ownership: { kind: 'team', label: 'Team · 1 of 4' },
      proof: { label: 'Devpost', href: 'https://devpost.com/software/foresight-4dwhsb' },
      details: [
        'My individual part isn’t documented in the public repository, so I don’t claim specific code here.',
      ],
    },
    name: 'FORESIGHT',
    tagline: 'Southwest MN Hacks 2026 · 3rd Place',
    attribution: 'team', // four-person team; his specific contribution is not separately attributed in the public repo — see PROGRESS.md
    techNamed: ['JavaScript', 'HTML/CSS', 'Python', 'FastAPI', 'Google Gemini API', 'Vercel', 'GitHub CI/CD'],
    links: [{ label: 'Devpost submission', href: 'https://devpost.com/software/foresight-4dwhsb' }],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'An AI-powered workforce-readiness and skills-intelligence platform — skill-gap analysis, departure simulations, financial-risk analysis, AI skill assessments, and development plans. Built by a four-person team (3rd place, Southwest MN Hacks 2026).',
    role: 'Team Member',
    live: null,
    devpost: 'https://devpost.com/software/foresight-4dwhsb',
    result: 'https://devpost.com/software/foresight-4dwhsb',
    github: null,
    image: '/projects/foresight.jpg',
    teamSize: 4,
    award: '3rd Place — Southwest MN Hacks 2026',
  },
]

// ─────────────────────────────────────────────
// EARLIER / OTHER WORK  (not featured; shown on /earlier-work)
// ─────────────────────────────────────────────
export const EARLIER_WORK = [
  {
    name: 'FarmFix',
    featured: true,
    category: 'Agricultural Equipment Platform',
    description:
      'A full-stack platform for tracking farm equipment, maintenance schedules, repair histories, service records, and reminders.',
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    url: 'https://farmfix-memory-zeta.vercel.app/',
    github: null, // repo renamed/private/deleted — verified 404 on 2026-11-29
    image: '/projects/farmfix.jpg',
  },
  {
    name: 'Krystal-Klean',
    category: 'Commercial Cleaning Website',
    location: 'Marshall, Minnesota',
    description:
      'Business website for a commercial cleaning company, focused on service presentation and mobile usability.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    url: 'https://krystal-klean.com/',
    github: null,
    image: '/projects/krystal-klean.jpg',
  },
  {
    name: 'Raman Dahal Portfolio',
    category: 'Personal Portfolio',
    location: 'Marshall, Minnesota',
    description:
      'Personal portfolio website with a responsive design and production deployment.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://ramandahal.com/',
    github: null,
    image: '/projects/raman-project.jpg',
  },
  {
    name: 'Gedion Gizaw Portfolio',
    category: 'Personal Portfolio',
    location: 'Marshall, Minnesota',
    description: 'Personal portfolio website focused on frontend presentation and deployment.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://gediontilahungizaw.com/',
    github: null,
    image: '/projects/gedion-project.jpg',
  },
  {
    name: 'TheBasicGame',
    category: 'Learning Project',
    description:
      'An earlier browser-based game built while developing JavaScript and frontend skills.',
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    url: 'https://thebasicgame.vercel.app/',
    github: null, // repo renamed/private/deleted — verified 404 on 2026-11-29
    image: '/projects/thebasicgame.jpg',
  },
  {
    name: 'PIXEL',
    featured: true,
    category: 'Image Processing Application',
    description:
      'An image-processing web application supporting resizing, optimization, rotation, flipping, and format conversion.',
    tech: ['Node.js', 'Express.js', 'JavaScript', 'Sharp', 'Multer'],
    url: 'https://image-resizer-gstt.onrender.com/',
    github: 'https://github.com/ayushgaire/image-resizer',
    image: null,
  },
  {
    name: 'Know Your Finance',
    category: 'Personal Finance Application',
    description:
      'A personal finance application for understanding and managing spending — upload bank statements, analyze a chosen timeframe, track expenses, and get budgeting insights through a dashboard. Ayush contributed to the project.',
    tech: [],
    url: null,
    github: 'https://github.com/ayushgaire/KnowYourFinance',
    image: null,
  },
  {
    name: 'MentorshipMatch',
    category: 'BPA Competition — Mentorship Platform',
    description:
      'A student-to-professional mentorship platform built with a team for a BPA (Business Professionals of America) competition — profiles, matching, and booked video or chat sessions.',
    tech: [],
    url: null,
    github: null,
    image: null,
  },
  {
    name: 'QuickNotes',
    category: 'Full-Stack Note-Taking Application',
    description:
      'A full-stack note-taking platform with authentication, session management, and real-time cloud note storage.',
    tech: ['React', 'Vite', 'Supabase', 'JavaScript', 'HTML', 'CSS'],
    url: 'https://6a050e4e21cb92695c78ce31--chic-cendol-30d74b.netlify.app',
    github: null,
    image: null,
  },
]

// ─────────────────────────────────────────────
// EXPERIENCE  (technical & leadership)
// ─────────────────────────────────────────────
export const EXPERIENCE = [
  {
    role: 'Founder',
    org: 'Codyza',
    location: 'Marshall, Minnesota / Remote',
    period: 'May 2026 — Present',
    url: 'https://codyza.com',
    bullets: [
      'Founded a volunteer tech-learning community — 98 members as of December 2026, organized into a five-person board and four teams, with project managers and team leads running recruitment and onboarding.',
      'Designed a 90-day learning program with project-based and bounty-based tracks, and built the member onboarding, dashboard, and activity-tracking tools.',
      'The community has logged 660+ volunteer hours and issued 17 certificates to date.',
    ],
  },
  {
    role: 'Website & Marketing Intern (Unpaid)',
    org: 'YMCA',
    location: 'Marshall, Minnesota',
    period: 'October 2026 — Present',
    bullets: [
      'Maintain the YMCA’s public website, keeping program, employment, and event listings accurate and current.',
      'Manage employment and recruitment content, including removing outdated postings and updating the Facility Employment and Application pages.',
    ],
  },
  {
    role: 'Information & Planning Volunteer Generalist',
    org: 'American Red Cross',
    location: 'Southwest Minnesota',
    period: 'May 2026 — Present',
    bullets: [
      'Support disaster-response information, planning, communication, preparedness training, and operational coordination with volunteer teams.',
    ],
  },
]

// ─────────────────────────────────────────────
// TIMELINE  (home page Gantt chart)
// Dates are only as precise as what's confirmed: a bare year means the
// month isn't known, so the bar starts at the beginning of that year.
// `end: null` means "present" and runs to today.
// ─────────────────────────────────────────────
export const TIMELINE = {
  from: 2020,
  to: 2029,
  rows: [
    { label: 'High school in Kagoshima, Japan', kind: 'study', start: '2020', end: '2024' },
    { label: 'B.S. Computer Science · SMSU', kind: 'study', start: '2024', end: '2028-05', when: '2024 – May 2028' },
    { label: 'Founder · Codyza', kind: 'work', start: '2026-05', end: null, href: 'https://codyza.com' },
    { label: 'Volunteer · American Red Cross', kind: 'work', start: '2026-05', end: null },
    { label: 'Intern · YMCA', kind: 'work', start: '2026-10', end: null },
    { label: 'FORESIGHT · 3rd place, Southwest MN Hacks', kind: 'event', start: '2026-09', when: 'Sept 2026', to: '/projects/foresight' },
    { label: 'SWE intern · your team?', kind: 'open', start: '2027-05', end: '2027-08', when: 'Summer 2027' },
  ],
}

// ─────────────────────────────────────────────
// RECENTLY — a short, honest log of real, dated updates. Every entry here
// uses a date and fact already confirmed elsewhere in this file; nothing is
// invented to fill the list. Add a new entry only when there's a real one.
// ─────────────────────────────────────────────
export const RECENTLY = [
  {
    date: '2026-11-29',
    label: 'Nov 29, 2026',
    text: 'Working on my own portfolio.',
    href: null,
  },
  {
    date: '2026-10-01',
    label: 'Oct 2026',
    text: 'Started as Website & Marketing Intern at the YMCA.',
    href: '#experience',
  },
  {
    date: '2026-09-13',
    label: 'Sept 12–13, 2026',
    text: 'Built and presented FORESIGHT — 3rd place, Southwest MN Hacks.',
    href: '#foresight',
  },
]

// ─────────────────────────────────────────────
// ACHIEVEMENTS / RECOGNITION
// ─────────────────────────────────────────────
export const RECOGNITIONS = [
  {
    title: 'Southwest MN Hacks 2026',
    award: '3rd Place',
    context: 'FORESIGHT · Four-person team',
    note: null, // full story is told in the FORESIGHT chapter — see the link below
    projectSlug: 'foresight',
    devpost: 'https://devpost.com/software/foresight-4dwhsb',
  },
  {
    title: 'Competitive Canoeing',
    award: 'First Place — Prefectural Level',
    context: 'Kagoshima, Japan',
    note: 'Took first place at the prefectural level in canoeing in Kagoshima, Japan, and competed at national-level events in Japan.',
    projectSlug: null,
  },
  {
    title: 'Japanese Speech Competitions',
    award: 'Participant',
    context: 'Japan',
    note: 'Participated in Japanese speech competitions while living in Japan.',
    projectSlug: null,
  },
]
