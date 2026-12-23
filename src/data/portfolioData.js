/**
 * Centralized portfolio content configuration.
 * Update projects, stack items, experience highlights, contact links,
 * and CV path here without modifying any UI components.
 */
export const portfolioData = {
  profile: {
    name: 'Adamu Ahmad',
    moniker: 'Dattijo',
    availability: 'Available for Projects & Roles',
    eyebrow: 'FULL-STACK WEB DEVELOPER',
    valueProposition:
      'Building practical, reliable web applications with Laravel and React that solve real-world business and institutional problems.',
    cvPath: '/cv/Adamu-Ahmad-CV.pdf',
    cvFilename: 'Adamu-Ahmad-CV.pdf',
    snapshot: {
      filename: 'developer.config.js',
      specs: [
        { label: 'Focus', value: 'Full-Stack Business & Institutional Systems' },
        { label: 'Core Stack', value: 'Laravel, React, Tailwind CSS, MySQL' },
        { label: 'Flagship Builds', value: 'EduTracker, SmartRent, SaaS POS, Islam Hub' },
        { label: 'Approach', value: 'Clean Architecture & W3C Standards' },
      ],
    },
  },

  navigation: [
    { label: 'Projects', href: '#projects' },
    { label: 'Stack', href: '#stack' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  projects: [
    {
      id: 'edutracker',
      title: 'EduTracker — School Management System',
      shortLabel: 'EduTracker',
      domain: 'edutracker.app',
      image: '/images/edutracker.png',
      imageAlt: 'EduTracker School Management System interface preview',
      summary:
        'A multi-role school management platform built to digitize academic records, exam broadsheets, student promotions, and administrative operations across school departments.',
      features: [
        'Role-based portals for platform owners, admins, bursars, exam officers, teachers, students, and guardians',
        'Bulk Excel student & result uploads, PDF broadsheet generation, and hash-based public result verification',
        'Granular per-student class promotions, enrollment analytics charts, timetables, and system audit logs',
      ],
      techStack: ['Laravel', 'React', 'Tailwind CSS', 'Radix UI', 'Recharts', 'MySQL'],
      githubUrl: 'https://github.com/Dattijo12/edutrack',
      liveUrl: null,
    },
    {
      id: 'smartrent',
      title: 'SmartRent — Property & Tenancy Management System',
      shortLabel: 'SmartRent',
      domain: 'smartrent.app',
      image: '/images/smartrent.png',
      imageAlt: 'SmartRent Property and Tenancy Management System interface preview',
      summary:
        'An agency-scoped property and tenancy management platform enabling property managers and landlords to organize properties, leases, rent payments, and settlements.',
      features: [
        'Bulk unit generation per property, structured tenant onboarding, and one-tap lease renewals',
        'Read-only magic-link Landlord Portals and QR-verifiable public rent payment receipts',
        'Maintenance expense tracking, automated landlord settlements, and multi-language reminder settings',
      ],
      techStack: ['Laravel', 'React', 'Tailwind CSS', 'Sanctum', 'MySQL'],
      githubUrl: 'https://github.com/Dattijo12/smart-rentt',
      liveUrl: null,
    },
    {
      id: 'saas-pos',
      title: 'SaaS POS & Inventory Management System',
      shortLabel: 'SaaS POS',
      domain: 'saas-pos.app',
      image: '/images/saas-pos.png',
      imageAlt: 'SaaS POS and Inventory Management System interface preview',
      summary:
        'A multi-tenant point-of-sale and inventory SaaS platform designed for retail and provision stores with offline-capable checkout, batch expiry tracking, and customer credit management.',
      features: [
        'Multi-tenant store isolation with Super Admin, Shop Admin, and Cashier roles plus Paystack billing webhooks',
        'Offline-ready POS checkout (IndexedDB via Dexie.js), low-stock & batch expiry alerts, and WhatsApp restock orders',
        'Customer credit ("Bashi") ledger with debt settlement, automated debt reminders, and an anti-fraud alert dashboard',
      ],
      techStack: ['React', 'TypeScript', 'Laravel', 'Tailwind CSS', 'Zustand', 'Dexie.js', 'MySQL'],
      githubUrl: 'https://github.com/Dattijo12/pos-inventory',
      liveUrl: null,
    },
    {
      id: 'islam-hub',
      title: 'Islam Hub — Islamic Learning & Resource Portal',
      shortLabel: 'Islam Hub',
      domain: 'islam-hub.app',
      image: '/images/islam-hub.png',
      imageAlt: 'Islam Hub Islamic Learning and Resource Portal interface preview',
      summary:
        'A lightweight educational web portal providing structured Islamic lessons, interactive knowledge quizzes, downloadable study resources, and a live Hijri date display.',
      features: [
        'Structured bite-sized lessons covering the Five Pillars of Islam and Quranic fundamentals',
        'Interactive session-based quiz engine with instant scoring and educational explanations',
        'Curated downloadable study resources and real-time Gregorian-to-Hijri calendar conversion',
      ],
      techStack: ['PHP', 'Bootstrap 5', 'HTML5', 'CSS3', 'Font Awesome'],
      githubUrl: 'https://github.com/Dattijo12/islam_hub',
      liveUrl: null,
    },
  ],

  techStack: [
    {
      category: 'Frontend',
      items: [
        'React.js',
        'TypeScript',
        'JavaScript (ES6+)',
        'Vite',
        'Tailwind CSS',
        'shadcn/ui & Radix UI',
        'HTML5 & CSS3',
      ],
    },
    {
      category: 'Backend',
      items: [
        'Laravel (PHP)',
        'RESTful APIs',
        'Laravel Sanctum & RBAC',
        'Multi-Tenant Architecture',
        'Payment Webhooks (Paystack)',
        'PDF & Excel Processing',
      ],
    },
    {
      category: 'Database & Tools',
      items: [
        'MySQL',
        'IndexedDB (Dexie.js)',
        'Git & GitHub',
        'Linux (Ubuntu)',
        'Apache2',
        'Vercel',
      ],
    },
  ],

  about: {
    heading: 'About & Experience',
    intro:
      'I am a Computer Science undergraduate and full-stack web developer focused on building dependable, straightforward software for businesses and institutions.',
    bio: 'My work centers on taking day-to-day operational problems—academic record keeping, tenancy tracking, and retail inventory—and turning them into structured, maintainable web systems that teams can rely on.',
    quickFacts: [
      { label: 'Systems', value: '4+ Web Systems Built' },
      { label: 'Stack', value: 'Laravel & React Focus' },
      { label: 'Community', value: 'Web Dev Mentorship' },
    ],
    highlights: [
      {
        id: 'engineering',
        title: 'Business-Oriented Engineering',
        description:
          'With a foundation in Computer Science, I focus on translating everyday operational challenges—like school administration, tenancy tracking, and retail inventory—into clean, maintainable web applications.',
      },
      {
        id: 'collaboration',
        title: 'Collaborative Software Delivery',
        description:
          'I have experience collaborating with development teams to build, test, and maintain real-world production systems using structured workflows, version control, and clear API boundaries.',
      },
      {
        id: 'mentorship',
        title: 'Teaching & Mentorship',
        description:
          'I enjoy teaching and mentoring beginners in web development fundamentals, emphasizing semantic standards, readable code, and practical problem-solving over shortcuts.',
      },
    ],
  },

  contact: {
    heading: 'Get in Touch',
    description:
      'Have a project in mind, a role to discuss, or a question about my work? Reach out directly or send a message using the form.',
    email: 'dattijoahmad9@gmail.com',
    githubUrl: 'https://github.com/Dattijo12',
    linkedinUrl: '[REPLACE_WITH_LINKEDIN_URL]',
    whatsappUrl: '[REPLACE_WITH_WHATSAPP_URL]',
  },

  footer: {
    copyright: '© 2026 Adamu Ahmad (Dattijo). All rights reserved.',
  },
};
