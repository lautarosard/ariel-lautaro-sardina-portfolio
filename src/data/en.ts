/** English copy for /en/. Same meaning as the Spanish source; facts must always match it. */
import type { Copy } from './types';

export const en: Copy = {
  seo: {
    title: 'Lautaro Sardina · Custom web systems and automation',
    description:
      'Full-stack developer in Buenos Aires. I replace manual spreadsheets and outdated software with modern, secure web systems that are easy to use.',
    imageAlt:
      'Lautaro Sardina: I build custom web systems and automation for businesses. Alongside, part of a theatre seating plan with one place selected.',
  },
  notFound: {
    title: 'We couldn’t find this page.',
    home: 'Go to the home page',
  },
  profile: {
    role: 'Full-Stack Developer & Technical Consultant',
    location: 'Florencio Varela, Buenos Aires, Argentina',
    whatsappMessage: "Hi Lautaro, I saw your portfolio and I'd like to ask you about a project.",
  },
  nav: {
    casos: 'Work',
    servicios: 'Services',
    experiencia: 'Experience',
    contacto: 'Contact',
  },
  hero: {
    availability: 'Available for freelance projects · Buenos Aires, Argentina',
    title: 'I build custom web systems and automation for businesses.',
    lead: 'I help companies and institutions replace manual spreadsheets and outdated software with modern, secure platforms that are easy to use. Main stack: TypeScript, Node.js, React and PostgreSQL.',
    primaryCta: 'Talk about a project',
    secondaryCta: 'See case studies',
    cvCta: 'Download CV (PDF)',
    cvCtaSpanishOnly: 'Download CV (PDF, in Spanish)',
  },
  seatMap: {
    label: 'Theatre seating plan. Move with the arrow keys and select with Enter.',
    stage: 'Stage',
    caption:
      'Try picking another seat. A simplified version of the seating plan I developed for a theatre, with made-up occupancy.',
    names: {
      stalls: 'Stalls, row {row}, seat {number}',
      box: 'Box {number}',
      upper: 'Upper tier, row {row}, seat {number}',
    },
    messages: {
      boxSelected: '{name}: the whole box is locked, nobody else can buy it.',
      seatSelected: '{name}: reserved for you.',
      sold: '{name}: already sold. Pick another one.',
    },
    focusStates: {
      free: '{name}, free',
      sold: '{name}, sold',
      selected: '{name}, selected',
    },
  },
  caseLabels: {
    heading: 'Case studies',
    problem: 'The problem',
    solution: 'The solution',
    result: 'The result',
    technical: 'How it is built',
    sideProjects: 'Other projects',
    repoLink: 'View code on GitHub',
  },
  caseStudies: {
    abonos: {
      title: 'Season ticket sales and management for a theatre',
      client: 'Asociación Civil Juventus Lyrica, Teatro Avenida (Buenos Aires)',
      status: 'Development finished, production launch in progress',
      problem:
        'Yearly season ticket sales depend on desktop software from 1999, tied to a single PC. There are no online payments and no record of which user did what, and the manual steps invite mistakes.',
      solution:
        'A web platform for the 2027 season: a public store designed for phones and for people over 60, a seating plan, renewal by ID number, online payment through Mercado Pago or by bank transfer, tickets with a QR code, and a box office panel.',
      resultLabel: 'What will change',
      result:
        'Once in production, sales and administration will move to a single system, available from any computer and with no dependence on obsolete hardware.',
      highlights: [
        {
          title: 'Payments with Mercado Pago',
          detail:
            'Checkout Pro integration: payment is completed on Mercado Pago, and card details never pass through the system.',
        },
        {
          title: 'Reservations that expire on their own',
          detail:
            'Cash reservations expire after 72 hours and release the seat. Boxes are locked atomically.',
        },
        {
          title: 'Role-based panel (RBAC)',
          detail:
            'Seat reassignment, official occupancy reports and printing on card stock with CSS @media print.',
        },
        {
          title: 'Subscriber data migration',
          detail:
            'An ETL pipeline in Python and Pandas to clean and normalise the historical records.',
        },
      ],
    },
    expedientes: {
      title: 'Administrative file management and tracking',
      client: 'Public-sector administrative office',
      status: 'In production, on a local network with no internet',
      problem:
        'Daily tracking of electronic case files (GDE) was done in spreadsheets. A typo created a duplicate record, there was no change history, and information could be lost.',
      solution:
        'An internal web system, installed on the local network, that brings together the registration, search and tracking of files and re-entries without relying on an internet connection.',
      result:
        'Every movement is recorded, duplicate file numbers are caught on entry, and the whole database is backed up automatically every day.',
      highlights: [
        {
          title: 'Duplicates by GDE core',
          detail:
            'Compares year and number, and tolerates missing spaces or hyphens in manual entry.',
        },
        {
          title: 'Immutable audit trail',
          detail:
            'AuditLog, role-based permissions (RBAC), and records locked against editing and deletion once backed up.',
        },
        {
          title: 'Backups',
          detail: 'Automatic daily pg_dump, plus on-demand backups from the interface.',
        },
        {
          title: 'Offline deployment',
          detail:
            'Docker images packaged as .tar files. Concurrency handled in PostgreSQL with SELECT ... FOR UPDATE.',
        },
      ],
    },
  },
  screenshots: {
    note: 'Screens from the system, with fictional data. The interface is in Spanish.',
    enlarge: 'Enlarge image',
    close: 'Close',
    fullSize: 'View at full size',
    fit: 'Fit to screen',
    images: {
      panel: {
        caption:
          'Box office panel: seat selection, subscriber details, and immediate payment or a 72-hour reservation.',
        alt: 'Admin screen with the stalls seating plan: free, sold and held seats in different colours, two seats picked in row 7 and, alongside, the total, the subscriber’s details and the option to reserve for 72 hours.',
      },
      phone: {
        caption: 'Buying from a phone, with a zoomed seating plan and the total always in view.',
        alt: 'Phone screen showing rows 3 to 9 of the stalls, two seats marked in row 7, a key to the seat states and, at the bottom, the total and a continue button.',
      },
      list: {
        caption: 'File list with search, date filters and re-entries.',
        alt: 'Table filtered by the word “insumos” (supplies), with eight records: date, numbers, subject, destination area, re-entries, who entered each one, and buttons to re-enter, edit, delete and view the history.',
      },
      history: {
        caption: 'History of a file: who changed what, and when.',
        alt: 'History window with five events in order: creation, changes and re-entries, each with date, time, user and the old and new values.',
      },
    },
  },
  ticket: {
    title: '2027 season ticket',
    disclaimer: 'Sample, no value',
    caption: 'Illustrative ticket. It shows the seat you pick on the {map}.',
    captionLink: 'seating plan',
  },
  duplicateDetector: {
    label: 'Register a file',
    messages: {
      duplicate: 'Duplicate: already registered as {code}.',
      new: 'This one is new. It is saved with the core {core}.',
      incomplete: 'The year or the number is missing.',
    },
    caption:
      'A recreation of the duplicate check, with made-up data. Type the number any way you like.',
    records: {
      'EX-2026-00481502': {
        title: 'Supplies request',
        date: '9 Dec',
      },
      'EX-2026-00479318': {
        title: 'Furniture repair',
        date: '10 Dec',
      },
      'EX-2025-00913077': {
        title: 'Contract renewal',
        date: '11 Dec',
      },
    },
  },
  sideProjects: {
    album: {
      title: 'Interactive digital album',
      summary:
        'A gamified PWA for touring the Expo 2026 stands by scanning QR codes. Progress is saved on the phone itself, with no sign-up or login.',
    },
    eventQueue: {
      title: 'EventQueue',
      summary:
        'A queue system for events: each visitor takes a number and the stand manages the line in real time. Numbers are assigned with atomic counters in Redis.',
    },
  },
  servicesHeading: 'How can I help your business?',
  services: {
    systems: {
      title: 'Custom internal systems',
      description:
        'I replace complex Excel spreadsheets and old software with fast web applications, with users, permissions and automatic backups.',
      exampleLink: 'See example: administrative file management',
    },
    sales: {
      title: 'Online sales, payments and bookings',
      description:
        'Platforms that work well on phones, with Mercado Pago built in, capacity or stock management, and clear admin panels.',
      exampleLink: 'See example: theatre season tickets',
    },
    maintenance: {
      title: 'Ongoing maintenance and support',
      description:
        'Monthly support to keep the system running, add improvements and resolve issues.',
    },
  },
  experienceLabels: {
    heading: 'Experience and education',
    education: 'Education',
  },
  experience: {
    freelance: {
      role: 'Full-Stack Developer & Technical Consultant',
      company: 'Freelance',
      period: 'Oct 2026 – Present',
      description:
        'End-to-end development of transactional and internal management web systems for clients including Juventus Lyrica (Teatro Avenida).',
    },
    puerta18: {
      role: 'Technical Project Manager',
      company: 'Fundación Puerta 18',
      period: 'Aug 2026 – Present',
      description:
        'Technical and operational coordination of design, production and development teams for Expo 2026. Architecture and UX design for two interactive PWAs.',
    },
    irsa: {
      role: 'QA Automation / Analyst Jr',
      company: 'IRSA Propiedades Comerciales (first-job programme)',
      period: 'Mar 2026 – Jul 2026',
      description:
        'Built a functional test automation architecture from scratch for internal Microsoft Teams platforms, with Python, Selenium and the Page Object Model. CI/CD pipelines in Azure DevOps and backlog clean-up in Jira and Power BI.',
    },
  },
  education: {
    engineering: {
      degree: 'Computer Engineering degree, in progress',
      period: '2022 – Present',
    },
    backend: {
      degree: 'Back-End specialisation (Node.js / Express)',
      period: 'Oct 2025 – Dec 2025',
    },
  },
  techStackGroups: {
    main: 'Main stack',
    infrastructure: 'Infrastructure and tools',
  },
  contact: {
    heading: 'Do you have a project or a process to improve?',
    lead: 'Send me a message and we can set up a short call to work out how to solve it.',
    whatsappCta: 'Message me on WhatsApp',
    copyEmailCta: 'Copy email',
    copiedMessage: 'Email copied',
    copyFailedMessage: 'Could not copy. The email is now selected.',
  },
  a11y: {
    skipLink: 'Skip to main content',
    mainNav: 'Main',
    darkMode: 'Dark mode',
    language: 'Language',
  },
};
