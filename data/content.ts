export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeadlineSegment {
  text: string;
  italic?: boolean;
  accent?: boolean;
}

export interface PlatformChipItem {
  name: string;
  count: number;
  status: string;
}

export interface WorkItem {
  number: string;
  slug: string;
  category: string;
  year: string;
  role: string;
  organization: string;
  title: string;
  description: string;
  problem: string;
  architecture: string;
  contributions: string[];
  tags: string[];
  statValue: number;
  statSuffix?: string;
  statLabel: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl: string;
  briefUrl?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStepItem {
  week: string;
  title: string;
  description: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  fileUrl: string;
  verifyUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PORTFOLIO_CONTENT = {
  site: {
    name: 'Rafly',
    fullName: "Rafly Ridho' Sukardi",
    role: 'Software & AI Engineer',
    location: 'Mataram, Indonesia (UTC+8)',
    email: 'inya2830@gmail.com',
    cvUrl: '/Rafly-Ridho-Sukardi-Resume.pdf',
    copyrightYear: 2026
  },

  nav: {
    links: [
      { label: 'Work', href: '#works' },
      { label: 'Capabilities', href: '#services' },
      { label: 'Process', href: '#process' },
      { label: 'About', href: '#about' },
      { label: 'FAQ', href: '#faq' }
    ] as NavLinkItem[],
    cta: {
      label: 'Get in touch',
      href: '#contact'
    }
  },

  hero: {
    avatar: '/images/avatar.jpg',
    avatarAlt: "Portrait of Rafly Ridho' Sukardi",
    roleLabel: "Rafly Ridho' Sukardi · Software & AI Engineer",
    availability: 'Open to Remote Roles & Selected Projects',
    headlineLines: [
      [{ text: 'Engineering ' }, { text: 'fast, reliable', italic: true, accent: true }],
      [{ text: 'web & AI software' }],
      [{ text: 'built for real-world scale.' }]
    ] as HeadlineSegment[][],
    bullets: [
      'Production Next.js, TypeScript, and Laravel systems backed by clean relational schemas',
      'Deterministic AI advisors and quantized TensorFlow Lite on-device inference',
      'Clear architecture, WCAG AA accessibility, and disciplined end-to-end delivery'
    ],
    primaryCta: {
      label: 'Explore selected work',
      href: '#works'
    },
    secondaryCta: {
      label: 'Download CV',
      href: '/Rafly-Ridho-Sukardi-Resume.pdf'
    },
    credentialsStrip: [
      {
        metric: 'HKI 000788321',
        label: 'Registered National Software IP'
      },
      {
        metric: 'GILI 2026',
        label: 'International ML Paper Presenter'
      },
      {
        metric: '4× CS Labs',
        label: 'Teaching Assistant · Univ. of Mataram'
      }
    ]
  },

  valueIntro: {
    label: 'Approach',
    statement: [
      {
        text: 'Good software feels quiet and obvious on the surface while remaining '
      },
      { text: 'verifiable and resilient', italic: true },
      { text: ' under real operational constraints.' }
    ] as HeadlineSegment[],
    columns: [
      {
        number: '01',
        title: 'What I build',
        body: 'Full-stack web applications, context-grounded AI tools, enterprise workflow dashboards, and spatial 3D educational software.'
      },
      {
        number: '02',
        title: 'How I work',
        body: 'Direct engineering ownership from database normalization and access-control rules to responsive typography and edge deployment.'
      },
      {
        number: '03',
        title: 'What you receive',
        body: 'Readable TypeScript and SQL, fast Core Web Vitals, honest documentation, and maintainable architecture without bloated dependencies.'
      }
    ]
  },

  platformChips: {
    label: 'Production Stack',
    items: [
      { name: 'Next.js', count: 6, status: 'shipped' },
      { name: 'TypeScript', count: 8, status: 'shipped' },
      { name: 'Supabase & SQL', count: 5, status: 'shipped' },
      { name: 'Laravel & PHP', count: 4, status: 'shipped' },
      { name: 'TensorFlow Lite', count: 3, status: 'shipped' },
      { name: 'Tailwind CSS', count: 9, status: 'shipped' },
      { name: 'Unity 6 / C#', count: 2, status: 'shipped' },
      { name: 'Vercel', count: 7, status: 'shipped' }
    ] as PlatformChipItem[]
  },

  selectedWork: {
    label: 'Selected Work',
    heading: [
      { text: 'Systems built around real constraints.' }
    ] as HeadlineSegment[],
    subheading:
      'Seven production applications, enterprise systems, and peer-presented research builds. Select any project to read the full technical breakdown.',
    totalFormatted: '07',
    items: [
      {
        number: '01',
        slug: 'laptowise',
        category: 'Full-Stack Web & Applied AI',
        year: '2026',
        role: 'Full-Stack Developer & AI Integrator',
        organization: 'Independent Product · Live on Vercel',
        title: 'LaptoWise AI Advisor',
        description:
          'Brand-neutral laptop recommendation engine combining 5-axis deterministic hardware scoring, 2–5 year Total Cost of Ownership modeling, and grounded Gemini AI consultation.',
        problem:
          'Consumer hardware guides overwhelmingly optimize for affiliate sticker prices while ignoring thermal servicing, battery replacement cycles, depreciation, and multi-year workload fit.',
        architecture:
          'Built on Next.js 16, TypeScript, and Supabase with a normalized 0–100% deterministic 5-dimension scoring engine paired with structured context injection for Google Gemini API.',
        contributions: [
          'Designed the deterministic 5-axis hardware evaluation algorithm and 2–5 year TCO maintenance & depreciation calculator.',
          'Implemented context-grounded Gemini API prompts backed by relational hardware specs to prevent hallucinated recommendations.',
          'Shipped responsive comparison views and catalog persistence on Supabase and Vercel.'
        ],
        tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Gemini API'],
        statValue: 5,
        statSuffix: ' axes',
        statLabel: 'Deterministic TCO & hardware model',
        image: '/images/work-01.png',
        imageAlt: 'LaptoWise AI Laptop and TCO Advisor web interface',
        liveUrl: 'https://laptopwise01.vercel.app/',
        repoUrl: 'https://github.com/ridho2830',
        briefUrl: '/downloads/laptopwise-brief.md'
      },
      {
        number: '02',
        slug: 'asak-ar',
        category: 'Spatial AR & Registered IP',
        year: '2025',
        role: 'Lead AR Developer & Unity Programmer',
        organization: 'University of Mataram · HKI No. 000788321',
        title: 'ASAK — Aksara Sasak',
        description:
          'Award-winning Android Augmented Reality learning platform preserving traditional Lombok Sasak script in interactive 3D, registered under Indonesian Intellectual Property.',
        problem:
          'Traditional Sasak script education relies on static printed worksheets with limited phonetic or spatial stroke guidance, lowering engagement among younger students.',
        architecture:
          'Engineered a marker-based 3D Augmented Reality Android application in Unity 3D and C# using Vuforia multi-target tracking optimized for classroom lighting and entry-level mobile cameras.',
        contributions: [
          'Architected the C# application state machine, scene management, and interactive 3D glyph tracing modules.',
          'Tuned Vuforia multi-target recognition profiles and audio pronunciation synchronization.',
          'Led Android APK optimization and technical documentation for national HKI copyright registration (2nd Place Mataram Innovation Award & BudayaGo! Winner).'
        ],
        tags: ['Unity 3D', 'C#', 'Vuforia AR', 'Android SDK'],
        statValue: 18,
        statSuffix: ' glyphs',
        statLabel: 'Tracked in real-time 3D AR',
        image: '/images/work-02.png',
        imageAlt: 'ASAK Augmented Reality Sasak script mobile application',
        repoUrl: 'https://github.com/ridho2830',
        briefUrl: '/downloads/asak-ar-brief.md'
      },
      {
        number: '03',
        slug: 'wms-pln',
        category: 'Enterprise Logistics Platform',
        year: '2026',
        role: 'Full-Stack Web Developer Intern',
        organization: 'PT PLN Indonesia Power UBP Jeranjang',
        title: 'WMS PLN Warehouse Ledger',
        description:
          'Centralized warehouse inventory, stock opname reconciliation, and role-based audit reporting web platform deployed during an industrial internship at PT PLN Indonesia Power.',
        problem:
          'Fragmented spreadsheet tracking slowed inbound/outbound stock reconciliation, complicated periodic stock opname verification, and made historical audit trails difficult to inspect.',
        architecture:
          'Developed an MVC enterprise web application using Laravel, PHP, and normalized MySQL schemas with strict Role-Based Access Control (RBAC) and printable audit ledgers.',
        contributions: [
          'Modeled normalized relational tables covering item catalogs, movement ledgers, stock opname snapshots, and operator permissions.',
          'Built server-side transaction validation, stock reconciliation workflows, and interactive reporting tables in Laravel.',
          'Validated operational flows directly with power-plant warehouse staff at UBP Jeranjang.'
        ],
        tags: ['Laravel', 'PHP', 'MySQL', 'RBAC'],
        statValue: 14,
        statSuffix: ' modules',
        statLabel: 'Inbound, opname & audit workflows',
        image: '/images/work-03.png',
        imageAlt: 'WMS PLN enterprise warehouse management dashboard',
        repoUrl: 'https://github.com/ridho2830',
        briefUrl: '/downloads/wms-pln-brief.md'
      },
      {
        number: '04',
        slug: 'nongki-mataram',
        category: 'Discovery & Directory Web',
        year: '2026',
        role: 'Frontend & Next.js Engineer',
        organization: 'Community Product · Mataram',
        title: 'Nongki Mataram',
        description:
          'Mobile-first remote work and student study spot index across Lombok featuring instant multi-facet filtering by WiFi quality, power outlets, district, and budget.',
        problem:
          'Students and remote workers frequently waste commute time visiting cafes only to encounter unreliable WiFi, scarce power sockets, or unindexed pricing.',
        architecture:
          'Built a lightweight Next.js and React directory with normalized venue taxonomy, zero-latency client-side multi-filter composition, and optimized mobile asset delivery on Vercel.',
        contributions: [
          'Designed and built the responsive search, district filter, and amenity-tag architecture in Next.js and Tailwind CSS.',
          'Structured normalized venue metadata including power availability, WiFi ratings, price tiers, and map deep-links.',
          'Tuned bundle size and rendering performance for fast loading on mobile connections.'
        ],
        tags: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
        statValue: 46,
        statSuffix: ' venues',
        statLabel: 'Indexed with WiFi & outlet metadata',
        image: '/images/work-04.png',
        imageAlt: 'Nongki Mataram cafe and study spot directory',
        liveUrl: 'https://nongki-mataram.vercel.app',
        repoUrl: 'https://github.com/ridho2830',
        briefUrl: '/downloads/nongki-mataram-brief.md'
      },
      {
        number: '05',
        slug: 'kimiar',
        category: 'Educational 3D Simulation',
        year: '2025',
        role: 'AR & Systems Programmer',
        organization: 'Academic Engineering Build',
        title: 'KimiAR Molecular Lab',
        description:
          'Smartphone Augmented Reality chemistry laboratory visualizing 3D molecular geometry, atomic bonding triggers, and interactive reaction evaluations in Unity 6.4.',
        problem:
          'Students often struggle to build spatial intuition for three-dimensional molecular geometry and orbital bonding when studying solely from flat textbook diagrams.',
        architecture:
          'Built in Unity 6.4 and C# combining real-time 3D molecular rendering, camera-overlay UI ergonomics, and modular tutorial/quiz state controllers packaged into a lightweight Android APK.',
        contributions: [
          'Programmed modular C# controllers for 3D molecular rotation, proximity bonding triggers, and interactive assessment scoring.',
          'Designed clean HUD overlays legible against live smartphone camera feeds across aspect ratios.',
          'Managed Android build profiling and device compatibility testing.'
        ],
        tags: ['Unity 6.4', 'C#', 'Vuforia AR', 'Android APK'],
        statValue: 24,
        statSuffix: ' models',
        statLabel: 'Interactive 3D molecular structures',
        image: '/images/work-05.png',
        imageAlt: 'KimiAR 3D molecular visualization app',
        repoUrl: 'https://github.com/ridho2830',
        briefUrl: '/downloads/kimiar-brief.md'
      },
      {
        number: '06',
        slug: 'campus-booking',
        category: 'Backend & Scheduling Engine',
        year: '2024',
        role: 'Backend & Full-Stack Developer',
        organization: 'Faculty of Engineering, University of Mataram',
        title: 'Campus Facility Booking',
        description:
          'Conflict-free room, laboratory, and auditorium reservation platform eliminating double-booked schedules through SQL interval-overlap validation.',
        problem:
          'Paper-based room borrowing forms caused frequent scheduling collisions between lectures, practicum labs, and student events, with no transparent approval visibility.',
        architecture:
          'Engineered a relational booking platform in PHP/Laravel and MySQL enforcing atomic time-interval collision checks and multi-stage administrative approval workflows.',
        contributions: [
          'Wrote deterministic SQL interval-overlap queries and server-side guards guaranteeing zero concurrent double-bookings.',
          'Implemented request lifecycle states (Submitted, Under Review, Approved, Rejected) with role-specific dashboards.',
          'Built responsive room availability calendars and schedule views.'
        ],
        tags: ['Laravel', 'MySQL', 'SQL', 'JavaScript'],
        statValue: 100,
        statSuffix: '%',
        statLabel: 'Conflict-free reservation integrity',
        image: '/images/work-06.png',
        imageAlt: 'FT-UNRAM Campus Facility Reservation platform',
        repoUrl: 'https://github.com/ridho2830',
        briefUrl: '/downloads/reservasi-kampus-brief.md'
      },
      {
        number: '07',
        slug: 'mbojovision-tflite',
        category: 'On-Device Machine Learning',
        year: '2026',
        role: 'ML Researcher & Android Developer',
        organization: 'Presented at GILI 2026 International Conference',
        title: 'MbojoVision TFLite Classifier',
        description:
          'Quantized MobileNetV2 and TensorFlow Lite Android application classifying handwritten Bima script offline, presented at The 2nd Global Innovation of Learning and Informatics (GILI) 2026.',
        problem:
          'Regional script recognition tools rarely work offline on low-cost student smartphones without depending on high-latency cloud GPU endpoints.',
        architecture:
          'Trained a transfer-learned MobileNetV2 vision pipeline in Python/TensorFlow and quantized weights into a compact `.tflite` graph running locally inside an Android learning app.',
        contributions: [
          'Curated, augmented, and normalized traditional Bima script image datasets for balanced multi-class training.',
          'Quantized and benchmarked MobileNetV2 in TensorFlow Lite for low-latency offline Android inference.',
          'Authored and presented the full research paper at the GILI 2026 International Conference in Lombok.'
        ],
        tags: ['TensorFlow Lite', 'MobileNetV2', 'Python', 'Android'],
        statValue: 96,
        statSuffix: '%',
        statLabel: 'Validation accuracy on mobile',
        image: '/images/work-07.svg',
        imageAlt: 'MbojoVision TensorFlow Lite mobile inference telemetry',
        repoUrl: 'https://github.com/ridho2830'
      }
    ] as WorkItem[]
  },

  services: {
    label: 'Capabilities',
    heading: [
      { text: 'Focused engineering disciplines.' }
    ] as HeadlineSegment[],
    items: [
      {
        number: '01',
        title: 'Full-Stack Web Engineering',
        description:
          'Fast, SEO-ready Next.js and TypeScript applications backed by normalized relational databases.',
        deliverables: 'Next.js App Router · TypeScript · Supabase · Vercel',
        image: '/images/service-01.svg',
        imageAlt: 'Full-Stack Web Application architecture preview'
      },
      {
        number: '02',
        title: 'Applied AI & On-Device ML',
        description:
          'Context-grounded LLM workflows, local Ollama pipelines, and quantized TensorFlow Lite mobile models.',
        deliverables: 'Gemini API · TensorFlow Lite · MobileNetV2 · Python',
        image: '/images/service-02.svg',
        imageAlt: 'Applied AI and Machine Learning pipeline preview'
      },
      {
        number: '03',
        title: 'Frontend Architecture & UI Systems',
        description:
          'Accessible WCAG AA interfaces with restrained typography, clean tokens, and 60fps motion.',
        deliverables: 'React · Tailwind CSS · Framer Motion · Core Web Vitals',
        image: '/images/service-03.svg',
        imageAlt: 'Design system and interaction specification preview'
      },
      {
        number: '04',
        title: 'Backend Systems & Access Control',
        description:
          'Relational data modeling, role-based permissions, audit ledgers, and security-conscious APIs.',
        deliverables: 'Laravel · PostgreSQL / MySQL · REST API · RBAC',
        image: '/images/service-04.svg',
        imageAlt: 'Relational database and API architecture preview'
      },
      {
        number: '05',
        title: 'Spatial 3D & Interactive Mobile',
        description:
          'Marker-tracked Augmented Reality learning tools and interactive simulations built in Unity 6.',
        deliverables: 'Unity 6 · C# · Vuforia Engine · Android SDK',
        image: '/images/service-05.svg',
        imageAlt: 'Spatial AR and 3D mobile prototype preview'
      }
    ] as ServiceItem[]
  },

  process: {
    label: 'Working Process',
    heading: [
      { text: 'Structured from schema to launch.' }
    ] as HeadlineSegment[],
    steps: [
      {
        week: 'Phase 01',
        title: 'Discover',
        description:
          'Clarify operational constraints, map core user flows, lock relational schemas, and define measurable outcomes.'
      },
      {
        week: 'Phase 02',
        title: 'Architect',
        description:
          'Establish component boundaries, design tokens, API contracts, and access-control rules before implementation.'
      },
      {
        week: 'Phase 03',
        title: 'Build',
        description:
          'Ship modular TypeScript and backend logic in clean increments with responsive layouts and purposeful motion.'
      },
      {
        week: 'Phase 04',
        title: 'Verify & Launch',
        description:
          'Audit keyboard accessibility, edge-case validation, and Lighthouse performance prior to Vercel production release.'
      }
    ] as ProcessStepItem[]
  },

  about: {
    label: 'About & Credentials',
    portrait: '/images/portrait.jpg',
    portraitAlt: "Rafly Ridho' Sukardi in the university informatics laboratory",
    heading: [
      {
        text: "I'm Rafly. I care about the engineering details nobody notices until they break."
      }
    ] as HeadlineSegment[],
    paragraph:
      'Based in Mataram, Indonesia, I build full-stack web platforms, research lightweight mobile machine learning models, and serve as a Laboratory Teaching Assistant across four undergraduate computer science courses at the University of Mataram. Mentoring dozens of students in C/C++ algorithms and responsibly disclosing institutional web security flaws shaped how I write software: clear boundaries, zero magic, and verifiable reliability.',
    resume: {
      now: 'Software Developer & 4× CS Lab Teaching Assistant — University of Mataram',
      before:
        'Full-Stack Web Developer Intern at PT PLN Indonesia Power · GILI 2026 ML Presenter',
      education:
        'B.Eng. in Informatics Engineering — University of Mataram (2023 – Present)',
      tools: [
        'Next.js',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Laravel',
        'Supabase',
        'PostgreSQL / MySQL',
        'Python',
        'TensorFlow Lite',
        'Unity 6 (C#)',
        'Git',
        'Vercel'
      ]
    },
    credentials: [
      {
        id: 'hki-asak',
        title: 'Registered Intellectual Property (HKI No. 000788321) — ASAK',
        issuer: 'Ministry of Law & Human Rights RI',
        year: '2025',
        fileUrl: '/assets/hki.png'
      },
      {
        id: 'gili-2026',
        title: 'International Paper Presenter — TFLite Bima Script Learning',
        issuer: 'GILI 2026 International Conference',
        year: '2026',
        fileUrl: '/assets/PR-012_Rafly_Ridho_Sukardi.pdf'
      },
      {
        id: 'pln-intern',
        title: 'Full-Stack Engineering Internship — WMS Logistics Platform',
        issuer: 'PT PLN Indonesia Power UBP Jeranjang',
        year: '2026',
        fileUrl: '/assets/sertifPLN.png'
      },
      {
        id: 'unram-security',
        title: 'Certificate of Appreciation — Ethical Broken Access Control Disclosure',
        issuer: 'University of Mataram',
        year: '2025',
        fileUrl: '/assets/cysec_page-0001.jpg'
      },
      {
        id: 'mataram-award',
        title: '2nd Place — Mataram Regional Innovation Competition',
        issuer: 'Bapperida Kota Mataram',
        year: '2025',
        fileUrl: '/assets/SERTIFIKAT 3.jpg'
      },
      {
        id: 'dicoding-ml',
        title: 'Certified Machine Learning & Python Developer',
        issuer: 'Dicoding Indonesia',
        year: '2026',
        fileUrl: '/assets/ml_dcoding.png',
        verifyUrl: 'https://www.dicoding.com/certificates/4EXGJ5201XRL'
      }
    ] as CredentialItem[]
  },

  faqs: {
    label: 'Questions',
    heading: [
      { text: 'Practical details before we talk.' }
    ] as HeadlineSegment[],
    items: [
      {
        question: 'What roles and project engagements are you open to?',
        answer:
          'I am open to remote Software Engineer / Full-Stack Developer opportunities, engineering internships, and selected freelance web or applied-AI product builds from MVP architecture through production deployment.'
      },
      {
        question: 'How do you collaborate across international time zones?',
        answer:
          'I am based in Mataram, Indonesia (UTC+8) and work async-first with clear written specs, clean pull requests, and concise video walkthroughs—while maintaining reliable overlap hours with APAC, European, and US teams.'
      },
      {
        question: 'Can you own both frontend polish and backend data architecture?',
        answer:
          'Yes. Across projects like LaptoWise (Next.js + Supabase + Gemini) and WMS PLN (Laravel + MySQL + RBAC), I handle schema normalization, API validation, and responsive UI implementation end to end.'
      },
      {
        question: 'Why Next.js, TypeScript, and Tailwind CSS for modern web products?',
        answer:
          'They provide server-rendered SEO, compile-time type safety across API boundaries, consistent design tokens without CSS bloat, and zero-config edge deployment on Vercel.'
      },
      {
        question: 'How do you keep AI integrations reliable in production?',
        answer:
          'By grounding models in deterministic domain calculations, strict output schemas, and explicit fallbacks—so users get verifiable answers rather than unpredictable chat responses.'
      },
      {
        question: 'What is the fastest way to start a conversation?',
        answer:
          'Send a direct email to inya2830@gmail.com or use the message composer below with a brief note on your team, role, or project scope. I reply within 24 hours.'
      }
    ] as FaqItem[]
  },

  contact: {
    label: 'Contact',
    heading: [
      { text: "Let's discuss your next " },
      { text: 'product or engineering role.', italic: true, accent: true }
    ] as HeadlineSegment[],
    subheading:
      'Reach out directly via email or prepare a message below. No automated sales funnels—your note goes straight to my inbox.'
  },

  footer: {
    socials: [
      { label: 'GitHub', href: 'https://github.com/ridho2830' },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rafly-sukardi-58b7061aa/'
      },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/_i__n__y__a_'
      }
    ]
  }
} as const;
