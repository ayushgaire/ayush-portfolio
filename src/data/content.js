// Portfolio content — single source of truth for the written site.
// Every fact here is confirmed by Ayush Gaire. Where a detail is intentionally
// unconfirmed (e.g. a project's full tech stack), it is left empty or marked
// rather than guessed.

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
    { k: 'Now', v: 'Founder, Codyza · SWE Intern, YMCA' },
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
  // No GPA: the Dec 2026 résumé leaves it off, so the site does too.
  gpa: null,
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Software Engineering',
    'Database Management Systems',
  ],
}

// ─────────────────────────────────────────────
// TECHNICAL SKILLS
// ─────────────────────────────────────────────
export const SKILLS = [
  // Matches the Technical Skills block of the Dec 2026 résumé.
  {
    group: 'Languages',
    items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Python', 'Java', 'SQL', 'C', 'C++'],
  },
  {
    group: 'Front-end',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Responsive design', 'Accessibility', 'Internationalization (i18n)'],
  },
  {
    group: 'Back-end & data',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'Supabase', 'Redis'],
  },
  {
    group: 'Tools & testing',
    items: ['Git', 'GitHub Actions (CI/CD)', 'Docker', 'Vercel', 'Render', 'Linux/UNIX', 'Vitest', 'Playwright'],
  },
  {
    group: 'Spoken',
    items: ['Nepali (native)', 'English (fluent)', 'Japanese (advanced)', 'Hindi (advanced)'],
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
    color: '#E5432B', // the project's colour on the home page (bars, dots, the 3D photo stack)
    place: 'nepal',
    ledger: {
      whatIs: 'Flood and emergency information platform for Nepal',
      did: 'Software engineer on the team. I built the “I’m safe” check-in board with Telegram verification, a highway travel check and a low-bandwidth lite page, and automated hourly data refreshes with GitHub Actions.',
      // No ownership percentage on a team project — the dashed bar says "shared".
      ownership: { kind: 'team', label: 'Team · contributor' },
      proof: { label: 'Credits page', href: 'https://www.nepaldisaster.com/about-developer' },
      details: [
        'Created and led by Prashant Subedi; I joined the team in August 2026.',
        'Every official figure on those pages shows its source and how old it is.',
        'Mobile-first, accessible pages: 4.5:1 contrast, and status shown by word and shape, not color alone.',
        'Reached more than 2,000 visitors during Nepal’s 2026 floods.',
      ],
    },
    name: 'NepalDisaster.com',
    tagline: 'Disaster Information Platform · Live · Aug 2026–present',
    attribution: 'team', // contributor; created by Prashant Subedi
    techNamed: ['JavaScript', 'HTML/CSS', 'Vercel Functions', 'Redis', 'GitHub Actions'],
    links: [
      { label: 'Visit nepaldisaster.com', href: 'https://nepaldisaster.com' },
      { label: 'Contributor page', href: 'https://www.nepaldisaster.com/about-developer' },
    ],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'A bilingual English/Nepali disaster-information site for Nepal. Ayush is a software engineer on the team led by Prashant Subedi: he built the “I’m safe” check-in board, a highway travel check and a low-bandwidth lite page, and automated hourly data refreshes.',
    role: 'Software Engineer (team)',
    live: 'https://nepaldisaster.com',
    github: null,
    image: '/projects/nepaldisaster.jpg',
  },

  {
    slug: 'namaste-kalika',
    color: '#F29A00', // the project's colour on the home page (bars, dots, the 3D photo stack)
    place: 'kyushu',
    ledger: {
      whatIs: 'Bilingual restaurant platform for two locations in Japan',
      did: 'I built and run it on my own: the bilingual site, a staff portal with owner, manager and staff roles, row-level security and audit logging, and a login-free QR flow for the daily curry.',
      ownership: { kind: 'solo', value: 100, label: 'Solo · 100%' },
      proof: { label: 'Live site', href: 'https://www.namastekalika.com/' },
      details: [
        'Staff publish the daily curry by scanning a QR code, so nobody has to sign in during a busy shift.',
        'Japanese and English are written side by side, not one translated from the other.',
        'Two restaurants, one platform: Namaste Kalika in Miyazaki and Bhawana in Kanoya.',
      ],
    },
    name: 'Namaste Kalika & Bhawana',
    tagline: 'Restaurant Platform · Japan · Live · Sept 2026–present',
    attribution: 'individual',
    techNamed: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'],
    links: [{ label: 'Visit namastekalika.com', href: 'https://www.namastekalika.com/' }],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'A production bilingual Japanese/English platform for two restaurant locations in Japan — menus, daily curry updates, restaurant info, admin management, and a QR-based daily-curry publishing flow. Built independently.',
    role: 'Full-Stack Developer',
    live: 'https://www.namastekalika.com/',
    github: null,
    image: '/projects/namaste-kalika.jpg',
  },

  {
    slug: 'nepalbuddy',
    color: '#0E9F86', // the project's colour on the home page (bars, dots, the 3D photo stack)
    place: 'nepal',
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
    color: '#7A3CF0', // the project's colour on the home page (bars, dots, the 3D photo stack)
    place: 'minnesota',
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
    featured: false, // off the Dec 2026 résumé, so not featured here either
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
  // Roles and bullets follow the Dec 2026 résumé.
  {
    role: 'Software Engineer Intern',
    org: 'YMCA',
    location: 'Marshall, Minnesota',
    period: 'October 2026 — Present',
    bullets: [
      'Build and maintain web pages on the official Marshall YMCA website and internal web tools used by staff.',
      'Automate manual staff processes and handle data work and IT support across digital content and marketing.',
    ],
  },
  {
    role: 'Founder',
    org: 'Codyza',
    location: 'Marshall, Minnesota / Remote',
    period: 'May 2026 — Present',
    url: 'https://codyza.com',
    bullets: [
      // 67 matches the Dec 2026 résumé.
      'Founded and grew a volunteer developer community to 67 builders; run team planning, GitHub code reviews, testing and deployment.',
      'Built codyza.com with Next.js, React, TypeScript, Tailwind CSS and Supabase, where members claim bounties, submit projects for AI-assisted review, and earn XP and certificates.',
      'Secured the admin portal with two-step (TOTP) sign-in, server-side role checks and audit logging, covered by 640+ Vitest unit tests and Playwright end-to-end tests in CI.',
    ],
  },
  {
    role: 'Information & Planning Volunteer Generalist',
    org: 'American Red Cross',
    location: 'Southwest Minnesota',
    period: 'May 2026 — Present',
    bullets: [
      'Support disaster-response information, planning, preparedness training, and volunteer coordination in Southwest Minnesota.',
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
    { label: 'SWE Intern · YMCA', kind: 'work', start: '2026-10', end: null },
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
    text: 'Started as Software Engineer Intern at the YMCA.',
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
    award: 'Kagoshima Prefectural Team · 2024',
    context: 'Kagoshima, Japan',
    note: 'Selected for Kagoshima Prefecture’s four-member canoeing team and competed in national-level events in Japan.',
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
