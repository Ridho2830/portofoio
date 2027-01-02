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
  unit: string;
}

export interface WorkItem {
  number: string;
  slug: string;
  category: string;
  year: string;
  organization: string;
  isTeamProject: boolean;
  myRole: string;
  title: string;
  description: string;
  problem: string;
  architecture: string;
  highlights: string[];
  tags: string[];
  statValue: number;
  statSuffix?: string;
  statLabel: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  demoVideo?: string;
  briefUrl?: string;
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  stack: string;
}

export interface ProcessStepItem {
  step: string;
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

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const SELECTED_WORK_ITEMS: WorkItem[] = [
  {
    number: '01',
    slug: 'griya-svarna-residence',
    category: 'Interactive 3D Web & Real Estate',
    year: '2027',
    organization: 'Interactive 3D Property Showcase · Live on Vercel',
    isTeamProject: false,
    myRole:
      'TODO: Confirm whether solo build or specify your exact role on Griya Svarna Residence (e.g., React Three Fiber scene architecture, Blender GLB models, UI, Compare & KPR modals).',
    title: 'Griya Svarna Residence 3D',
    description:
      'Interactive 3D tropical-modern residential showcase featuring an explorable masterplan estate, fullscreen 3D floor plans, virtual room tours, unit comparison, and a KPR mortgage simulator.',
    problem:
      'Prospective homebuyers evaluating residential clusters online typically see only static brochures and flat 2D floor plans without spatial clarity on room layouts, lot orientation, or neighborhood facilities.',
    architecture:
      'React 19, TypeScript, Vite 8, Tailwind CSS v4, Three.js, React Three Fiber, GSAP, and Zustand loading 31 custom GLB architectural and interior models with day/night lighting, camera presets, and hash-routed fullscreen 3D views.',
    highlights: [
      'Interactive 3D Estate Explorer covering 3 residential clusters (Tipe 36/72, 45/90, and 2-story 60/120), 9 estate lots, and 4 shared facilities with day/night lighting.',
      'Dedicated fullscreen 3D Floor Plan (Denah 3D) and Virtual Room Tour modes powered by 31 custom GLB architectural and furniture assets.',
      'Integrated unit comparison modal and interactive KPR mortgage calculator paired with responsive editorial sections.'
    ],
    tags: ['React 19', 'Three.js / R3F', 'TypeScript', 'Tailwind CSS'],
    statValue: 31,
    statSuffix: ' 3D models',
    statLabel: 'Custom GLB estate & interior scenes',
    image: '/images/work-griya-svarna.jpg',
    imageAlt: 'Griya Svarna Residence tropical modern 3D real estate boulevard showcase',
    liveUrl: 'https://griya-svarna-residence.vercel.app'
    // repoUrl: 'TODO: Add public GitHub repository URL for Griya Svarna Residence if available'
    // demoVideo: 'TODO: Add /videos/griya-svarna.mp4 for hover/mobile video preview'
  },
  {
    number: '02',
    slug: 'laptowise',
    category: 'Full-Stack Web & Applied AI',
    year: '2026',
    organization: 'Independent Product · Live on Vercel',
    isTeamProject: false,
    myRole:
      'Full-Stack Developer & AI Integrator (5-dimension scoring logic, 2–5 year TCO calculator, Supabase catalog, and Gemini API integration).',
    title: 'LaptoWise AI Advisor',
    description:
      'Brand-neutral laptop recommendation platform combining 5-dimension deterministic hardware scoring, 2–5 year Total Cost of Ownership modeling, and Gemini AI consultation.',
    problem:
      'Consumer laptop guides largely focus on upfront sticker price or sponsored benchmarks while overlooking thermal servicing, battery replacement cycles, and resale depreciation over 2–5 years.',
    architecture:
      'Next.js 16, React 19, TypeScript, and Supabase pairing a normalized 0–100% deterministic 5-dimension hardware scoring algorithm with structured context prompts for Google Gemini API.',
    highlights: [
      'Deterministic 5-dimension hardware evaluation normalized to 0–100%.',
      '2–5 year TCO & maintenance schedule estimator covering thermal paste, fan servicing, battery, and depreciation.',
      'Interactive Gemini AI advisor grounded in relational Supabase catalog specifications.'
    ],
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Gemini API'],
    statValue: 5,
    statSuffix: ' dimensions',
    statLabel: 'Deterministic hardware & TCO model',
    image: '/images/work-01.png',
    imageAlt: 'LaptoWise AI Laptop and TCO Advisor web interface',
    liveUrl: 'https://laptopwise01.vercel.app/',
    repoUrl: 'https://github.com/Ridho2830/LaptopWise',
    // demoVideo: 'TODO: Add /videos/laptowise.mp4 for hover/mobile video preview',
    briefUrl: '/downloads/laptopwise-brief.md'
  },
  {
    number: '03',
    slug: 'crumb-rise',
    category: 'E-Commerce Storefront & Ordering',
    year: '2026',
    organization: 'Live Production Storefront · Mataram',
    isTeamProject: false,
    myRole:
      'TODO: Confirm whether solo build or specify your exact role on Crumb Rise.',
    title: 'Crumb Rise — Artisan Bakery',
    description:
      'Direct-to-customer bakery storefront for Cookies, Sourdough, and Cold Milkbun in Mataram featuring real-time Supabase stock syncing, guest or account checkout, QRIS/cash payment, and live 5-stage order tracking.',
    problem:
      'Small F&B merchants frequently lose repeat orders to slow manual chat queues, unclear daily stock availability, and unorganized order status updates.',
    architecture:
      'Lightweight, zero-bloat web storefront deployed on Vercel backed by Supabase PostgREST for real-time inventory stock columns, optional hashed-password customer accounts, QRIS generation, and automated WhatsApp order handoff.',
    highlights: [
      'Two ordering flows: frictionless guest checkout without signup or saved-address member accounts.',
      'Real-time daily stock availability pills synced with Supabase and automatic sold-out state handling.',
      'Live 5-stage order status tracker (Order Placed → Completed) with pickup & flat-rate Mataram delivery.'
    ],
    tags: ['HTML / CSS', 'JavaScript', 'Supabase', 'Vercel'],
    statValue: 5,
    statSuffix: ' stages',
    statLabel: 'Live order tracking & stock checkout',
    image: '/images/work-crumbise.svg',
    imageAlt: 'Crumb Rise artisan bakery storefront and 5-stage order tracker',
    liveUrl: 'https://crumbise.vercel.app',
    repoUrl: 'https://github.com/Ridho2830/crumbrise'
    // demoVideo: 'TODO: Add /videos/crumb-rise.mp4 for hover/mobile video preview'
  },
  {
    number: '04',
    slug: 'penjurusan-dss',
    category: 'Decision Support System & Full-Stack Web',
    year: '2026',
    organization: 'Informatics Academic Advisory · Live on Vercel',
    isTeamProject: false,
    myRole:
      'TODO: Confirm whether solo build or specify your exact role on Sistem Rekomendasi Penjurusan.',
    title: 'Sistem Rekomendasi Penjurusan',
    description:
      'Explainable Decision Support System helping Informatics undergraduates choose among three research laboratories using deterministic Multi-Criteria Decision Making (Simple Additive Weighting).',
    problem:
      'Students often select academic specializations based on peer trends rather than objective alignment between intrinsic interest, technical ability, foundational grades, and career goals.',
    architecture:
      'Next.js, TypeScript, Prisma, and Supabase application running a 100% deterministic SAW scoring engine across 6 weighted criteria (100% total weight) and 40 self-assessment questions with complete audit trails.',
    highlights: [
      'Evaluates 6 transparent weighted dimensions: Intrinsic Interest (25%), Technical Skill (20%), Academic Grades (15%), Problem-Solving (15%), Project Experience (15%), and Career Goals (10%).',
      'Maps 40 self-assessment responses and semester 1–4 foundation grades across 3 Informatics laboratories (Intelligent Systems, Data Comm & Embedded, Enterprise IS).',
      'Generates radar charts, personal skill-gap analysis, and auditable recommendations for academic advisors.'
    ],
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase'],
    statValue: 6,
    statSuffix: ' criteria',
    statLabel: 'Explainable SAW weighted dimensions',
    image: '/images/work-penjurusan.svg',
    imageAlt: 'Sistem Rekomendasi Penjurusan Explainable SAW Decision Support System',
    liveUrl: 'https://penjurusan.vercel.app',
    repoUrl: 'https://github.com/Ridho2830/Penjurusan'
    // demoVideo: 'TODO: Add /videos/penjurusan.mp4 for hover/mobile video preview'
  },
  {
    number: '05',
    slug: 'nongki-mataram',
    category: 'Discovery & Directory Web',
    year: '2026',
    organization: 'Community Web Directory · Live on Vercel',
    isTeamProject: false,
    myRole:
      'TODO: Confirm solo ownership or specify your exact frontend/data role on Nongki Mataram.',
    title: 'Nongki Mataram',
    description:
      'Responsive local directory helping university students in Mataram find study-friendly cafes and culinary spots filtered by WiFi, power outlets, neighborhood, and budget.',
    problem:
      'Students often visit cafes to study or work remotely without knowing beforehand whether fast WiFi, power sockets, or student-friendly pricing are available.',
    architecture:
      'Fast client-filtered web directory built with Next.js, React, and Tailwind CSS, deployed on Vercel with structured venue facility metadata and map location links.',
    highlights: [
      'Multi-facet filtering across Mataram districts, budget categories, fast WiFi, and power outlets.',
      'Wide responsive grid layout with venue facility descriptions and direct map links.',
      'Optimized mobile-first experience deployed on Vercel.'
    ],
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    statValue: 4,
    statSuffix: ' filter facets',
    statLabel: 'Area, budget, fast WiFi & power outlets',
    image: '/images/work-04.png',
    imageAlt: 'Nongki Mataram cafe and study spot directory',
    liveUrl: 'https://nongki-mataram.vercel.app',
    repoUrl: 'https://github.com/Ridho2830/nongki',
    // demoVideo: 'TODO: Add /videos/nongki-mataram.mp4 for hover/mobile video preview',
    briefUrl: '/downloads/nongki-mataram-brief.md'
  },
  {
    number: '06',
    slug: 'asak-ar',
    category: 'Spatial AR & Registered IP',
    year: '2025',
    organization: 'University of Mataram · HKI No. 000788321',
    isTeamProject: true,
    myRole:
      'TODO: Fill in your exact individual role and modules owned within the ASAK team (e.g., Unity C# programming, Vuforia marker tracking, Android APK build).',
    title: 'ASAK — Aksara Sasak',
    description:
      'Android Augmented Reality educational application preserving traditional Lombok Sasak script in interactive 3D, officially registered under Indonesian Intellectual Property (HKI).',
    problem:
      'Traditional Sasak script learning relies on static printed worksheets with limited visual or pronunciation guidance for students on mobile devices.',
    architecture:
      'Marker-based 3D Augmented Reality mobile application built with Unity 3D, C#, Vuforia AR Engine, and Android SDK, optimized for entry-to-mid-range Android smartphones.',
    highlights: [
      'Real-time Sasak flashcard marker tracking with interactive 3D character visualization.',
      'Guided character recognition, pronunciation audio, and stroke-writing orientation.',
      '2nd Place Mataram Regional Innovation Award 2025, BudayaGo! 2025 Joint Winner, and Registered HKI No. 000788321.'
    ],
    tags: ['Unity 3D', 'C#', 'Vuforia AR', 'Android SDK'],
    statValue: 2,
    statSuffix: ' awards',
    statLabel: 'Regional Innovation & BudayaGo! 2025',
    image: '/images/work-02.png',
    imageAlt: 'ASAK Augmented Reality Sasak script mobile application',
    // repoUrl: 'TODO: Add public GitHub repository URL for ASAK if available',
    // demoVideo: 'TODO: Add /videos/asak-ar.mp4 for hover/mobile video preview',
    briefUrl: '/downloads/asak-ar-brief.md'
  },
  {
    number: '07',
    slug: 'wms-pln',
    category: 'Enterprise Logistics Platform',
    year: '2025',
    organization: 'PT PLN Indonesia Power UBP Jeranjang (Internship)',
    isTeamProject: true,
    myRole:
      'TODO: Fill in the specific WMS modules, database tables, or features you personally built within the PKL internship team.',
    title: 'WMS PLN Warehouse Ledger',
    description:
      'Centralized warehouse inventory, inbound/outbound mutation tracking, stock opname, and audit reporting web application built during an internship at PT PLN Indonesia Power.',
    problem:
      'Manual inventory tracking slowed inbound/outbound stock reconciliation, periodic stock opname verification, and logistics audit reporting.',
    architecture:
      'Relational web platform built with PHP, Laravel, MySQL, and JavaScript featuring centralized stock catalogs, mutation history, and Role-Based Access Control (RBAC).',
    highlights: [
      'Centralized warehouse item catalog and real-time stock balance ledger.',
      'Inbound, outbound, and historical inventory mutation recording.',
      'Periodic stock opname support, logistics audit reporting, and RBAC user permissions.'
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    statValue: 4,
    statSuffix: ' core flows',
    statLabel: 'Catalog, mutation, opname & RBAC audit',
    image: '/images/work-03.png',
    imageAlt: 'WMS PLN enterprise warehouse management dashboard',
    // repoUrl: 'TODO: Add public/sanitized GitHub repository URL if permitted',
    // demoVideo: 'TODO: Add /videos/wms-pln.mp4 for hover/mobile video preview',
    briefUrl: '/downloads/wms-pln-brief.md'
  },
  {
    number: '08',
    slug: 'kimiar',
    category: 'Educational 3D AR Application',
    year: '2025',
    organization: 'Android APK Release',
    isTeamProject: true,
    myRole:
      'TODO: Fill in your specific individual role on KimiAR (e.g., C# gameplay logic, Vuforia AR setup, 3D assets, or UI).',
    title: 'KimiAR Molecular Lab',
    description:
      'Gamified Android Augmented Reality chemistry application visualizing 3D molecular structures and chemical reactions in Unity 6.4.',
    problem:
      'Visualizing three-dimensional molecular structures and chemical reactions solely from static 2D diagrams makes spatial understanding harder for students.',
    architecture:
      'Android AR application engineered in Unity 6.4, C#, and Vuforia AR Engine combining 3D molecular visualization with interactive practice and user guide flows.',
    highlights: [
      '3D Augmented Reality visualization of molecular models and reaction simulations.',
      'Interactive Play mode for gamified exercises alongside a dedicated Guide mode.',
      'Modular C# architecture packaged for Android APK deployment.'
    ],
    tags: ['Unity 6.4', 'C#', 'Vuforia AR', 'Android'],
    statValue: 2,
    statSuffix: ' modes',
    statLabel: 'Interactive play & guided AR chemistry',
    image: '/images/work-05.png',
    imageAlt: 'KimiAR 3D molecular visualization app',
    // repoUrl: 'TODO: Add public GitHub repository URL for KimiAR if available',
    // demoVideo: 'TODO: Add /videos/kimiar.mp4 for hover/mobile video preview',
    briefUrl: '/downloads/kimiar-brief.md'
  },
  {
    number: '09',
    slug: 'campus-booking',
    category: 'Backend & Scheduling System',
    year: '2024',
    organization: 'Faculty of Engineering, University of Mataram',
    isTeamProject: true,
    myRole:
      'TODO: Fill in your specific individual role on the FT-UNRAM Facility Reservation project (e.g., database schema, conflict validation logic, or UI views).',
    title: 'Campus Facility Booking',
    description:
      'Real-time room, laboratory, and auditorium reservation system preventing schedule collisions across lectures, practicums, and student organization events.',
    problem:
      'Unstandardized room borrowing workflows risked double-booked schedules across campus rooms, laboratories, and halls without clear status tracking.',
    architecture:
      'Relational web system built with PHP, Laravel, MySQL, HTML5, CSS3, and JavaScript featuring automated availability validation and approval status tracking.',
    highlights: [
      'Automated schedule availability checks to prevent conflicting room reservations.',
      'Transparent submission-to-verification workflow with real-time status tracking.',
      'Centralized catalog of room capacities and operational schedules across FT-UNRAM.'
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    statValue: 3,
    statSuffix: ' facility types',
    statLabel: 'Lecture halls, laboratories & auditoriums',
    image: '/images/work-06.png',
    imageAlt: 'FT-UNRAM Campus Facility Reservation platform',
    // repoUrl: 'TODO: Add public GitHub repository URL for Campus Facility Booking if available',
    // demoVideo: 'TODO: Add /videos/campus-booking.mp4 for hover/mobile video preview',
    briefUrl: '/downloads/reservasi-kampus-brief.md'
  },
  {
    number: '10',
    slug: 'bima-script-tflite',
    category: 'On-Device Machine Learning Research',
    year: '2026',
    organization: 'GILI 2026 International Conference (with WINIT 2026)',
    isTeamProject: true,
    myRole:
      'TODO: Fill in your specific role among the paper authors (e.g., dataset pipeline, TensorFlow Lite model training/quantization, Android integration, paper presentation).',
    title: 'Android Bima Script TFLite',
    description:
      'Research paper and Android implementation for Bima traditional script learning powered by an on-device TensorFlow Lite machine learning model, presented at GILI 2026.',
    problem:
      'Regional script learning applications benefit from offline character recognition directly on Android devices without requiring continuous cloud connectivity.',
    architecture:
      'Android learning application integrating a lightweight TensorFlow Lite / MobileNetV2 image classification pipeline trained in Python.',
    highlights: [
      'Presented paper: "Application Design and Implementation of Android-Based Bima Script Learning Using TensorFlow Lite Machine Learning Model".',
      'On-device TensorFlow Lite inference packaged for Android mobile deployment.',
      'Presented at The 2nd Global Innovation of Learning and Informatics (GILI) 2026.'
    ],
    tags: ['TensorFlow Lite', 'MobileNetV2', 'Python', 'Android'],
    // TODO: Optionally replace statValue/statSuffix/statLabel below with the exact test accuracy or class count reported in your GILI 2026 paper
    statValue: 1,
    statSuffix: ' paper',
    statLabel: 'Presented at GILI × WINIT 2026',
    image: '/images/work-07.svg',
    imageAlt: 'Android Bima Script TensorFlow Lite research architecture diagram'
    // repoUrl: 'TODO: Add GitHub repository or published paper DOI link when available',
    // demoVideo: 'TODO: Add /videos/bima-tflite.mp4 for hover/mobile video preview'
  }
];

function countProjectsMatching(keywords: string[]): number {
  return SELECTED_WORK_ITEMS.filter((item) =>
    item.tags.some((tag) => {
      const lower = tag.toLowerCase();
      return keywords.some((kw) => lower.includes(kw));
    })
  ).length;
}

const DERIVED_STACK_CHIPS: PlatformChipItem[] = [
  {
    name: 'Live on Vercel',
    count: SELECTED_WORK_ITEMS.filter((item) => Boolean(item.liveUrl)).length,
    unit: 'live'
  },
  {
    name: 'Next.js & React',
    count: countProjectsMatching(['next.js', 'react']),
    unit: 'projects'
  },
  {
    name: 'Supabase & Prisma',
    count: countProjectsMatching(['supabase', 'prisma']),
    unit: 'projects'
  },
  {
    name: 'Laravel & MySQL',
    count: countProjectsMatching(['laravel', 'mysql']),
    unit: 'projects'
  },
  {
    name: '3D WebGL & Unity',
    count: countProjectsMatching(['three.js', 'unity', 'c#']),
    unit: 'projects'
  },
  {
    name: 'TensorFlow Lite & Gemini',
    count: countProjectsMatching(['tensorflow', 'gemini']),
    unit: 'projects'
  }
];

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
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Experience', href: '#experience' },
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
      [
        { text: 'Engineering ' },
        { text: 'fast, reliable', italic: true, accent: true }
      ],
      [{ text: 'web & AI software' }],
      [{ text: 'from database schema to production.' }]
    ] as HeadlineSegment[][],
    bullets: [
      'Full-stack Next.js, TypeScript, Supabase/Prisma, and Laravel web applications',
      'Deterministic decision systems, Gemini API advisors, and offline TensorFlow Lite classifiers',
      '4× Computer Science Lab Teaching Assistant with verified IP & security disclosure record'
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
        title: 'HKI 000788321',
        detail: 'Registered National Software IP'
      },
      {
        title: 'GILI 2026',
        detail: 'International ML Paper Presenter'
      },
      {
        count: 4,
        suffix: ' CS Labs',
        detail: 'Teaching Assistant · Univ. of Mataram'
      }
    ],
    stackChips: DERIVED_STACK_CHIPS
  },

  selectedWork: {
    label: 'Selected Work',
    heading: [
      { text: 'Systems built around real constraints.' }
    ] as HeadlineSegment[],
    subheading:
      'Ten projects across production, internship, and research.',
    totalFormatted: String(SELECTED_WORK_ITEMS.length).padStart(2, '0'),
    items: SELECTED_WORK_ITEMS
  },

  capabilities: {
    label: 'Capabilities & Process',
    heading: [
      { text: 'Disciplined execution from schema to release.' }
    ] as HeadlineSegment[],
    disciplines: [
      {
        number: '01',
        title: 'Full-Stack Web Applications',
        description:
          'Responsive web platforms, storefronts, decision tools, and directories engineered for clean data flow and fast Core Web Vitals.',
        stack: 'Next.js · TypeScript · Supabase / Prisma · Laravel'
      },
      {
        number: '02',
        title: 'Applied AI & Decision Systems',
        description:
          'Deterministic MCDM/TCO scoring models paired with LLM APIs or quantized vision models running locally on Android.',
        stack: 'Gemini API · SAW MCDM · TensorFlow Lite · Python'
      },
      {
        number: '03',
        title: 'Interactive 3D Web & Spatial AR',
        description:
          'Real-time WebGL architectural explorers in Three.js / React Three Fiber and marker-tracked Augmented Reality apps for mobile hardware.',
        stack: 'Three.js · React Three Fiber · Unity 6 · Vuforia AR'
      }
    ] as CapabilityItem[],
    steps: [
      {
        step: '01',
        title: 'Scope & Schema',
        description:
          'Map operational rules, data tables, and access permissions first.'
      },
      {
        step: '02',
        title: 'Interface & Logic',
        description:
          'Build typed components, API validation, and responsive layouts.'
      },
      {
        step: '03',
        title: 'Verify & Ship',
        description:
          'Audit accessibility, edge cases, and performance before release.'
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
      'Based in Mataram, Indonesia, I study Informatics Engineering at the University of Mataram while building web platforms, researching mobile machine learning models, and mentoring undergraduate cohorts across four computer science laboratories. Teaching C/C++ algorithms and responsibly disclosing institutional access-control vulnerabilities shaped my approach to software: explicit boundaries, readable code, and verifiable behavior.',
    resume: {
      now: 'Informatics Engineering Student & 4× CS Lab Teaching Assistant — University of Mataram',
      before:
        'Full-Stack Web Developer Intern at PT PLN Indonesia Power · GILI 2026 ML Presenter',
      education:
        'B.Eng. in Informatics Engineering — University of Mataram (2023 – Present)',
      tools: [
        'Next.js',
        'TypeScript',
        'React',
        'Three.js / R3F',
        'Tailwind CSS',
        'Vite',
        'Prisma',
        'Supabase',
        'Laravel',
        'MySQL / SQL',
        'Python',
        'TensorFlow Lite',
        'C++',
        'Unity 6 (C#)',
        'Vercel'
      ]
    },
    experience: [
      {
        id: 'unram-ta',
        period: '2024 – Present',
        role: 'Informatics Laboratory Teaching Assistant (4 Courses)',
        organization: 'Department of Informatics Engineering, University of Mataram',
        summary:
          'Instructed practical labs, code reviews, and assessments across Algorithms & Programming (C/C++), Data Structures, Digital Systems, and Computer Networks.'
      },
      {
        id: 'gili-2026-exp',
        period: 'Nov 2026',
        role: 'International Conference Paper Presenter',
        organization: 'GILI 2026 (in conjunction with WINIT 2026)',
        summary:
          'Presented Android-based Bima script learning research powered by a lightweight TensorFlow Lite machine learning model.'
      },
      {
        id: 'pln-internship',
        period: 'Feb – Apr 2026',
        role: 'Full-Stack Web Developer Intern (PKL)',
        organization: 'PT PLN Indonesia Power UBP Jeranjang',
        summary:
          'Built and deployed a Laravel & MySQL Warehouse Management System supporting stock catalogs, mutation ledgers, stock opname, and RBAC audit reports.'
      },
      {
        id: 'unram-security-hki',
        period: '2025',
        role: 'Ethical Security Researcher & Registered IP Holder',
        organization: 'University of Mataram · Kemenkumham RI',
        summary:
          'Received official UNRAM appreciation for responsible Broken Access Control disclosure and registered ASAK under HKI No. 000788321.'
      }
    ] as ExperienceItem[],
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
    label: 'FAQ',
    heading: [
      { text: 'Practical details before we talk.' }
    ] as HeadlineSegment[],
    items: [
      {
        question: 'What roles and project engagements are you open to?',
        answer:
          'I am open to remote Software Engineer / Full-Stack Developer roles, engineering internships, and selected freelance web or applied-AI builds.'
      },
      {
        question: 'How do you collaborate across international time zones?',
        answer:
          'I am based in Mataram, Indonesia (UTC+8) and work async-first with clear written updates and clean Git pull requests, while keeping regular overlap hours with APAC, European, and US teams.'
      },
      {
        question: 'What is the fastest way to start a conversation?',
        answer:
          'Email inya2830@gmail.com directly or use the message composer below with a brief note on your team, role, or project scope. I reply within 24 hours.'
      }
    ] as FaqItem[]
  },

  contact: {
    label: 'Contact',
    heading: [
      { text: "Let's discuss your next " },
      { text: 'project or engineering role.', italic: true, accent: true }
    ] as HeadlineSegment[],
    subheading:
      'Reach out directly via email or prepare a message below. Your note goes straight to my inbox.'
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
