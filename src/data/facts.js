// Structured, confirmed facts — the single knowledge base shared by the
// "Explore my work" heat map AND the "Ask about my work" assistant.
//
// Each fact:
//   id         stable identifier (validated server-side before links/highlights)
//   project    featured-project slug, or null for general facts
//   section    in-page anchor the map/assistant can jump to
//   column     a heat-map column (MAP_COLUMNS) when the fact is grid evidence, else null
//   self       true  = Ayush personally did/contributed to this
//               false = team-built; individual ownership not individually his
//   text       the confirmed statement
//   keywords   retrieval hints (lowercase; include multi-word phrases)
//
// Everything here is confirmed by Ayush. Nothing is invented. Where a detail is
// genuinely unconfirmed, the fact says so and the assistant suggests contacting him.

export const MAP_COLUMNS = ['Frontend', 'Backend', 'Data', 'Bilingual', 'Teamwork']

export const MAP_ROWS = [
  { slug: 'nepaldisaster', name: 'NepalDisaster.com', section: '#nepaldisaster' },
  { slug: 'namaste-kalika', name: 'Namaste Kalika & Bhawana', section: '#namaste-kalika' },
  { slug: 'nepalbuddy', name: 'NepalBuddy.com', section: '#nepalbuddy' },
  { slug: 'foresight', name: 'FORESIGHT', section: '#foresight' },
]

export const PROJECT_LINKS = {
  nepaldisaster: { label: 'View NepalDisaster', section: '#nepaldisaster' },
  'namaste-kalika': { label: 'View Namaste Kalika & Bhawana', section: '#namaste-kalika' },
  nepalbuddy: { label: 'View NepalBuddy', section: '#nepalbuddy' },
  foresight: { label: 'View FORESIGHT', section: '#foresight' },
}

export const FACTS = [
  // ── Who / background ────────────────────────────────────────────────
  { id: 'bg-who', project: null, section: '#about', column: null, self: true,
    text: 'Ayush Gaire is a full-stack developer and computer science student based in Marshall, Minnesota, originally from Nepal.',
    keywords: ['who is ayush', 'who is', 'about ayush', 'full-stack developer', 'introduce', 'tell me about ayush', 'background'] },
  { id: 'bg-japan', project: null, section: '#about', column: null, self: true,
    text: 'Ayush spent about four years in Japan, where he studied agriculture at a Japanese high school, before moving to the United States to study computer science.',
    keywords: ['japan', 'study in japan', 'studied in japan', 'agriculture', 'high school', 'kagoshima', 'international', 'where did he study in japan'] },
  { id: 'bg-motivation', project: null, section: '#about', column: null, self: true,
    text: 'Ayush chose computer science because he believes technology can solve real-world problems and make a positive difference.',
    keywords: ['why computer science', 'why did he choose', 'motivation', 'why cs', 'why software', 'get into'] },
  { id: 'bg-identity', project: null, section: '#about', column: null, self: true,
    text: 'Ayush’s professional identity is a full-stack developer focused on building practical solutions to real-world challenges.',
    keywords: ['professional identity', 'what kind of developer', 'full stack developer focused', 'describe himself', 'identity'] },
  { id: 'bg-international', project: null, section: '#about', column: null, self: true,
    text: 'Ayush’s international background across Nepal, Japan, and the United States has exposed him to different cultures, languages, and perspectives.',
    keywords: ['international background', 'cultures', 'perspectives', 'nepal japan', 'where is he from', 'origin'] },

  // ── Education ────────────────────────────────────────────────────────
  { id: 'edu-main', project: null, section: '#about', column: null, self: true,
    text: 'Ayush is pursuing a B.S. in Computer Science at Southwest Minnesota State University in Marshall, MN, with expected graduation in May 2028 and a 3.2/4.0 GPA.',
    keywords: ['education', 'study', 'studies', 'university', 'college', 'school', 'degree', 'major', 'graduate', 'graduation', 'when graduate', 'where does he study', 'southwest minnesota', 'gpa', 'grades'] },
  { id: 'edu-coursework', project: null, section: '#about', column: null, self: true,
    text: 'Relevant coursework includes Software Engineering, Database Management Systems, Computer Networking, Advanced UNIX Programming, Statistics, and R Programming.',
    keywords: ['coursework', 'courses', 'classes', 'what has he studied', 'curriculum', 'software engineering course', 'database course', 'r programming', 'statistics'] },

  // ── Languages + certification ───────────────────────────────────────
  { id: 'languages', project: null, section: '#about', column: null, self: true,
    text: 'Ayush speaks Nepali (native), English (fluent), Japanese (advanced), Hindi (advanced), Urdu (intermediate), and Spanish (basic).',
    keywords: ['spoken languages', 'what languages', 'speak', 'nepali', 'english', 'japanese', 'hindi', 'urdu', 'spanish', 'languages does he speak'] },
  { id: 'jlpt', project: null, section: '#about', column: null, self: true,
    text: 'Ayush holds the JLPT N3 (Japanese Language Proficiency Test) certification.',
    keywords: ['jlpt', 'japanese certification', 'japanese language certification', 'n3', 'language certification', 'japanese proficiency'] },

  // ── Technical skills ────────────────────────────────────────────────
  { id: 'skills-fullstack', project: null, section: '#work', column: null, self: true,
    text: 'Ayush has full-stack development experience: he has independently built and deployed production web platforms, covering frontend, backend, database, and deployment.',
    keywords: ['full-stack experience', 'full stack experience', 'does he have full stack', 'end to end', 'frontend and backend', 'can he build'] },
  { id: 'skills-languages', project: null, section: '#about', column: null, self: true,
    text: 'Ayush programs in Python, C, C++, Java, JavaScript, TypeScript, SQL, R, and Bash, and builds web UIs with HTML and CSS.',
    keywords: ['programming languages', 'technical skills', 'what languages does he code', 'python', 'java', 'c++', 'typescript', 'sql', 'skills', 'tech skills', 'what can he use'] },
  { id: 'skills-frameworks', project: null, section: '#about', column: null, self: true,
    text: 'Frameworks and libraries Ayush uses include React, Next.js, Node.js, Express.js, Vite, Tailwind CSS, and Spring Boot.',
    keywords: ['frameworks', 'react', 'next.js', 'nextjs', 'node', 'express', 'tailwind', 'spring boot', 'libraries', 'vite'] },
  { id: 'skills-data', project: null, section: '#about', column: null, self: true,
    text: 'For databases and backend, Ayush works with PostgreSQL, MySQL, SQLite, and Supabase.',
    keywords: ['database experience', 'databases', 'does he have database', 'postgresql', 'mysql', 'sqlite', 'supabase', 'sql database'] },
  { id: 'skills-tools', project: null, section: '#about', column: null, self: true,
    text: 'Ayush’s development tools include Git, GitHub, Docker, GitHub Actions, VS Code, and Linux/UNIX; he deploys with Vercel and Render.',
    keywords: ['docker', 'does he use docker', 'devops', 'ci/cd', 'github actions', 'git', 'tools', 'vs code', 'linux', 'unix', 'deployment', 'vercel', 'render'] },
  { id: 'skills-github-collab', project: null, section: '#experience', column: null, self: true,
    text: 'Ayush has GitHub collaboration and code-review experience, including the collaboration and review workflows he set up for teams at Codyza.',
    keywords: ['github collaboration', 'code review', 'collaboration experience', 'git workflow', 'teamwork github', 'pull request'] },

  // ── Experience: Codyza ──────────────────────────────────────────────
  { id: 'codyza-overview', project: null, section: '#experience', column: null, self: true,
    text: 'Ayush is the Founder of Codyza (May 2026–present), a volunteer, learning-focused technology community that helps aspiring developers gain practical experience through collaborative software development. He founded it to create an environment where people learn, build, collaborate, and grow together.',
    keywords: ['codyza', 'what is codyza', 'founder', 'did he found', 'community', 'learning community', 'do at codyza'] },
  { id: 'codyza-size', project: null, section: '#experience', column: null, self: true,
    text: 'Codyza has 98 members as of December 2026 (per codyza.com/about), organized into a five-person board and four teams, with project managers and team leads running recruitment and onboarding. It is a volunteer, learning-focused community — not a company, paid-internship provider, or revenue-generating business.',
    keywords: ['how large', 'how big', 'how many members', 'community size', 'size', 'members', 'how many people', 'grown', 'is codyza a company', 'codyza members', 'board', 'teams'] },
  { id: 'codyza-leadership', project: null, section: '#experience', column: null, self: true,
    text: 'As Founder, Ayush designed a 90-day learning program with project-based and bounty-based tracks, and built the member onboarding, dashboard, and activity-tracking tools. The community has logged 660+ volunteer hours and issued 17 certificates to date.',
    keywords: ['leadership', 'leadership experience', 'how does he lead', 'manage teams', 'teamwork', 'mentor', 'organize', 'project planning', 'responsibilities at codyza', '90-day program', 'bounty', 'volunteer hours', 'certificates'] },

  // ── Experience: YMCA ────────────────────────────────────────────────
  { id: 'ymca', project: null, section: '#experience', column: null, self: true,
    text: 'Ayush has been an unpaid Website & Marketing Intern at the YMCA in Marshall, MN since October 2026. He manages and updates the YMCA website daily, keeps its content accurate and current, supports website-related digital marketing, assists with website SEO, and helps maintain the organization’s online presence.',
    keywords: ['ymca', 'ymca intern', 'ymca internship', 'ymca role', 'at the ymca', 'do at the ymca', 'website intern', 'marketing intern', 'unpaid', 'paid', 'intern', 'internship', 'seo', 'when did his ymca', 'start', 'started', 'october'] },

  // ── Experience: American Red Cross ──────────────────────────────────
  { id: 'redcross', project: null, section: '#experience', column: null, self: true,
    text: 'With the American Red Cross in Southwest Minnesota (May 2026–present), Ayush supports disaster-response information, planning, communication, preparedness training, and operational coordination with volunteer teams.',
    keywords: ['red cross', 'american red cross', 'volunteer', 'disaster response', 'preparedness', 'do with the red cross'] },

  // ── NepalDisaster.com ───────────────────────────────────────────────
  { id: 'nd-overview', project: 'nepaldisaster', section: '#nepaldisaster', column: null, self: true,
    text: 'NepalDisaster.com is a live, actively maintained disaster-information platform that improves public access to disaster-related information in Nepal — alerts, flood information, emergency helplines, highway conditions, interactive geographical maps, and automated data pipelines, with bilingual access.',
    keywords: ['nepaldisaster', 'nepal disaster', 'disaster platform', 'flood', 'emergency', 'helpline', 'highway', 'what is nepaldisaster'] },
  { id: 'nd-attribution', project: 'nepaldisaster', section: '#nepaldisaster', column: null, self: true,
    text: 'NepalDisaster.com was created and is led by Prashant Subedi, who started it on 27 August 2026. Ashish Gaire joined in October 2026 and built the live monitoring and district warning features. Ayush is a contributor, not the creator or founder.',
    keywords: ['who created nepaldisaster', 'did he build nepaldisaster', 'sole creator', 'founder of nepaldisaster', 'alone', 'by himself', 'independently nepaldisaster', 'prashant'] },
  { id: 'nd-contrib', project: 'nepaldisaster', section: '#nepaldisaster', column: null, self: true,
    text: 'On NepalDisaster.com, Ayush is a software engineer and technical researcher: he helps guide product decisions, tests the platform, finds bugs, reviews live-data and alert behaviour, and writes technical documentation and research. He also supported the live-data pipeline, the flood-alert system and the bilingual interface. This matches the project’s own credits page.',
    keywords: ['contribute to nepaldisaster', 'contribution', 'what did he do', 'pipeline', 'flood alert', 'bilingual interface', 'his role'] },
  { id: 'nd-challenge', project: 'nepaldisaster', section: '#nepaldisaster', column: null, self: true,
    text: 'A main challenge for the team is keeping automated disaster data current and trustworthy. Ayush’s part is on the checking side: reviewing how live data and alerts behave and finding bugs before people rely on them.',
    keywords: ['challenge nepaldisaster', 'hardest', 'live information', 'how does it handle live', 'data pipeline challenge', 'real time', 'up to date'] },
  { id: 'nd-status', project: 'nepaldisaster', section: '#nepaldisaster', column: null, self: true,
    text: 'NepalDisaster.com is live and actively maintained; the repository is private; it has no awards to date. It drew more than 2,000 visitors during Nepal’s 2026 flood response.',
    keywords: ['status nepaldisaster', 'is it live', 'repository', 'repo', 'github nepaldisaster', 'awards', 'visitors', 'traffic', 'how many people used it', 'how many visitors'] },
  { id: 'nd-tech', project: 'nepaldisaster', section: '#nepaldisaster', column: null, self: true,
    text: 'NepalDisaster.com is built with JavaScript, live data pipelines and service workers. Ayush’s work there is testing, review, product decisions and documentation rather than building the core pipeline.',
    keywords: ['tech stack nepaldisaster', 'technologies nepaldisaster', 'what technologies', 'javascript', 'service workers', 'live data pipelines', 'built with'] },
  { id: 'nd-frontend', project: 'nepaldisaster', section: '#nepaldisaster', column: 'Frontend', self: true,
    text: 'Supported the bilingual Nepali/English interface and tested how it behaves.', keywords: ['frontend', 'interface', 'ui'] },
  { id: 'nd-backend', project: 'nepaldisaster', section: '#nepaldisaster', column: 'Backend', self: true,
    text: 'Supported the live-data pipeline and flood-alert system by reviewing how they behave and reporting bugs.', keywords: ['backend', 'pipeline', 'alert'] },
  { id: 'nd-data', project: 'nepaldisaster', section: '#nepaldisaster', column: 'Data', self: true,
    text: 'Reviews live-data and alert behaviour so disaster data shown on the site is current and correct.', keywords: ['data', 'live data', 'pipeline'] },
  { id: 'nd-bilingual', project: 'nepaldisaster', section: '#nepaldisaster', column: 'Bilingual', self: true,
    text: 'Supported the bilingual Nepali/English interface.', keywords: ['bilingual', 'nepali', 'english', 'language'] },
  { id: 'nd-team', project: 'nepaldisaster', section: '#nepaldisaster', column: 'Teamwork', self: false,
    text: 'Built collaboratively — Ayush contributed as part of the team led by creator Prashant Subedi.', keywords: ['team', 'collaborate', 'teamwork'] },

  // ── Namaste Kalika ──────────────────────────────────────────────────
  { id: 'nk-overview', project: 'namaste-kalika', section: '#namaste-kalika', column: null, self: true,
    text: 'Namaste Kalika (in Miyazaki) and Bhawana (in Kanoya) are two restaurants in Japan that Ayush built and maintains on one live, bilingual Japanese/English platform — covering menu management, daily curry updates, restaurant information, administrative management, mobile-friendly interfaces, and QR-based daily-curry publishing.',
    keywords: ['namaste', 'kalika', 'bhawana', 'restaurant', 'japan', 'what is namaste', 'menu', 'kanoya', 'miyazaki'] },
  { id: 'nk-independent', project: 'namaste-kalika', section: '#namaste-kalika', column: null, self: true,
    text: 'Ayush independently built the entire platform and its management system for both restaurants, Namaste Kalika and Bhawana — he is the sole developer.',
    keywords: ['independently', 'build namaste', 'built it alone', 'sole developer', 'by himself', 'personally build', 'who built namaste', 'did he build it alone'] },
  { id: 'nk-curry', project: 'namaste-kalika', section: '#namaste-kalika', column: null, self: true,
    text: 'The key technical challenge was making daily menu updates faster for restaurant staff. Instead of logging into a management interface, staff in Kanoya and Miyazaki scan a restaurant-specific QR code on their phone, select a previous curry or add a new one, and publish the daily menu without the traditional login — while appropriate publishing restrictions stay in place.',
    keywords: ['curry', 'daily curry', 'qr', 'qr code', 'publish', 'how do staff', 'how does the qr', 'scan', 'phone', 'use it', 'challenge', 'hardest', 'how did he solve', 'workflow'] },
  { id: 'nk-tech', project: 'namaste-kalika', section: '#namaste-kalika', column: null, self: true,
    text: 'Namaste Kalika is built with Next.js, TypeScript, Supabase, PostgreSQL, and Vercel.',
    keywords: ['technology', 'technologies', 'tech', 'stack', 'built with', 'next.js', 'typescript', 'supabase', 'postgresql', 'vercel', 'what technologies'] },
  { id: 'nk-admin', project: 'namaste-kalika', section: '#namaste-kalika', column: null, self: true,
    text: 'The platform includes secure administrative management for menus, sales, staff access, and operations — with authentication, role-based authorization, Row Level Security (RLS), audit logging, and protected workflows — kept separate from the no-login QR daily-curry flow.',
    keywords: ['admin', 'administration', 'management', 'secure', 'security', 'authentication', 'authorization', 'rls', 'row level security', 'audit', 'login', 'restrictions', 'role-based'] },
  { id: 'nk-locations', project: 'namaste-kalika', section: '#namaste-kalika', column: null, self: true,
    text: 'The platform serves two restaurants in Japan: Namaste Kalika in Miyazaki and Bhawana in Kanoya. The repository is private, and the project began in 2026.',
    keywords: ['how many locations', 'locations', 'two restaurants', 'kanoya', 'miyazaki', 'bhawana', 'repository', 'repo', 'private', 'when did it start'] },
  { id: 'nk-frontend', project: 'namaste-kalika', section: '#namaste-kalika', column: 'Frontend', self: true,
    text: 'Built the bilingual, mobile-friendly frontend and user interfaces.', keywords: ['frontend', 'responsive', 'ux', 'ui', 'mobile'] },
  { id: 'nk-backend', project: 'namaste-kalika', section: '#namaste-kalika', column: 'Backend', self: true,
    text: 'Built the backend workflows for menus, sales, staff access, and administration — with authentication, role-based authorization, Row Level Security, audit logging, protected workflows, database migrations, and the QR daily-curry publishing flow.', keywords: ['backend', 'admin', 'workflows', 'rls', 'audit', 'authentication', 'migrations'] },
  { id: 'nk-data', project: 'namaste-kalika', section: '#namaste-kalika', column: 'Data', self: true,
    text: 'Used PostgreSQL via Supabase for menus, restaurant data, and management.', keywords: ['data', 'postgresql', 'database', 'supabase'] },
  { id: 'nk-bilingual', project: 'namaste-kalika', section: '#namaste-kalika', column: 'Bilingual', self: true,
    text: 'Built the bilingual Japanese/English content and interface.', keywords: ['bilingual', 'japanese', 'english', 'language'] },

  // ── NepalBuddy.com ──────────────────────────────────────────────────
  { id: 'nb-overview', project: 'nepalbuddy', section: '#nepalbuddy', column: null, self: true,
    text: 'NepalBuddy.com is a live travel-planning platform that helps travelers explore Nepal. On Dec 24, 2026 the live site listed 122 places and 47 journeys, each on a map, with a trip-length filter, activities (trekking, rafting, paragliding and more), hotels, trek agencies, traveller and safety information, and a “Plan My Trip” planner. It is live with ongoing improvements.',
    keywords: ['nepalbuddy', 'travel', 'trek', 'trekking', 'itinerary', 'trip planner', 'destination', 'is nepalbuddy live', 'hotels', 'activities', 'plan my trip', 'destinations', 'provinces', 'how many'] },
  { id: 'nb-team', project: 'nepalbuddy', section: '#nepalbuddy', column: 'Teamwork', self: true,
    text: 'Ayush is the primary developer on NepalBuddy — 201 of 219 commits on the main branch are his (counted Dec 24, 2026), built with a small Codyza team.',
    keywords: ['did he build nepalbuddy', 'team', 'with a team', 'sole developer', 'alone', 'who built nepalbuddy', 'ownership', 'collaborate', 'primary developer', 'commits', 'how many commits'] },
  { id: 'nb-frontend', project: 'nepalbuddy', section: '#nepalbuddy', column: 'Frontend', self: true,
    text: 'Built destination search and categorization, a responsive interface, destination guides, day-by-day itineraries, a trip-length filter, activities, hotels, and a trip planner.',
    keywords: ['frontend', 'guides', 'itineraries', 'planner', 'features', 'hotels', 'activities', 'search', 'responsive'] },
  { id: 'nb-backend', project: 'nepalbuddy', section: '#nepalbuddy', column: 'Backend', self: true,
    text: 'Built the backend data model, fixed Supabase Row Level Security performance warnings, and added missing foreign-key indexes.',
    keywords: ['backend', 'data model', 'rls', 'row level security', 'performance', 'foreign key', 'indexes', 'database', 'optimization'] },
  { id: 'nb-tech', project: 'nepalbuddy', section: '#nepalbuddy', column: null, self: true,
    text: 'NepalBuddy is built with React, TypeScript, Supabase, PostgreSQL, and Vercel.',
    keywords: ['technology nepalbuddy', 'tech stack nepalbuddy', 'what technologies', 'built with', 'react', 'typescript', 'what did he build on nepalbuddy'] },

  // ── FORESIGHT ───────────────────────────────────────────────────────
  { id: 'fs-overview', project: 'foresight', section: '#foresight', column: null, self: false,
    text: 'FORESIGHT is an AI-powered workforce-readiness and skills-intelligence platform that helps organizations identify workforce skill gaps, employee dependency risks, operational readiness, and potential financial impacts.',
    keywords: ['foresight', 'what is foresight', 'workforce', 'skills intelligence', 'skill gap', 'prototype'] },
  { id: 'fs-features', project: 'foresight', section: '#foresight', column: null, self: false,
    text: 'FORESIGHT includes workforce-readiness calculations, employee-departure simulations, financial-risk analysis, AI-powered employee skill assessments, personalized 30/60/90-day development plans, CSV/Excel employee-data imports, human approval of AI-generated recommendations, and automated calculation-engine testing.',
    keywords: ['foresight features', 'what can foresight do', 'capabilities', 'simulation', 'financial risk', 'skill assessment', 'development plans', 'what does foresight do'] },
  { id: 'fs-contrib', project: 'foresight', section: '#foresight', column: null, self: false,
    text: 'FORESIGHT was built by a four-person team at Southwest MN Hacks 2026, where it placed 3rd. Ayush’s specific contribution to the codebase isn’t separately documented — reach out to him directly for details.',
    keywords: ['contribute to foresight', 'his role in foresight', 'what did he do foresight', 'frontend backend foresight', 'did he build foresight alone', 'team', 'four person'] },
  { id: 'fs-tech', project: 'foresight', section: '#foresight', column: null, self: false,
    text: 'FORESIGHT’s technology stack includes JavaScript, HTML/CSS, Python, FastAPI, the Google Gemini API, Vercel, and GitHub CI/CD.',
    keywords: ['foresight technology', 'foresight tech stack', 'technologies foresight', 'what technologies were used', 'fastapi', 'gemini', 'python foresight', 'built with foresight'] },
  { id: 'fs-award', project: 'foresight', section: '#foresight', column: null, self: false,
    text: 'FORESIGHT earned 3rd place at Southwest MN Hacks 2026, built by a four-person team.',
    keywords: ['hackathon', 'southwest mn hacks', 'third place', '3rd place', 'award', 'win', 'won', 'has he won'] },
  { id: 'fs-frontend', project: 'foresight', section: '#foresight', column: 'Frontend', self: false,
    text: 'The team built FORESIGHT’s frontend in vanilla JavaScript, HTML and CSS. Ayush’s individual part of it isn’t separately documented.', keywords: ['frontend', 'ui', 'interface'] },
  { id: 'fs-backend', project: 'foresight', section: '#foresight', column: 'Backend', self: false,
    text: 'The team built FORESIGHT’s backend with Python, FastAPI and the Gemini API. Ayush’s individual part of it isn’t separately documented.', keywords: ['backend', 'api', 'fastapi', 'gemini'] },
  { id: 'fs-data', project: 'foresight', section: '#foresight', column: 'Data', self: false,
    text: 'The team built the analytics and calculation engine (workforce readiness, simulations, financial risk).', keywords: ['data', 'analytics', 'calculation', 'simulation'] },
  { id: 'fs-team', project: 'foresight', section: '#foresight', column: 'Teamwork', self: false,
    text: 'Built by a four-person team in a hackathon.', keywords: ['team', 'teamwork', 'four-person', 'hackathon'] },

  // ── Achievements / certifications ───────────────────────────────────
  { id: 'ach-canoe', project: null, section: '#recognition', column: null, self: true,
    text: 'Outside class and projects, Ayush took first place at the prefectural level in canoeing in Kagoshima, Japan, and competed at national-level events there.',
    keywords: ['canoe', 'canoeing', 'kagoshima', 'sport', 'first place canoe', 'athlete', 'competition japan', 'national', 'fun', 'hobby', 'hobbies', 'his hobbies', 'any hobbies', 'free time', 'spare time', 'outside of work', 'outside of code', 'outside of coding', 'personal interests', 'for fun'] },
  { id: 'ach-speech', project: null, section: '#recognition', column: null, self: true,
    text: 'Outside class and projects, Ayush also took part in Japanese speech competitions while living in Japan.',
    keywords: ['speech', 'speech competition', 'japanese speech', 'public speaking', 'fun', 'hobby', 'hobbies', 'free time', 'outside of work', 'outside of code'] },
  { id: 'ach-certs', project: null, section: '#about', column: null, self: true,
    text: 'Ayush’s certification is the JLPT N3 (Japanese). He does not currently have additional technical certifications to list.',
    keywords: ['certifications', 'certificates', 'any certification', 'does he have certifications', 'certified'] },

  // ── Career / availability ───────────────────────────────────────────
  { id: 'career', project: null, section: '#contact', column: null, self: true,
    text: 'Ayush is seeking a Summer 2027 internship — Software Engineering, Full-Stack, Frontend, Backend, Web Developer, or IT Intern roles. He is available for Summer 2027, open to relocation anywhere in the United States, and primarily interested in full-stack development and software engineering.',
    keywords: ['internship', 'looking for', 'seeking', 'job', 'hire', 'available', 'availability', 'when is he available', 'relocation', 'relocate', 'what role', 'type of internship', 'summer 2027', 'open to'] },

  // ── Work authorization (surfaced only when a recruiter asks) ─────────
  { id: 'workauth', project: null, section: '#contact', column: null, self: true,
    text: 'Ayush is an F-1 international student. Employment through CPT or OPT is subject to applicable authorization requirements. He does not claim unrestricted U.S. work authorization or existing CPT/OPT authorization — it’s best to confirm specifics with him directly.',
    keywords: ['work authorization', 'authorized to work', 'visa', 'sponsorship', 'sponsor', 'cpt', 'opt', 'f-1', 'f1', 'international student', 'need sponsorship', 'eligible to work'] },

  // ── Contact / links ─────────────────────────────────────────────────
  { id: 'contact', project: null, section: '#contact', column: null, self: true,
    text: 'The best way to reach Ayush is by email at aayushgairay143@gmail.com.',
    keywords: ['contact', 'email', 'reach', 'get in touch', 'how can i contact', 'how to contact', 'say hi'] },
  { id: 'links-github', project: null, section: '#contact', column: null, self: true,
    text: 'Ayush’s GitHub is github.com/ayushgaire.',
    keywords: ['github', 'where is his github', 'find his github', 'code', 'repositories', 'repos'] },
  { id: 'links-linkedin', project: null, section: '#contact', column: null, self: true,
    text: 'Ayush’s LinkedIn is linkedin.com/in/ayush-gaire-131612345.',
    keywords: ['linkedin', 'where is his linkedin', 'find his linkedin', 'connect', 'professional profile'] },
]

// ── tiny shared helpers (safe for both browser and server) ───────────
export function factById(id) {
  return FACTS.find((f) => f.id === id) || null
}
export function cellFacts(slug, column) {
  return FACTS.filter((f) => f.project === slug && f.column === column)
}
export function cellHasEvidence(slug, column) {
  return cellFacts(slug, column).length > 0
}
