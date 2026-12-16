// Embedded fallback copy used ONLY if opened directly via file:// where browsers block fetch('data/portals.json').
        // On GitHub Pages / live web / local HTTP server, data/portals.json is always fetched as the single source of truth.
        const FALLBACK_PORTALS = {
  "science-bees": {
    "id": "science-bees",
    "number": "01",
    "group": "software",
    "groupLabel": "Software System",
    "category": "EdTech & Operations",
    "title": "Science Bees Platform",
    "subtitle": "Multi-Portal Tutoring & Operations Ecosystem",
    "organization": "Khula Makhubo & Sons t/a Science Bees",
    "role": "Operations Manager & Lead Architect",
    "period": "2026 – Present",
    "location": "Johannesburg, South Africa",
    "cover": "assets/portals/science-bees/cover.jpg",
    "doorBadgeLeft": "EdTech",
    "doorBadgeRight": ".NET 10",
    "doorYear": "2026",
    "summary": "Architected and built a multi-portal tutoring operations platform powering High School and University divisions, combining a .NET 10 Clean Architecture API, a React Feature-Sliced Design (FSD) frontend, POPIA security controls, and automated billing and scheduling workflows.",
    "stack": [
      ".NET 10",
      "React (FSD)",
      "PostgreSQL / Supabase",
      "AES-256-GCM",
      "Argon2id",
      "Cloudflare Turnstile"
    ],
    "highlights": [
      "AES-256-GCM field-level encryption for sensitive onboarding & EFT records",
      "Clash-free Google Meet room auto-assignment pool & 24-hour session delivery audit",
      "S1, S2, and Full-Year university module rollover with tokenized renewal flows"
    ],
    "entries": [
      {
        "date": "2026-10",
        "title": "Governance Charters & 2027 Operating Model",
        "source": "Khula Makhubo & Sons · LaTeX Role Charters & Business Plan",
        "image": "assets/portals/science-bees/01-2026-10-charters.jpg",
        "story": "Authored five formal LaTeX role charters defining governance across Operations, Academics, Marketing, Finance, and Tutor Social & Welfare, establishing the R250 per-subject model and independent contractor commission structure before building the production platform."
      },
      {
        "date": "2026-11",
        "title": "Student Registration, Invoices & Semester Rollover",
        "source": "Science Bees Web · Public Enrollment & Academic Catalog",
        "image": "assets/portals/science-bees/02-2026-11-registration.jpg",
        "story": "Built the public High School and University enrollment engine with automated PDF invoice generation, S1/S2/Full-Year module lifecycle tracking, and tokenized renewal links so returning university students seamlessly continue full-year modules."
      },
      {
        "date": "2026-12",
        "title": "FSD Refactor, Bot Shield & End-to-End Verification",
        "source": "Science Bees Web & API · Playwright Verification Suite",
        "image": "assets/portals/science-bees/03-2026-12-fsd-verification.jpg",
        "story": "Refactored the React application into Feature-Sliced Design (FSD) with isolated vertical portal branches (student, tutor, director) and verified Turnstile + honeypot bot protection, mandatory first-login password resets, and encrypted banking workflows via Playwright."
      }
    ]
  },
  "assetpro": {
    "id": "assetpro",
    "number": "02",
    "group": "software",
    "groupLabel": "Software System",
    "category": "Enterprise IT Management",
    "title": "AssetPro Suite",
    "subtitle": "Full-Stack Hardware Lifecycle & QR Audit Platform",
    "organization": "University of Johannesburg · Team25 (SparkNodes)",
    "role": "Full-Stack Developer & Database Integration",
    "period": "2026",
    "location": "Johannesburg, South Africa",
    "cover": "assets/portals/assetpro/cover.jpg",
    "coverFit": "contain",
    "doorBadgeLeft": "IT Assets",
    "doorBadgeRight": "Docker",
    "doorYear": "2026",
    "summary": "A desktop and mobile IT asset management application engineered with Team SparkNodes. Connects a React frontend and ASP.NET Core Web API to a containerized SQL Server 2022 database for purchase order reconciliation, custody tracking, and QR-based field audits.",
    "stack": [
      "ASP.NET Core",
      "React",
      "SQL Server 2022",
      "Docker Compose",
      "QR Verification"
    ],
    "highlights": [
      "End-to-end hardware custody tracking from purchase order to decommission",
      "Mobile QR code scanning for rapid on-site asset verification and incident reporting",
      "Reproducible multi-container orchestration via Docker Compose"
    ],
    "entries": [
      {
        "date": "2026-08",
        "title": "Relational Database Schema & Containerized SQL Server",
        "source": "ACSSE Third-Year Project · Team25-API & Docker Stack",
        "image": "assets/portals/assetpro/01-2026-08-docker-sql.jpg",
        "story": "Containerized SQL Server 2022 alongside the ASP.NET Core API using Docker Compose so the entire engineering team ran identical schemas, migrations, and seed data across development environments."
      },
      {
        "date": "2026-09",
        "title": "QR Asset Verification & Incident Dashboard",
        "source": "AssetPro Web & Mobile Client · Team25-Main",
        "image": "assets/portals/assetpro/02-2026-09-qr-dashboard.jpg",
        "story": "Delivered responsive dashboards for IT administrators and field technicians to scan asset tags, reconcile inventory counts against purchase orders, and log maintenance incidents in real time."
      }
    ]
  },
  "inmove": {
    "id": "inmove",
    "number": "03",
    "group": "software",
    "groupLabel": "Software System",
    "category": "Campus Commerce",
    "title": "inMove Marketplace",
    "subtitle": "Verified Student-to-Student Commerce Ecosystem",
    "organization": "Self-Initiated Collaborative Venture",
    "role": "Co-Developer & Backend / Data Designer",
    "period": "2024 – 2025",
    "location": "Johannesburg, South Africa",
    "cover": "assets/portals/inmove/cover.jpg",
    "doorBadgeLeft": "Commerce",
    "doorBadgeRight": "Supabase",
    "doorYear": "2025",
    "summary": "A peer-to-peer student marketplace built to eliminate off-campus classifieds fraud by gating listings and buyer messaging behind verified South African university email domains on Supabase and Node.js.",
    "stack": [
      "Supabase",
      "PostgreSQL",
      "Node.js",
      "JavaScript",
      "Domain Verification"
    ],
    "highlights": [
      "University domain verification middleware restricting accounts to verified students",
      "Structured relational listings, categories, and seller profiles on Supabase",
      "Clean responsive storefront designed for campus mobile browsing"
    ],
    "entries": [
      {
        "date": "2024-11",
        "title": "Campus Domain Trust Middleware & Schema",
        "source": "inMove Core API · Authentication & Listings Prototype",
        "image": "assets/portals/inmove/01-2024-11-domain-auth.jpg",
        "story": "Designed the institutional email guard and relational listings schema so only verified university students could publish textbooks, electronics, and residence essentials."
      },
      {
        "date": "2025-04",
        "title": "Marketplace UI & Supabase Migration",
        "source": "inMove Web · Product Discovery & Listing Cards",
        "image": "assets/portals/inmove/02-2025-04-storefront.jpg",
        "story": "Iterated on the responsive storefront layout and migrated persistence to Supabase PostgreSQL for reliable search filtering and listing management."
      }
    ]
  },
  "richmond-life": {
    "id": "richmond-life",
    "number": "04",
    "group": "proof",
    "groupLabel": "Past Work Proof",
    "category": "Student Leadership & Operations",
    "title": "Richmond Life",
    "subtitle": "Student Life Intern — Events, Intake & Community",
    "organization": "The Richmond Student Accommodation (Auckland Park)",
    "role": "Student Life Intern",
    "period": "Oct 2024 – 2026",
    "location": "Auckland Park, Johannesburg",
    "cover": "assets/portals/richmond-life/cover.jpg",
    "doorBadgeLeft": "Leadership",
    "doorBadgeRight": "500+ Residents",
    "doorYear": "2024–26",
    "summary": "Acted as primary liaison between residence management and 500+ university residents, planning and executing 10+ social and academic integration events alongside January–February student intake marketing campaigns in 2025 and 2026.",
    "stack": [
      "Stakeholder Liaison",
      "Event Operations",
      "Intake Marketing",
      "Budget Tracking",
      "Crisis Mediation"
    ],
    "highlights": [
      "Coordinated 10+ large-scale resident community and academic support initiatives",
      "Executed high-volume Jan/Feb student intake campaigns across 2025 and 2026",
      "Balanced event budgets, vendor logistics, and resident well-being reporting"
    ],
    "entries": [
      {
        "date": "2025-02",
        "title": "2025 Student Intake & Welcome Campaign",
        "source": "Richmond Life · Auckland Park Residence Intake",
        "image": "assets/portals/richmond-life/01-2025-02-intake-campaign.jpg",
        "story": "Led on-ground student intake marketing and orientation touchpoints welcoming incoming university residents and guiding families through onboarding."
      },
      {
        "date": "2025-05",
        "title": "Student Community Events & Logistics",
        "source": "Richmond Life · Resident Engagement Programme",
        "image": "assets/portals/richmond-life/02-2025-05-community-event.jpg",
        "story": "Coordinated registrations, sound and DJ logistics, vendor timelines, and budget controls for flagship student community gatherings."
      },
      {
        "date": "2026-02",
        "title": "2026 Intake Operations & Handover",
        "source": "Richmond Life · 2026 Academic Year Launch",
        "image": "assets/portals/richmond-life/03-2026-02-intake-2026.jpg",
        "story": "Executed the 2026 student intake campaign and strengthened resident-to-management feedback loops across the residence."
      }
    ],
    "gallery": [
      {
        "src": "assets/portals/richmond-life/IMG-20240915-WA0050.jpg",
        "date": "2024-09-15"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20240915-WA0079.jpg",
        "date": "2024-09-15"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20241017-WA0089.jpg",
        "date": "2024-10-17"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20250329-WA0050.jpg",
        "date": "2025-03-29"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20250414-WA0064.jpg",
        "date": "2025-04-14"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20250816-WA0035.jpg",
        "date": "2025-08-16"
      },
      {
        "src": "assets/portals/richmond-life/20250823_153712.jpg",
        "date": "2025-08-23"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20250913-WA0080.jpg",
        "date": "2025-09-13"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20251003-WA0052.jpg",
        "date": "2025-10-03"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20251021-WA0184.jpg",
        "date": "2025-10-21"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20260217-WA0061.jpg",
        "date": "2026-02-17"
      },
      {
        "src": "assets/portals/richmond-life/VID-20260307-WA0028.mp4",
        "date": "2026-03-07"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20260320-WA0088.jpg",
        "date": "2026-03-20"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20260407-WA0041.jpg",
        "date": "2026-04-07"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20260520-WA0034.jpg",
        "date": "2026-05-20"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20260716-WA0046.jpg",
        "date": "2026-07-16"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20260831-WA0014.jpg",
        "date": "2026-08-31"
      },
      {
        "src": "assets/portals/richmond-life/IMG-20260911-WA0058.jpg",
        "date": "2026-09-11"
      }
    ]
  },
  "uihd-branding": {
    "id": "uihd-branding",
    "number": "05",
    "group": "proof",
    "groupLabel": "Past Work Proof",
    "category": "Brand Strategy & Digital Marketing",
    "title": "UIHD Branding",
    "subtitle": "Head of Marketing & Branding — Campaigns & Identity",
    "organization": "UIHD",
    "role": "Marketing & Branding Assistant",
    "period": "2026",
    "location": "Johannesburg, South Africa",
    "cover": "assets/portals/uihd-branding/cover.jpg",
    "coverFit": "contain",
    "doorBadgeLeft": "Branding",
    "doorBadgeRight": "Campaigns",
    "doorYear": "2026",
    "summary": "Spearheaded visual brand positioning and managed end-to-end digital marketing campaign lifecycles, translating organizational goals into cohesive creative assets and audience growth.",
    "stack": [
      "Brand Positioning",
      "Digital Campaigns",
      "Canva Design Systems",
      "Analytics",
      "Content Strategy"
    ],
    "highlights": [
      "Established unified brand guidelines across digital announcements and decks",
      "Planned and tracked multi-channel promotional campaigns end-to-end",
      "Aligned visual storytelling with measurable audience engagement targets"
    ],
    "entries": [
      {
        "date": "2026-03",
        "title": "Brand Identity & Visual Positioning",
        "source": "UIHD · Brand Guidelines & Creative Assets",
        "image": "assets/portals/uihd-branding/01-2026-03-brand-system.jpg",
        "story": "We visit schools to teach the fundamentals of setting goals and taking action toward achieving them, while providing career guidance and practical support to help learners kick-start their careers."
      }
    ]
  },
  "aesthetic-dosage": {
    "id": "aesthetic-dosage",
    "number": "06",
    "group": "proof",
    "groupLabel": "Past Work Proof",
    "category": "Project Delivery & Marketing",
    "title": "Aesthetic Dosage",
    "subtitle": "Marketing & Project Management — Deliverables & KPIs",
    "organization": "Aesthetic Dosage",
    "role": "Marketing & Project Management",
    "period": "2026",
    "location": "Johannesburg, South Africa",
    "cover": "assets/portals/aesthetic-dosage/cover.jpg",
    "doorBadgeLeft": "Delivery",
    "doorBadgeRight": "KPIs",
    "doorYear": "2026",
    "summary": "Managed end-to-end marketing project deliverables, tracking creative production milestones against business targets and keeping cross-functional timelines on schedule.",
    "stack": [
      "Project Management",
      "Social Media Monitoring",
      "Marketing Operations",
      "Creative Coordination"
    ],
    "highlights": [
      "Tracked production schedules and deliverables against clear monthly targets",
      "Bridged creative execution with structured operational checklists",
      "Maintained reliable handoffs across stakeholders and campaign launches"
    ],
    "entries": [
      {
        "date": "2026-05",
        "title": "Hand Made stylish benies",
        "source": "Aesthetic Dosage · Products Marketing Poster",
        "image": "assets/portals/aesthetic-dosage/01-2026-04-project-delivery.jpg",
        "story": "Creating up to date posters for the latest products on sale."
      },
      {
        "date": "2026-06",
        "title": "Fathers Day Promo",
        "source": "Aesthetic Dosage · Give to the man that shaped you",
        "image": "assets/portals/aesthetic-dosage/02-2026-04-project-delivery.jpg",
        "story": "AD ran a promo to for fathers day, so that all the loving and caring fathers can ge what they deserve at an affordable price."
      },
      {
        "date": "2026-06",
        "title": "Winter Beanie Drop Creative",
        "source": "Aesthetic Dosage · Instagram Campaign",
        "image": "assets/portals/aesthetic-dosage/02-2026-05-winter-drop.jpg",
        "story": "Planned promotional visuals and order call-to-action assets for the winter knitwear release."
      }
    ]
  },
  "uj-academics": {
    "id": "uj-academics",
    "number": "07",
    "group": "proof",
    "groupLabel": "Past Work Proof",
    "category": "Tutoring, Hackathons & Community",
    "title": "UJ & Tech Community",
    "subtitle": "ACSSE Tutoring, Hackathons & Developer Conferences",
    "organization": "University of Johannesburg (ACSSE) & Johannesburg Tech Scene",
    "role": "Informatics Tutor, Marking Assistant & Community Participant",
    "period": "2025 – 2026",
    "location": "Johannesburg, South Africa",
    "cover": "assets/portals/uj-academics/cover.jpg",
    "coverFit": "contain",
    "doorBadgeLeft": "UJ ACSSE",
    "doorBadgeRight": "Community",
    "doorYear": "2025–26",
    "summary": "Peer tutoring and marking for Informatics 1 (IFM1) at the University of Johannesburg's Academy of Computer Science and Software Engineering, alongside active participation in Johannesburg's developer conferences, security hackathons, and campus volunteering.",
    "stack": [
      "Java",
      "Visual Basic",
      "Data Structures",
      "IFM1 Marking",
      "Security Hackathons",
      "Community Engagement"
    ],
    "highlights": [
      "Appointed Marking Assistant for IFM1 and Tutor at the UJ ACSSE Tutor Lab",
      "Completed TutorLingo peer tutoring training & UJ Community Engagement Programme",
      "Participated in ITWeb Security Summit Hackathon (2026), DevFest JHB (2025/26), and AWS Summit JHB (2025)"
    ],
    "entries": [
      {
        "date": "2024-04-10",
        "title": "UJ Blockchain Certificate Presentation",
        "source": "UJ Blockchain · University of Johannesburg",
        "image": "assets/portals/uj-academics/IMG-20240410-WA0000.jpg",
        "story": "Certificate presentation celebrating an achievement at the UJ Blockchain event."
      },
      {
        "date": "2025-01-17",
        "title": "Academic Assistant in the Classroom",
        "source": "Previous School · Academic Support",
        "image": "assets/portals/uj-academics/IMG-20250117-WA0017.jpg",
        "story": "Supported students with classroom learning as an academic assistant at my previous school."
      },
      {
        "date": "2025-01-17",
        "title": "Supporting Students at My Previous School",
        "source": "Previous School · Academic Assistant",
        "image": "assets/portals/uj-academics/IMG-20250117-WA0021.jpg",
        "story": "Returned to my previous school to support learners with their studies."
      },
      {
        "date": "2025-08",
        "title": "AWS Summit & DevFest Johannesburg",
        "source": "Johannesburg Developer Community · Cloud & Engineering Events",
        "image": "assets/portals/uj-academics/01-2025-08-tech-conferences.jpg",
        "story": "Attended AWS Summit Johannesburg and DevFest Johannesburg to engage with cloud architecture, modern web tooling, and local engineering communities."
      }
    ]
  }
};

        function escapeHtml(value) {
            return String(value ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        // 1. Dark Mode Toggle
        const html = document.documentElement;
        const darkButtons = [
            document.getElementById('desktopDarkMode'),
            document.getElementById('mobileDarkMode')
        ].filter(Boolean);

        if (localStorage.theme === 'dark') {
            html.classList.add('dark');
        }

        darkButtons.forEach((button) => {
            button.addEventListener('click', () => {
                html.classList.toggle('dark');
                localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
            });
        });

        // 2. Mobile Menu
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        document.querySelectorAll('.mobile-nav-link').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });

        // 3. Scroll Reveal
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.08 });

        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

        // 4. Load & Render 3D Portal Doors from data/portals.json
        const portalGrid = document.getElementById('portalGrid');
        const filterButtons = document.querySelectorAll('.portal-filter-btn');
        let allPortals = [];
        let activeFilter = 'all';

        async function loadPortals() {
            try {
                const response = await fetch('data/portals.json', { cache: 'no-store' });
                if (!response.ok) throw new Error('Could not load portals.json');
                const data = await response.json();
                return Object.values(data);
            } catch {
                return Object.values(FALLBACK_PORTALS);
            }
        }

        function renderPortalCard(portal) {
            const href = `portal.html?id=${encodeURIComponent(portal.id)}`;
            const entryCount = Array.isArray(portal.entries) ? portal.entries.length : 0;
            const tagsHtml = (portal.stack || []).slice(0, 4).map((tag) =>
                `<span class="px-2.5 py-1 border border-hairline dark:border-neutral-700 bg-canvas/70 dark:bg-neutral-900 text-[10px] font-mono">${escapeHtml(tag)}</span>`
            ).join('');

            const isSoftware = portal.group === 'software';
            const badgeClass = isSoftware
                ? 'bg-tan text-ink font-semibold'
                : 'bg-stoneband text-white font-semibold';
            const coverFitClass = portal.coverFit === 'contain'
                ? 'object-contain'
                : 'object-cover';

            return `
                <article class="bg-surface dark:bg-[#1E2220] border border-hairline dark:border-neutral-800 p-5 sm:p-6 flex flex-col justify-between gap-5 transition hover:border-tandark/70 dark:hover:border-tan/60">
                    <div class="space-y-5">
                        <!-- 3D Double-Leaf Portal Door -->
                        <div class="portal-card" data-portal-card="${escapeHtml(portal.id)}">
                            <a href="${href}" class="portal-stage block aspect-[16/10] focus:outline-none focus:ring-2 focus:ring-tan" aria-label="Enter ${escapeHtml(portal.title)} visual blog and photo history">
                                <!-- Inner Chamber (Cover Picture Revealed When Doors Swing Open) -->
                                <div class="portal-chamber">
                                    <!-- Fallback Preview (Automatically covered once cover.jpg is placed in assets/portals/<id>/) -->
                                    <div class="absolute inset-0 bg-gradient-to-br from-[#1C1F1D] via-[#282B27] to-[#141615] p-5 flex flex-col justify-between text-white">
                                        <div class="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-tan">
                                            <span>${escapeHtml(portal.organization)}</span>
                                            <span>${escapeHtml(portal.period)}</span>
                                        </div>
                                        <div class="border border-tan/35 bg-white/5 p-3.5 my-auto">
                                            <p class="text-[10px] font-mono uppercase tracking-[0.18em] text-tan">${entryCount} Story ${entryCount === 1 ? 'Entry' : 'Entries'} Inside</p>
                                            <p class="font-display text-base text-white mt-1">${escapeHtml(portal.subtitle || portal.title)}</p>
                                        </div>
                                        <p class="text-[10px] font-mono text-white/55 truncate">Cover: ${escapeHtml(portal.cover)}</p>
                                    </div>

                                    <!-- Full-Color Cover Image -->
                                    <div class="absolute inset-0 overflow-hidden" aria-hidden="true">
                                        <img src="${escapeHtml(portal.cover)}"
                                             alt=""
                                             class="w-full h-full object-cover blur-xl scale-110"
                                             onerror="this.parentElement.style.display='none';">
                                    </div>
                                    <img src="${escapeHtml(portal.cover)}"
                                         alt="${escapeHtml(portal.title)} cover preview"
                                         loading="lazy"
                                         class="absolute inset-0 w-full h-full ${coverFitClass} z-10"
                                         onerror="this.style.display='none';">

                                    <!-- Bottom Enter Bar inside Opened Door -->
                                    <div class="absolute inset-x-0 bottom-0 z-15 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 flex items-center justify-between gap-2">
                                        <span class="text-[10px] font-mono uppercase tracking-[0.18em] text-tanlight">${entryCount} History ${entryCount === 1 ? 'Snapshot' : 'Snapshots'}</span>
                                        <span class="px-3 py-1.5 bg-tan text-ink text-[10px] font-display font-semibold uppercase tracking-[0.16em]">
                                            Enter History &rarr;
                                        </span>
                                    </div>
                                </div>

                                <!-- 3D Double-Leaf Doors -->
                                <div class="portal-doors" aria-hidden="true">
                                    <div class="portal-leaf portal-leaf-left flex flex-col justify-between p-5">
                                        <span class="text-[10px] font-mono tracking-[0.24em] text-tan/85">PORTAL ${escapeHtml(portal.number)}</span>
                                        <div class="self-end w-1.5 h-10 rounded-full bg-tan/85 mr-0.5 shadow-md"></div>
                                        <span class="text-[10px] font-mono uppercase tracking-[0.18em] text-white/45">${escapeHtml(portal.doorBadgeLeft || portal.category)}</span>
                                    </div>
                                    <div class="portal-leaf portal-leaf-right flex flex-col justify-between p-5 text-right">
                                        <span class="text-[10px] font-mono tracking-[0.22em] text-white/45">${escapeHtml(portal.doorBadgeRight || '')}</span>
                                        <div class="self-start w-1.5 h-10 rounded-full bg-tan/85 ml-0.5 shadow-md"></div>
                                        <span class="text-[10px] font-mono uppercase tracking-[0.18em] text-tan/85">${escapeHtml(portal.doorYear || portal.period)}</span>
                                    </div>
                                </div>

                                <!-- Center Emblem Seal -->
                                <div class="portal-center-seal bg-[#171A18]/95 border border-tan/70 px-4 py-2.5 text-center shadow-2xl max-w-[82%]">
                                    <p class="text-[9px] font-mono uppercase tracking-[0.24em] text-tan">${escapeHtml(portal.number)} &middot; ${escapeHtml(portal.groupLabel)}</p>
                                    <p class="font-display text-sm sm:text-base text-white tracking-wide mt-0.5 truncate">${escapeHtml(portal.title)}</p>
                                </div>
                            </a>
                        </div>

                        <!-- Editorial Metadata -->
                        <div class="space-y-2.5">
                            <div class="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
                                <span class="px-2.5 py-1 ${badgeClass}">${escapeHtml(portal.groupLabel)}</span>
                                <span class="font-mono text-neutral-500 dark:text-neutral-400">${escapeHtml(portal.period)}</span>
                            </div>
                            <h3 class="font-display text-xl sm:text-2xl font-normal tracking-tight text-ink dark:text-white">${escapeHtml(portal.title)}</h3>
                            <p class="text-xs font-mono text-tandark dark:text-tan">${escapeHtml(portal.organization)}</p>
                            <p class="text-[13px] sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">${escapeHtml(portal.summary)}</p>
                        </div>
                    </div>

                    <div class="space-y-4 pt-3 border-t border-hairline/80 dark:border-neutral-800">
                        <div class="flex flex-wrap gap-1.5">${tagsHtml}</div>
                        <div class="flex items-center justify-between gap-3">
                            <button type="button" data-peek-door="${escapeHtml(portal.id)}" aria-expanded="false" class="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400 hover:text-ink dark:hover:text-white transition">
                                Peek Door
                            </button>
                            <a href="${href}" class="inline-flex items-center gap-2 px-4 py-2 bg-ink text-canvas dark:bg-tan dark:text-ink hover:bg-tandark hover:text-white text-[11px] font-display font-medium uppercase tracking-[0.16em] transition">
                                Open History Blog <i class="fas fa-arrow-right text-[10px]"></i>
                            </a>
                        </div>
                    </div>
                </article>
            `;
        }

        function renderPortals() {
            const filtered = activeFilter === 'all'
                ? allPortals
                : allPortals.filter((p) => p.group === activeFilter);

            portalGrid.innerHTML = filtered.map(renderPortalCard).join('');

            portalGrid.querySelectorAll('[data-portal-card]').forEach((card) => {
                const peekButton = card.closest('article').querySelector('[data-peek-door]');
                const setDoorOpen = (isOpen) => {
                    card.classList.toggle('is-open', isOpen);
                    peekButton.textContent = isOpen ? 'Close Door' : 'Peek Door';
                    peekButton.setAttribute('aria-expanded', String(isOpen));
                };

                card.querySelector('.portal-stage').addEventListener('click', (event) => {
                    const touchInput = window.matchMedia('(hover: none), (pointer: coarse)').matches;
                    if (!touchInput || card.classList.contains('is-open')) return;
                    event.preventDefault();
                    setDoorOpen(true);
                });

                peekButton.addEventListener('click', () => {
                    setDoorOpen(!card.classList.contains('is-open'));
                });
            });
        }

        function updateFilterButtons() {
            const softwareCount = allPortals.filter((p) => p.group === 'software').length;
            const proofCount = allPortals.filter((p) => p.group === 'proof').length;

            filterButtons.forEach((btn) => {
                const key = btn.dataset.portalFilter;
                if (key === 'all') btn.textContent = `All Portals (${allPortals.length})`;
                if (key === 'software') btn.textContent = `Software (${softwareCount})`;
                if (key === 'proof') btn.textContent = `Past Work Proof (${proofCount})`;

                const isActive = key === activeFilter;
                btn.classList.toggle('bg-ink', isActive);
                btn.classList.toggle('text-canvas', isActive);
                btn.classList.toggle('dark:bg-tan', isActive);
                btn.classList.toggle('dark:text-ink', isActive);
                btn.classList.toggle('border-ink', isActive);
                btn.classList.toggle('dark:border-tan', isActive);
                btn.classList.toggle('border-hairline', !isActive);
                btn.classList.toggle('dark:border-neutral-700', !isActive);
                btn.classList.toggle('text-neutral-600', !isActive);
                btn.classList.toggle('dark:text-neutral-300', !isActive);
            });
        }

        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeFilter = btn.dataset.portalFilter;
                updateFilterButtons();
                renderPortals();
            });
        });

        loadPortals().then((portals) => {
            allPortals = portals;
            updateFilterButtons();
            renderPortals();
        });

        // 5. Working Online Contact Form (FormSubmit AJAX + Mailto Fallback)
        const contactForm = document.getElementById('contactForm');
        const contactSubmitBtn = document.getElementById('contactSubmitBtn');
        const formStatus = document.getElementById('formStatus');
        const mailtoFallbackLink = document.getElementById('mailtoFallbackLink');

        function showFormStatus(type, message) {
            formStatus.classList.remove(
                'hidden',
                'border-emerald-600/40', 'bg-emerald-500/10', 'text-emerald-800', 'dark:text-emerald-300',
                'border-amber-600/40', 'bg-amber-500/10', 'text-amber-900', 'dark:text-amber-300',
                'border-red-600/40', 'bg-red-500/10', 'text-red-800', 'dark:text-red-300'
            );
            if (type === 'success') {
                formStatus.classList.add('border-emerald-600/40', 'bg-emerald-500/10', 'text-emerald-800', 'dark:text-emerald-300');
            } else if (type === 'warning') {
                formStatus.classList.add('border-amber-600/40', 'bg-amber-500/10', 'text-amber-900', 'dark:text-amber-300');
            } else {
                formStatus.classList.add('border-red-600/40', 'bg-red-500/10', 'text-red-800', 'dark:text-red-300');
            }
            formStatus.textContent = message;
        }

        function updateMailtoFallback(name, email, message) {
            const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Website Visitor'}`);
            const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
            mailtoFallbackLink.href = `mailto:welcomemakhubo10@gmail.com?subject=${subject}&body=${body}`;
            mailtoFallbackLink.classList.remove('hidden');
        }

        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const formData = new FormData(contactForm);
            if (String(formData.get('_honey') || '').trim()) {
                showFormStatus('success', 'Thank you — your message has been received.');
                contactForm.reset();
                return;
            }

            const name = String(formData.get('name') || '').trim();
            const email = String(formData.get('email') || '').trim();
            const message = String(formData.get('message') || '').trim();

            if (!name || !email || !message) {
                showFormStatus('error', 'Please fill in your name, email, and message before sending.');
                return;
            }

            if (window.location.protocol === 'file:') {
                updateMailtoFallback(name, email, message);
                showFormStatus('warning', 'Forms require a live https:// URL to send via FormSubmit. Push to GitHub Pages first, or use the email app link below.');
                return;
            }

            contactSubmitBtn.disabled = true;
            contactSubmitBtn.textContent = 'Sending...';
            mailtoFallbackLink.classList.add('hidden');
            formStatus.classList.add('hidden');

            try {
                const payload = new URLSearchParams({
                    name,
                    email,
                    message,
                    _subject: `Portfolio Inquiry from ${name}`,
                    _template: 'table',
                    _captcha: 'false'
                });

                const response = await fetch('https://formsubmit.co/ajax/welcomemakhubo10@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Accept': 'application/json'
                    },
                    body: payload.toString()
                });

                const rawText = await response.text();
                let result = {};
                try {
                    result = JSON.parse(rawText);
                } catch {
                    result = { message: rawText };
                }

                const isSuccess = response.ok && (result.success === true || result.success === 'true');
                const combinedMsg = String(result.message || rawText || '');

                if (isSuccess) {
                    showFormStatus('success', 'Message sent successfully! Thank you for reaching out — I will respond shortly.');
                    contactForm.reset();
                } else if (/activat/i.test(combinedMsg)) {
                    updateMailtoFallback(name, email, message);
                    showFormStatus('warning', 'FormSubmit activation required: check welcomemakhubo10@gmail.com (including Spam/Promotions) for the FormSubmit activation email and click "Activate Form", then submit again.');
                } else {
                    updateMailtoFallback(name, email, message);
                    showFormStatus('error', combinedMsg || 'Form submission failed online. Use the pre-filled email app link below.');
                }
            } catch {
                updateMailtoFallback(name, email, message);
                showFormStatus('error', 'Request blocked or network error occurred. Click "Open in Email App instead" below to send directly.');
            } finally {
                contactSubmitBtn.disabled = false;
                contactSubmitBtn.textContent = 'Send Message';
            }
        });
