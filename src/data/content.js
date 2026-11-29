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
  phone: '(507) 817-9236',
  phoneHref: 'tel:+15078179236',
  codyza: 'https://codyza.com',
  website: 'https://www.ayushgaire.com/',
}

// ─────────────────────────────────────────────
// NAVIGATION  ("Résumé" shown only when ASSETS.resume is set)
// ─────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Work', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'About', to: '/about' },
  { label: 'Résumé', to: '/resume', requiresResume: true },
  { label: 'Contact', to: '/contact' },
]

export const IDENTITY = 'Full-Stack Developer & Computer Science Student'

export const HERO_INTRO =
  'I’m a full-stack developer and computer science student in Marshall, Minnesota. I independently built bilingual restaurant software for two locations in Japan and contributed to flood and emergency information tools for Nepal. I like building practical software for real-world problems.'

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
    text: 'About four years in Kagoshima, where I studied agriculture at a Japanese high school and took first place at the prefectural level in canoeing.',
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
  graduation: 'Expected 2028',
  coursework: [
    'Software Engineering',
    'Database Management Systems',
    'Data Structures & Algorithms',
    'Computer Networking',
    'Advanced UNIX Programming',
    'Object-Oriented Programming',
    'Statistics',
  ],
}

// ─────────────────────────────────────────────
// TECHNICAL SKILLS
// ─────────────────────────────────────────────
export const SKILLS = [
  {
    group: 'Programming & Web',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'R', 'Bash', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Spring Boot'],
  },
  {
    group: 'Databases & Backend',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase'],
  },
  {
    group: 'Development Tools',
    items: ['Git', 'GitHub', 'Docker', 'GitHub Actions', 'VS Code'],
  },
  {
    group: 'Deployment',
    items: ['Vercel', 'Render'],
  },
]

// ─────────────────────────────────────────────
// SPOKEN LANGUAGES  (kept separate from certifications)
// ─────────────────────────────────────────────
export const SPOKEN_LANGUAGES = [
  { name: 'Nepali', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Japanese', level: 'Advanced' },
  { name: 'Hindi', level: 'Advanced' },
  { name: 'Urdu', level: 'Intermediate' },
  { name: 'Spanish', level: 'Basic' },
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
// `tech` mirrors `techNamed`, so cards never show an unconfirmed stack.
// ─────────────────────────────────────────────
export const PROJECTS = [
  {
    slug: 'nepaldisaster',
    name: 'NepalDisaster.com',
    tagline: 'Disaster Information Platform · Live · 2026–present',
    attribution: 'team', // contributor; created by Prashant Subedi
    does:
      'A disaster-information platform that improves public access to disaster-related information in Nepal — alerts, flood information, emergency helplines, highway conditions, interactive maps, and automated data pipelines, with bilingual access.',
    roleShort: 'Full-Stack Developer & Contributor (not the sole creator).',
    contribution:
      'Created and maintained by Prashant Subedi; Ayush contributed as a team member — helping shape the live-data pipeline, the flood-alert system, and the bilingual interface, collaborating across frontend, backend, and data integration.',
    techNamed: [],
    stackNote:
      'The contributor page documents the work (live-data pipeline, flood alerts, bilingual interface) but does not publish a full technology stack, so none is claimed here.',
    links: [
      { label: 'Visit nepaldisaster.com', href: 'https://nepaldisaster.com' },
      { label: 'Contributor page', href: 'https://www.nepaldisaster.com/about-developer' },
    ],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'A disaster-information platform for Nepal — alerts, flood info, emergency helplines, highway conditions, interactive maps, and automated data pipelines, with a bilingual interface. Ayush contributed to the live-data pipeline, flood-alert system, and bilingual interface.',
    role: 'Full-Stack Developer & Contributor',
    tech: [],
    live: 'https://nepaldisaster.com',
    github: null,
    image: '/projects/nepaldisaster.jpg',
  },

  {
    slug: 'namaste-kalika',
    name: 'Namaste Kalika',
    tagline: 'Restaurant Platform · Japan · Live · 2026–present',
    attribution: 'individual',
    does:
      'A production bilingual Japanese/English platform for two restaurant locations in Japan — Kanoya and Miyazaki — covering menus, daily curry updates, restaurant information, and administration, with mobile-friendly interfaces.',
    roleShort: 'Independent Full-Stack Developer — built the entire website and management system.',
    contribution:
      'Independently designed, built, and maintains the platform end to end: the bilingual website, restaurant menu management, daily curry updates, restaurant-specific information, secure administrative management, and mobile-friendly interfaces.',
    techNamed: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'],
    stackNote: null,
    // Daily curry QR workflow — the project's key technical challenge.
    curryFlow: [
      'Scan the restaurant’s QR code on a phone',
      'Select a previous curry or add a new one',
      'Publish the daily menu — no login needed',
    ],
    curryWho: 'Staff in Kanoya and Miyazaki',
    adminNote:
      'The challenge was making daily menu updates faster for staff: instead of logging into a management interface, they scan a restaurant-specific QR code and publish, while publishing restrictions stay in place. The authenticated admin side handles menus, restaurant info, and management separately.',
    links: [{ label: 'Visit namastekalika.com', href: 'https://www.namastekalika.com/' }],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'A production bilingual Japanese/English platform for two restaurant locations in Japan — menus, daily curry updates, restaurant info, admin management, and a QR-based daily-curry publishing flow. Built independently.',
    role: 'Independent Full-Stack Developer',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'],
    live: 'https://www.namastekalika.com/',
    github: null,
    image: '/projects/namaste-kalika.jpg',
  },

  {
    slug: 'nepalbuddy',
    name: 'NepalBuddy.com',
    tagline: 'Travel Planning Platform · Live · 2026–present',
    attribution: 'team',
    does:
      'A live travel-planning platform that helps travelers explore Nepal — destination guides with day-by-day plans, a trip-length filter, activities, hotels, trek agencies, traveller/safety information, and a "Plan My Trip" planner.',
    roleShort: 'Software Developer & Contributor — built with a team (not the sole developer).',
    contribution:
      'Collaborated with a team to build NepalBuddy. It is live with ongoing improvements. Ayush’s specific feature ownership and the exact technology stack are not publicly documented.',
    techNamed: [],
    stackNote: 'The technology stack and individual feature ownership for NepalBuddy are not confirmed, so none is claimed here.',
    links: [{ label: 'Visit nepalbuddy.com', href: 'https://nepalbuddy.com' }],
    caseStudy: false,

    // legacy fields
    shortDescription:
      'A live Nepal travel-planning platform built with a team — destination guides with day-by-day plans, a trip planner, activities, hotels, trek agencies, and safety information.',
    role: 'Software Developer & Contributor (team)',
    tech: [],
    live: 'https://nepalbuddy.com',
    github: null,
    image: '/projects/nepalbuddy.jpg',
  },

  {
    slug: 'foresight',
    name: 'FORESIGHT',
    tagline: 'Southwest MN Hacks 2026 · 3rd Place',
    attribution: 'team', // four-person team; Ayush did frontend + backend
    does:
      'An AI-powered workforce-readiness and skills-intelligence platform that helps organizations identify workforce skill gaps, employee dependency risks, operational readiness, and potential financial impacts.',
    roleShort:
      'Full-Stack Developer & Team Contributor (frontend and backend) on a four-person team that placed 3rd at Southwest MN Hacks 2026.',
    contribution:
      'Contributed to frontend and backend development as part of a four-person team (not the sole builder). The platform includes workforce-readiness calculations, employee-departure simulations, financial-risk analysis, AI-powered skill assessments, 30/60/90-day development plans, CSV/Excel employee-data imports, human approval of AI recommendations, and automated calculation-engine testing.',
    techNamed: ['JavaScript', 'HTML/CSS', 'Python', 'FastAPI', 'Google Gemini API', 'Vercel', 'GitHub CI/CD'],
    stackNote: null,
    links: [{ label: 'Devpost submission', href: 'https://devpost.com/software/foresight-4dwhsb' }],
    caseStudy: true,

    // legacy fields
    shortDescription:
      'An AI-powered workforce-readiness and skills-intelligence platform — skill-gap analysis, departure simulations, financial-risk analysis, AI skill assessments, and development plans. Built by a four-person team (3rd place, Southwest MN Hacks 2026).',
    role: 'Full-Stack Developer & Team Contributor (frontend + backend)',
    tech: ['JavaScript', 'HTML/CSS', 'Python', 'FastAPI', 'Google Gemini API', 'Vercel', 'GitHub CI/CD'],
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
    category: 'Agricultural Equipment Platform',
    description:
      'A full-stack platform for tracking farm equipment, maintenance schedules, repair histories, service records, and reminders.',
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    url: 'https://farmfix-memory-zeta.vercel.app/',
    github: 'https://github.com/ayushgaire/-farmfix-memory',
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
    github: 'https://github.com/ayushgaire/thebasicgame',
    image: '/projects/thebasicgame.jpg',
  },
  {
    name: 'PIXEL',
    category: 'Image Processing Application',
    description:
      'An image-processing web application supporting resizing, optimization, rotation, flipping, and format conversion.',
    tech: ['Node.js', 'Express.js', 'JavaScript', 'Sharp', 'Multer'],
    url: 'https://image-resizer-gstt.onrender.com/',
    github: 'https://github.com/ayushgaire/image-resizer',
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
    period: '2026 — Present',
    url: 'https://codyza.com',
    bullets: [
      'Founded a volunteer, learning-focused technology community (35+ members as of November 2026) that helps aspiring developers gain practical experience through collaborative software development.',
      'Established the community’s learning and development structure and organized collaborative software-development teams.',
      'Set up GitHub-based collaboration and code-review workflows, and coordinate team leadership and project planning.',
      'Established progress reporting and communication procedures, and encourage developers to understand the code they write rather than relying excessively on AI-generated solutions.',
    ],
  },
  {
    role: 'Website & Marketing Intern (Unpaid)',
    org: 'YMCA',
    location: 'Marshall, Minnesota',
    period: 'October 2026 — Present',
    bullets: [
      'Manage and update the YMCA website daily and keep its content accurate and current.',
      'Support website-related digital marketing activities.',
      'Assist with website search engine optimization (SEO).',
      'Help maintain the organization’s online presence.',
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
// ACHIEVEMENTS / RECOGNITION
// ─────────────────────────────────────────────
export const RECOGNITIONS = [
  {
    title: 'Southwest MN Hacks 2026',
    award: '3rd Place',
    context: 'FORESIGHT · Four-person team',
    note:
      'Third-place award for FORESIGHT, an AI-powered workforce-readiness platform, built with a four-person development team.',
    projectSlug: 'foresight',
    devpost: 'https://devpost.com/software/foresight-4dwhsb',
  },
  {
    title: 'Competitive Canoeing',
    award: 'First Place — Prefectural Level',
    context: 'Kagoshima, Japan',
    note: 'Took first place at the prefectural level in canoeing in Kagoshima, Japan.',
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
