;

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

        // Dark mode sync with index.html
        const html = document.documentElement;
        if (localStorage.theme === 'dark') html.classList.add('dark');
        document.getElementById('themeToggle').addEventListener('click', () => {
            html.classList.toggle('dark');
            localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
        });

        async function loadPortalsMap() {
            try {
                const response = await fetch('data/portals.json', { cache: 'no-store' });
                if (!response.ok) throw new Error('Failed to fetch portals.json');
                return await response.json();
            } catch {
                return FALLBACK_PORTALS;
            }
        }

        // Lightbox State
        const lightbox = document.getElementById('lightbox');
        const lbImage = document.getElementById('lbImage');
        const lbVideo = document.getElementById('lbVideo');
        const lbTitle = document.getElementById('lbTitle');
        const lbSource = document.getElementById('lbSource');
        const lbStory = document.getElementById('lbStory');
        const lbCounter = document.getElementById('lbCounter');
        let lightboxItems = [];
        let lightboxIndex = 0;

        const getMediaPath = (item) => item.media || item.image || item.src || '';
        const isVideoPath = (path) => /\.(mp4|webm|ogg)(?:$|[?#])/i.test(path);

        function showLightboxAt(index) {
            if (!lightboxItems.length) return;
            lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
            const item = lightboxItems[lightboxIndex];
            const mediaPath = getMediaPath(item);
            if (isVideoPath(mediaPath)) {
                lbImage.classList.add('hidden');
                lbVideo.classList.remove('hidden');
                lbVideo.setAttribute('aria-label', item.title);
                lbVideo.src = mediaPath;
                lbVideo.load();
            } else {
                lbVideo.pause();
                lbVideo.removeAttribute('src');
                lbVideo.load();
                lbVideo.classList.add('hidden');
                lbImage.classList.remove('hidden');
                lbImage.src = mediaPath;
                lbImage.alt = item.title;
            }
            lbTitle.textContent = item.title;
            lbSource.textContent = `${item.date} · ${item.source}`;
            lbStory.textContent = item.story;
            lbCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.add('hidden');
            lbVideo.pause();
            lbVideo.removeAttribute('src');
            lbVideo.load();
            document.body.style.overflow = '';
        }

        document.getElementById('lbClose').addEventListener('click', closeLightbox);
        document.getElementById('lbPrev').addEventListener('click', () => showLightboxAt(lightboxIndex - 1));
        document.getElementById('lbNext').addEventListener('click', () => showLightboxAt(lightboxIndex + 1));
        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', (event) => {
            if (lightbox.classList.contains('hidden')) return;
            if (event.key === 'Escape') closeLightbox();
            if (event.key === 'ArrowLeft') showLightboxAt(lightboxIndex - 1);
            if (event.key === 'ArrowRight') showLightboxAt(lightboxIndex + 1);
        });

        async function initPortalPage() {
            const portalsMap = await loadPortalsMap();
            const portalList = Object.values(portalsMap);
            const params = new URLSearchParams(window.location.search);
            const requestedId = params.get('id') || (portalList[0] && portalList[0].id);
            const portal = portalsMap[requestedId];

            // Populate top switcher
            const switcher = document.getElementById('portalSwitcher');
            switcher.innerHTML = portalList.map((p) =>
                `<option value="${escapeHtml(p.id)}" ${p.id === requestedId ? 'selected' : ''}>${escapeHtml(p.number)} · ${escapeHtml(p.title)}</option>`
            ).join('');
            switcher.addEventListener('change', () => {
                window.location.href = `portal.html?id=${encodeURIComponent(switcher.value)}`;
            });

            const root = document.getElementById('portalRoot');

            if (!portal) {
                root.innerHTML = `
                    <section class="gallery-frame rounded-[24px] p-10 sm:p-14 text-center space-y-6">
                        <p class="text-xs font-mono uppercase tracking-[0.22em] text-tandark dark:text-tan">404 &middot; Portal Not Found</p>
                        <h1 class="font-display text-4xl font-light">This portal door does not exist.</h1>
                        <p class="text-sm text-neutral-600 dark:text-neutral-400">Choose one of the available project or past-work portals below.</p>
                        <div class="flex flex-wrap justify-center gap-3 pt-2">
                            ${portalList.map((p) => `<a href="portal.html?id=${encodeURIComponent(p.id)}" class="px-4 py-2.5 border border-hairline dark:border-neutral-700 hover:border-tan text-xs font-mono uppercase tracking-[0.16em]">${escapeHtml(p.number)} &middot; ${escapeHtml(p.title)}</a>`).join('')}
                        </div>
                    </section>
                `;
                return;
            }

            document.title = `${portal.title} | Work Portal — Welcome Makhubo`;
            const coverFitClass = portal.coverFit === 'contain'
                ? 'object-contain'
                : 'object-cover';

            const currentIndex = portalList.findIndex((p) => p.id === portal.id);
            const prevPortal = portalList[(currentIndex - 1 + portalList.length) % portalList.length];
            const nextPortal = portalList[(currentIndex + 1) % portalList.length];

            const highlightsHtml = (portal.highlights || []).map((item) =>
                `<li class="flex gap-2.5 text-xs sm:text-sm text-white/90"><span class="text-tanlight">&bull;</span><span>${escapeHtml(item)}</span></li>`
            ).join('');

            const stackHtml = (portal.stack || []).map((tag) =>
                `<span class="px-3 py-1.5 border border-hairline dark:border-neutral-700 bg-surface dark:bg-neutral-900 text-[11px] font-mono">${escapeHtml(tag)}</span>`
            ).join('');

            const entries = Array.isArray(portal.entries) ? portal.entries : [];

            const entriesHtml = entries.map((entry, idx) => {
                const stepNum = String(idx + 1).padStart(2, '0');
                const reverse = idx % 2 === 1;
                const mediaPath = getMediaPath(entry);
                const isVideo = isVideoPath(mediaPath);
                const entryMedia = isVideo
                    ? `<video src="${escapeHtml(mediaPath)}" controls muted playsinline preload="metadata" aria-label="${escapeHtml(entry.title)}" data-entry-index="${idx}" class="entry-image relative z-10 w-full max-w-full h-full object-cover" onerror="this.dataset.missing='true'; this.style.display='none';"></video>`
                    : `<img src="${escapeHtml(mediaPath)}" alt="${escapeHtml(entry.title)}" loading="lazy" data-entry-index="${idx}" class="entry-image relative z-10 w-full max-w-full h-full object-cover cursor-zoom-in" onerror="this.dataset.missing='true'; this.style.display='none';">`;
                return `
                    <article class="gallery-frame min-w-0 rounded-[22px] overflow-hidden">
                        <div class="grid min-w-0 lg:grid-cols-12 items-stretch">
                            <!-- Photo Column with Warm Tan Mat -->
                            <div class="min-w-0 lg:col-span-7 ${reverse ? 'lg:order-2' : ''} p-3 sm:p-7 bg-surface/60 dark:bg-[#141715]">
                                <div class="tan-photo-mat min-w-0 p-2 sm:p-3 rounded-[6px] h-full flex flex-col">
                                    <div class="relative min-w-0 aspect-[16/10] w-full overflow-hidden bg-[#171A18] border border-tanlight/60 dark:border-tan/30">
                                        <!-- Placeholder shown automatically when the image file is not yet uploaded -->
                                        <div class="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-neutral-300 space-y-2.5">
                                            <i class="fas fa-camera-retro text-2xl text-tan"></i>
                                            <p class="font-display text-sm text-white">${escapeHtml(entry.title)}</p>
                                            <p class="text-[11px] font-mono text-tanlight bg-black/40 px-3 py-1.5 border border-tan/30 break-all">
                                                ${escapeHtml(mediaPath)}
                                            </p>
                                            <p class="text-[11px] text-neutral-400 max-w-xs">
                                                Save your media at the path above and refresh to display it here in full color.
                                            </p>
                                        </div>

                                        ${entryMedia}
                                    </div>
                                    <div class="pt-2.5 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-ink/85 dark:text-tanlight">
                                        <span class="truncate"><i class="fas fa-map-pin mr-1.5"></i>${escapeHtml(entry.source)}</span>
                                        <span class="shrink-0">${escapeHtml(entry.date)}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Blog Story Column -->
                            <div class="min-w-0 lg:col-span-5 ${reverse ? 'lg:order-1' : ''} p-5 sm:p-9 flex flex-col justify-between space-y-6">
                                <div class="space-y-4">
                                    <div class="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.2em]">
                                        <span class="px-2.5 py-1 bg-tan text-ink font-semibold">Entry ${stepNum}</span>
                                        <span class="text-neutral-500 dark:text-neutral-400">${escapeHtml(entry.date)}</span>
                                    </div>
                                    <h3 class="font-display text-xl sm:text-3xl font-normal tracking-tight text-ink dark:text-white leading-snug">
                                        ${escapeHtml(entry.title)}
                                    </h3>
                                    <div class="border-l-2 border-tan pl-3.5 py-0.5">
                                        <p class="text-[10px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-neutral-500 dark:text-neutral-400">Where this is from</p>
                                        <p class="text-xs sm:text-sm font-medium text-tandark dark:text-tan mt-0.5">${escapeHtml(entry.source)}</p>
                                    </div>
                                    <p class="text-[13px] sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                        ${escapeHtml(entry.story)}
                                    </p>
                                </div>

                                <div class="pt-4 border-t border-hairline dark:border-neutral-800 flex items-center justify-between">
                                    <span class="text-[10px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-neutral-500">${escapeHtml(portal.title)}</span>
                                    <button type="button" data-zoom-entry="${idx}" class="hidden text-[11px] font-mono uppercase tracking-[0.16em] text-tandark dark:text-tan hover:underline">
                                        <i class="fas fa-expand mr-1"></i>View Full ${isVideo ? 'Video' : 'Image'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </article>
                `;
            }).join('');

            const timelineItems = portal.id === 'richmond-life'
                ? [
                    ...entries.map((entry) => ({
                        src: getMediaPath(entry),
                        date: entry.date,
                        title: entry.title
                    })),
                    ...(Array.isArray(portal.gallery)
                        ? portal.gallery.map((item) => ({ ...item, src: getMediaPath(item) }))
                        : [])
                ].sort((a, b) => Date.parse(a.date.length === 7 ? `${a.date}-01` : a.date) - Date.parse(b.date.length === 7 ? `${b.date}-01` : b.date))
                : [];

            const formatTimelineDate = (date) => {
                const normalizedDate = date.length === 7 ? `${date}-01` : date.slice(0, 10);
                const formatOptions = date.length === 7
                    ? { month: 'short', year: 'numeric' }
                    : { day: '2-digit', month: 'short', year: 'numeric' };
                const dateLabel = new Date(`${normalizedDate}T12:00:00`).toLocaleDateString('en-GB', formatOptions);
                const time = date.match(/T(\d{2}):(\d{2})/);
                return time ? `${dateLabel} · ${time[1]}:${time[2]}` : dateLabel;
            };

            const imageGalleryHtml = timelineItems.length
                ? `
                    <section class="space-y-6" aria-label="Richmond Life events participated in and executed">
                        <div class="flex flex-wrap items-end justify-between gap-4 px-1">
                            <div>
                                <p class="text-[11px] font-display uppercase tracking-[0.14em] sm:tracking-[0.22em] text-tandark dark:text-tan">Richmond Life</p>
                                <h2 class="font-display font-light text-2xl sm:text-4xl text-ink dark:text-canvas">Events Participated In &amp; Executed</h2>
                            </div>
                            <span class="text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-neutral-500">${timelineItems.length} Moments · 8 Dates Shown</span>
                        </div>

                        <div class="richmond-timeline-layout">
                            <div class="richmond-timeline-stage">
                                <div class="richmond-timeline-track" aria-label="Timeline media preview">
                                    <div class="richmond-timeline-card is-side" data-timeline-card="previous" aria-hidden="true"></div>
                                    <div class="richmond-timeline-card is-active" data-timeline-card="active"></div>
                                    <div class="richmond-timeline-card is-side" data-timeline-card="next" aria-hidden="true"></div>
                                </div>
                                <div class="mt-3 flex items-center justify-between gap-3 text-[10px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-neutral-500">
                                    <time data-timeline-active-date></time>
                                    <span data-timeline-active-count></span>
                                </div>
                            </div>

                            <ol class="richmond-timeline-list" aria-label="Richmond Life timeline dates; scroll to see more">
                                ${timelineItems.map((item, index) => `
                                    <li>
                                        <button type="button" class="richmond-timeline-step" data-timeline-step="${index}">
                                            <time datetime="${escapeHtml(item.date.length === 7 ? `${item.date}-01` : item.date.slice(0, 10))}">${escapeHtml(formatTimelineDate(item.date))}</time>
                                            <span class="text-[9px] font-mono text-neutral-400">${String(index + 1).padStart(2, '0')}</span>
                                        </button>
                                    </li>
                                `).join('')}
                            </ol>
                        </div>
                    </section>
                `
                : '';

            root.innerHTML = `
                <!-- Editorial Blog Header -->
                <section class="gallery-frame rounded-[24px] overflow-hidden">
                    <div class="grid lg:grid-cols-12">
                        <div class="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-6 flex flex-col justify-between">
                            <div class="space-y-4">
                                <div class="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                                    <span class="px-3 py-1 bg-tan text-ink font-semibold">Portal ${escapeHtml(portal.number)} &middot; ${escapeHtml(portal.groupLabel)}</span>
                                    <span class="text-neutral-500 dark:text-neutral-400">${escapeHtml(portal.category)}</span>
                                </div>
                                <h1 class="font-display font-light text-3xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.06]">
                                    <span class="text-ink dark:text-canvas">${escapeHtml(portal.title)}</span>
                                </h1>
                                <p class="text-[13px] sm:text-sm font-mono text-tandark dark:text-tan">
                                    ${escapeHtml(portal.role)} &middot; ${escapeHtml(portal.organization)} &middot; ${escapeHtml(portal.period)}
                                </p>
                                <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                    ${escapeHtml(portal.summary)}
                                </p>
                            </div>
                            <div class="flex flex-wrap gap-2 pt-2">${stackHtml}</div>
                        </div>

                        <div class="lg:col-span-5 bg-stoneband dark:bg-[#232824] text-white p-6 sm:p-10 flex flex-col justify-between space-y-6">
                            <div class="tan-photo-mat p-2.5 rounded-[5px]">
                                <div class="relative aspect-[16/10] bg-[#171A18] overflow-hidden">
                                    <div class="absolute inset-0 flex flex-col items-center justify-center text-center p-4 text-xs text-white/75 space-y-1.5">
                                        <i class="fas fa-door-open text-xl text-tan"></i>
                                        <span class="font-mono text-[10px] text-tanlight">${escapeHtml(portal.cover)}</span>
                                    </div>
                                    <img src="${escapeHtml(portal.cover)}" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover blur-xl scale-110" onerror="this.style.display='none';">
                                    <img src="${escapeHtml(portal.cover)}" alt="${escapeHtml(portal.title)} cover" class="relative z-10 w-full h-full ${coverFitClass}" onerror="this.style.display='none';">
                                </div>
                            </div>
                            <div class="space-y-3 border-t border-white/25 pt-5">
                                <p class="text-[11px] font-display uppercase tracking-[0.2em] text-tanlight">Key Proof Highlights</p>
                                <ul class="space-y-2">${highlightsHtml}</ul>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Chronological Image & Story Feed -->
                <section class="space-y-6">
                    <div class="flex flex-wrap items-end justify-between gap-4 px-1">
                        <div>
                            <p class="text-[11px] font-display uppercase tracking-[0.14em] sm:tracking-[0.22em] text-tandark dark:text-tan">Visual History</p>
                            <h2 class="font-display font-light text-2xl sm:text-4xl text-ink dark:text-canvas">Work Log &amp; Proof Gallery</h2>
                        </div>
                        <span class="text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-neutral-500">${entries.length} Recorded ${entries.length === 1 ? 'Milestone' : 'Milestones'}</span>
                    </div>

                    <div class="space-y-8">${entriesHtml}</div>
                </section>

                ${imageGalleryHtml}

                <!-- Prev / Next Portal Navigation -->
                <nav class="gallery-frame rounded-[20px] p-5 sm:p-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4" aria-label="Adjacent portals">
                    <a href="portal.html?id=${encodeURIComponent(prevPortal.id)}" class="group flex items-center gap-3 p-3 border border-hairline dark:border-neutral-700 hover:border-tan transition">
                        <i class="fas fa-arrow-left text-xs text-tandark dark:text-tan"></i>
                        <div>
                            <p class="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-500">Previous Portal</p>
                            <p class="font-display text-sm font-medium group-hover:text-tandark dark:group-hover:text-tan">${escapeHtml(prevPortal.number)} &middot; ${escapeHtml(prevPortal.title)}</p>
                        </div>
                    </a>

                    <a href="index.html#projects" class="px-5 py-3 text-center text-xs font-mono uppercase tracking-[0.18em] bg-ink text-canvas dark:bg-tan dark:text-ink hover:bg-tandark hover:text-white transition self-center">
                        Back to All Doors
                    </a>

                    <a href="portal.html?id=${encodeURIComponent(nextPortal.id)}" class="group flex items-center justify-end gap-3 p-3 border border-hairline dark:border-neutral-700 hover:border-tan transition text-right">
                        <div>
                            <p class="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-500">Next Portal</p>
                            <p class="font-display text-sm font-medium group-hover:text-tandark dark:group-hover:text-tan">${escapeHtml(nextPortal.number)} &middot; ${escapeHtml(nextPortal.title)}</p>
                        </div>
                        <i class="fas fa-arrow-right text-xs text-tandark dark:text-tan"></i>
                    </a>
                </nav>
            `;

            // Wire the lightbox only for media that loaded successfully.
            const loadedEntries = [];
            root.querySelectorAll('[data-entry-index]').forEach((media) => {
                const entryIdx = Number(media.dataset.entryIndex);
                const zoomBtn = root.querySelector(`[data-zoom-entry="${entryIdx}"]`);
                const isVideo = media instanceof HTMLVideoElement;

                const activateZoom = () => {
                    const isLoaded = isVideo ? media.readyState >= 1 : media.naturalWidth > 0;
                    if (media.dataset.missing === 'true' || !isLoaded) return;
                    const lbPos = loadedEntries.length;
                    loadedEntries.push(entries[entryIdx]);
                    lightboxItems = loadedEntries;
                    if (zoomBtn) {
                        zoomBtn.classList.remove('hidden');
                        zoomBtn.addEventListener('click', () => showLightboxAt(lbPos));
                    }
                    if (!isVideo) media.addEventListener('click', () => showLightboxAt(lbPos));
                };

                const isLoaded = isVideo ? media.readyState >= 1 : media.complete && media.naturalWidth > 0;
                if (isLoaded) {
                    activateZoom();
                } else {
                    media.addEventListener(isVideo ? 'loadedmetadata' : 'load', activateZoom, { once: true });
                }
            });

            if (timelineItems.length) {
                const timelineCards = Array.from(root.querySelectorAll('[data-timeline-card]'));
                const timelineSteps = Array.from(root.querySelectorAll('[data-timeline-step]'));
                const timelineList = root.querySelector('.richmond-timeline-list');
                const activeDate = root.querySelector('[data-timeline-active-date]');
                const activeCount = root.querySelector('[data-timeline-active-count]');
                let activeTimelineIndex = -1;
                let timelineFrameQueued = false;

                const renderTimeline = (index) => {
                    if (index === activeTimelineIndex) return;
                    activeTimelineIndex = index;

                    timelineCards.forEach((card) => {
                        const position = card.dataset.timelineCard;
                        const offset = position === 'previous' ? -1 : position === 'next' ? 1 : 0;
                        const mediaIndex = (index + offset + timelineItems.length) % timelineItems.length;
                        const item = timelineItems[mediaIndex];
                        const isActive = position === 'active';
                            const isVideo = isVideoPath(item.src);

                        card.setAttribute('aria-hidden', String(!isActive));
                        card.innerHTML = isVideo
                                ? `<video ${isActive ? 'controls' : ''} src="${escapeHtml(item.src)}" muted playsinline loop preload="metadata" aria-label="${escapeHtml(formatTimelineDate(item.date))}" class="w-full h-full object-cover"></video>`
                            : `<img src="${escapeHtml(item.src)}" alt="${isActive ? `Richmond Life photo, ${escapeHtml(formatTimelineDate(item.date))}` : ''}" decoding="async">`;
                    });

                    timelineSteps.forEach((step, stepIndex) => {
                        const isCurrent = stepIndex === index;
                        step.classList.toggle('is-active', isCurrent);
                        if (isCurrent) {
                            step.setAttribute('aria-current', 'date');
                        } else {
                            step.removeAttribute('aria-current');
                        }
                    });

                    const currentItem = timelineItems[index];
                    activeDate.dateTime = currentItem.date.length === 7 ? `${currentItem.date}-01` : currentItem.date.slice(0, 10);
                    activeDate.textContent = formatTimelineDate(currentItem.date);
                    activeCount.textContent = `${String(index + 1).padStart(2, '0')} / ${timelineItems.length}`;
                };

                const syncTimelineToScroll = () => {
                    timelineFrameQueued = false;
                    const listRect = timelineList.getBoundingClientRect();
                    const firstStep = timelineSteps[0].getBoundingClientRect();
                    const targetY = listRect.top + Math.min(listRect.height / 2, firstStep.height / 2);

                    let nearestIndex = 0;
                    let nearestDistance = Infinity;
                    timelineSteps.forEach((step, index) => {
                        const rect = step.getBoundingClientRect();
                        if (rect.bottom <= listRect.top || rect.top >= listRect.bottom) return;
                        const distance = Math.abs(rect.top + rect.height / 2 - targetY);
                        if (distance < nearestDistance) {
                            nearestIndex = index;
                            nearestDistance = distance;
                        }
                    });

                    renderTimeline(nearestIndex);
                };

                const scheduleTimelineSync = () => {
                    if (timelineFrameQueued) return;
                    timelineFrameQueued = true;
                    window.requestAnimationFrame(syncTimelineToScroll);
                };

                timelineSteps.forEach((step) => {
                    step.addEventListener('click', () => {
                        renderTimeline(Number(step.dataset.timelineStep));
                    });
                });

                timelineList.addEventListener('scroll', scheduleTimelineSync, { passive: true });
                window.addEventListener('resize', scheduleTimelineSync);
                scheduleTimelineSync();
            }
        }

        initPortalPage();
