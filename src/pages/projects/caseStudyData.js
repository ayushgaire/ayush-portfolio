// Case-study copy for the four primary projects.
// Only facts supported by the brief and current résumé are used here.
// Where specific technical details are not confirmed, sections stay general
// rather than fabricating specifics (user counts, metrics, government ties,
// award accuracy, lives saved, etc.).

export const CASE_STUDIES = {
    nepaldisaster: {
        metaDescription:
            'NepalDisaster.com — a real-time disaster information platform for Nepal with a flood-alert pipeline and a bilingual Nepali/English interface. Case study by Ayush Gaire.',
        overview:
            'A disaster information platform for Nepal, built by a small team. It brings flood and emergency information into one bilingual Nepali/English interface, with a live-data pipeline behind its flood alerts.',
        timeframe: null,
        sections: [
            {
                title: 'Problem',
                body:
                    'Flood and disaster information in Nepal is scattered across sources, often in English only, and difficult to act on in time. The goal was to bring reliable information and alerts into one place that works for Nepali and English readers.',
            },
            {
                title: 'What was built',
                body: [
                    'A public web platform that surfaces disaster and flood information for Nepal.',
                    'A live-data pipeline that ingests source data and powers flood-alert functionality.',
                    'A bilingual Nepali / English interface across the site.',
                ],
            },
            {
                title: 'My role',
                body:
                    'Software engineer and technical researcher on the team, not the creator. NepalDisaster.com was created and is led by Prashant Subedi. The project’s credits page describes my part: I help guide product decisions and test the platform.',
            },
            {
                title: 'What I contributed',
                body: [
                    'Testing the platform and finding bugs before people rely on it.',
                    'Reviewing how live data and alerts behave.',
                    'Technical documentation and research writing.',
                    'Support on the live-data pipeline, the flood-alert system and the bilingual Nepali/English interface.',
                ],
            },
            {
                title: 'Bilingual UX',
                body:
                    'The site is designed around parallel Nepali and English content rather than treating one as a translation of the other. Alerts, headlines, and navigation are usable in either language without switching mental model.',
            },
            {
                title: 'Challenges the team works on',
                body: [
                    'Keeping the live-data pipeline reliable without hiding real gaps in source data.',
                    'Making the bilingual interface feel equal in weight rather than one language layered on top of the other.',
                ],
            },
            {
                title: 'Current state',
                body:
                    'The platform is in continued development and drew more than 2,000 visitors during Nepal\u2019s 2026 flood response. I\u2019m not claiming lives saved or official emergency authority — this is a public-service web application, not an official alerting system.',
            },
        ],
    },

    'namaste-kalika': {
        figures: [
            {
                src: '/projects/namaste-kalika-bilingual.jpg',
                alt: 'The Miyazaki branch home page on a phone, in Japanese on the left and English on the right.',
                labels: ['日本語 · /miyazaki/', 'English · /en/miyazaki/'],
                caption: 'Same page, both languages. Each is written for its reader, not translated from the other. Live site, Dec 24, 2026.',
            },
        ],
        metaDescription:
            'Namaste Kalika — a production bilingual Japanese/English restaurant operations platform supporting two locations in Japan. Case study by Ayush Gaire.',
        overview:
            'A production bilingual Japanese / English platform supporting two restaurant locations in Japan — Kanoya and Miyazaki — covering menus, daily curry updates, restaurant information, and administration, with mobile-friendly interfaces. Built independently.',
        timeframe: null,
        sections: [
            {
                title: 'Problem',
                body:
                    'A two-location restaurant group in Japan needed a bilingual web presence that could also handle real operational work — menu management, daily curry updates, and administration — rather than a static marketing site.',
            },
            {
                title: 'What was built',
                body: [
                    'A bilingual Japanese / English production platform.',
                    'Restaurant menu management, sales, and daily curry updates.',
                    'Backend workflows with authentication, role-based authorization, Row Level Security, and audit logging on protected workflows.',
                    'Database migrations, menu/data imports, and automated validation and testing.',
                    'Mobile-friendly interfaces and QR-based daily-curry publishing.',
                ],
            },
            {
                title: 'My role',
                body:
                    'I independently built the entire website and its management system, and continue to maintain it end to end — frontend, backend, data, and deployment.',
            },
            {
                title: 'Technical challenge — QR daily curry',
                body:
                    'The key challenge was making daily menu updates faster for restaurant staff. The previous workflow required logging into a management interface. The improved workflow lets staff scan a restaurant-specific QR code on their phone, select a previous curry or add a new one, and publish the daily menu without the traditional login — while appropriate publishing restrictions stay in place.',
            },
            {
                title: 'Technology',
                body:
                    'Next.js and TypeScript on the frontend and server, PostgreSQL via Supabase for data, and Vercel for deployment.',
            },
            {
                title: 'Current state',
                body:
                    'Live and actively maintained across both locations; the repository is private; the project began in 2026.',
            },
        ],
    },

    nepalbuddy: {
        figures: [
            {
                src: '/projects/nepalbuddy-pair.jpg',
                alt: 'NepalBuddy on a phone: the home page journey finder on the left and the list of 122 places on the right.',
                labels: ['Home · find a journey by days and interests', 'Places · 122 on the map'],
                caption: 'Live site on a phone, Dec 24, 2026.',
            },
        ],
        metaDescription:
            'NepalBuddy.com — an independent Nepal travel guide with places, journeys, stays, routes and permits on one map. Case study by Ayush Gaire, primary developer.',
        overview:
            'An independent travel guide for Nepal, meant to take a visitor from landing to leaving. It is not a booking platform and takes no commissions. I am the primary developer and build it with a small Codyza team.',
        timeframe: null,
        sections: [
            {
                title: 'Goal',
                body:
                    'Help visitors from abroad choose Nepal and plan the whole trip in one place, starting from how many days they have.',
            },
            {
                title: 'What the site does',
                body: [
                    'On Dec 24, 2026 it listed 122 places and 47 journeys, each on a map.',
                    'A journey finder filters by trip length, interests and month.',
                    'Getting-around notes, stays, permits and safety information for each step of a trip.',
                ],
            },
            {
                title: 'My role',
                body:
                    'Primary developer. 201 of the 219 commits on the main branch are mine (counted Dec 24, 2026). The rest of the team is a small group from Codyza.',
            },
            {
                title: 'What I built',
                body: [
                    'Destination search and categorisation, destination guides and day-by-day itineraries.',
                    'The trip-length filter and the trip planner.',
                    'The backend data model.',
                    'Fixes for Supabase row-level security performance warnings, and the missing foreign-key indexes.',
                ],
            },
            {
                title: 'Current state',
                body: 'Live at nepalbuddy.com, with ongoing improvements.',
            },
        ],
    },

    foresight: {
        metaDescription:
            'FORESIGHT — 3rd Place at Southwest MN Hacks 2026. An AI-powered workforce-readiness platform built by a four-person team. Case study by Ayush Gaire.',
        overview:
            'An AI-powered workforce-readiness and skills-intelligence platform that helps organizations identify skill gaps, employee dependency risks, operational readiness, and potential financial impacts.',
        timeframe: 'Southwest MN Hacks 2026',
        sections: [
            {
                title: 'Team result',
                body:
                    'FORESIGHT earned 3rd place at Southwest MN Hacks 2026, built by a four-person team.',
            },
            {
                title: 'What the project is',
                body:
                    'An AI-powered workforce-readiness platform. Features include workforce-readiness calculations, employee-departure simulations, financial-risk analysis, AI-powered skill assessments, personalized 30/60/90-day development plans, CSV/Excel employee-data imports, human approval of AI-generated recommendations, and automated calculation-engine testing.',
            },
            {
                title: 'Role and attribution',
                body:
                    'A four-person team built and presented FORESIGHT together and earned 3rd place. My specific contribution to the codebase isn’t separately documented.',
            },
            {
                title: 'Technology',
                body:
                    'FORESIGHT’s stack includes JavaScript, HTML/CSS, Python, FastAPI, the Google Gemini API, Vercel, and GitHub CI/CD.',
            },
            {
                title: 'Takeaway',
                body:
                    'The strongest lesson from FORESIGHT was shipping a usable, demonstrable product under hackathon time pressure with a four-person team — scoping cuts hard, pairing on integration, and keeping the demo path reliable.',
            },
        ],
    },

    farmfix: {
        metaDescription:
            'FarmFix — a full-stack agricultural equipment platform for tracking maintenance, repairs, and service records. Case study by Ayush Gaire.',
        overview:
            'A full-stack platform for tracking farm equipment, maintenance schedules, repair histories, and service records. Inspired by my four years studying agriculture in Japan, where critical knowledge lived in notebooks and memory.',
        timeframe: null,
        sections: [
            {
                title: 'Problem',
                body:
                    'Farms carry a lot of institutional memory — which machine was serviced, when, by whom, what broke, what was replaced. In practice this lives in notebooks, receipts, and heads. When it moves, the knowledge leaves with it.',
            },
            {
                title: 'What was built',
                body: [
                    'Equipment records and asset tracking.',
                    'Maintenance schedules with reminders.',
                    'Repair histories and service records.',
                    'Role-based access and protected routes.',
                    'Dashboards and reusable components across workflows.',
                ],
            },
            {
                title: 'My role',
                body:
                    'Full-stack build. I designed the data model, built the frontend workflows, implemented authentication and protected routes, and wired up CRUD operations against PostgreSQL.',
            },
            {
                title: 'Technology',
                body:
                    'Next.js / React / TypeScript on the frontend. Supabase + PostgreSQL for data, auth, and authorization. Tailwind CSS for the UI. Deployed on Vercel.',
            },
            {
                title: 'Technical decisions',
                body: [
                    'PostgreSQL + Supabase to get first-class relational data and row-level authorization, instead of rebuilding permissions in app code.',
                    'Server-rendered Next.js pages so operators on slow connections still see data quickly.',
                    'A small reusable component set — forms, tables, dashboards — so new equipment categories add without rebuilding UI.',
                ],
            },
            {
                title: 'Current state',
                body:
                    'Deployed and iterating. The focus is on operator-friendly workflows and reminders that are actually useful on a day-to-day basis.',
            },
        ],
    },
}
