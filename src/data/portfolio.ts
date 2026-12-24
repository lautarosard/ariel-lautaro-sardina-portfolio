/**
 * Values that do not change by language, and `getContent`, which joins them with
 * the copy of one language. Visible text lives in es.ts and en.ts.
 */
import { en } from './en';
import { es } from './es';
import type { CaseId, Lang, ProjectId, RecordCode, SectionId } from './types';

export const languages: Record<
  Lang,
  { path: string; htmlLang: string; openGraph: string; code: string; name: string }
> = {
  es: { path: '/', htmlLang: 'es-AR', openGraph: 'es_AR', code: 'ES', name: 'Español' },
  en: { path: '/en/', htmlLang: 'en', openGraph: 'en_US', code: 'EN', name: 'English' },
};
export const defaultLang: Lang = 'es';
const dictionaries = { es, en };

export const identity = {
  name: 'Lautaro Sardina',
  email: 'lautarosardina@gmail.com',
  phone: '+54 11 6133-3817',
  whatsappNumber: '5491161333817',
  linkedin: 'https://linkedin.com/in/ariel-lautaro-sardina',
  github: 'https://github.com/lautarosard',
  linkedinLabel: 'LinkedIn',
  githubLabel: 'GitHub',
};

/** A download link renders only when its file exists in /public. */
export const cvFiles: Record<Lang, string> = {
  es: '/cv/CV_Lautaro_Sardina.pdf',
  en: '/cv/CV_Lautaro_Sardina_EN.pdf',
};

/** The single switch for search engines: noindex, robots.txt and the sitemap follow it. */
export const indexable: boolean = true;

/** Proves ownership of the site to Google Search Console. Public: it is served in the page. */
export const googleSiteVerification = 'Qi9zkQa0KL6PUw9ykHryjYopuNZ3pbrjOrVm9Hs9PxQ';

/** hreflang links of the one page, x-default included. */
export const alternateLinks = (site: URL) =>
  [...Object.values(languages), { ...languages[defaultLang], htmlLang: 'x-default' }].map(
    ({ htmlLang, path }) => ({ hreflang: htmlLang, href: new URL(path, site).href }),
  );

/** Drawn by scripts/social/render.mjs. */
export const socialImage = {
  width: 1200,
  height: 630,
  path: (lang: Lang) => `/social/og-${lang}.png`,
};

/** The nav, in page order. */
const sectionIds: SectionId[] = ['casos', 'servicios', 'experiencia', 'contacto'];

const caseList: { id: CaseId; demo: 'seat-map' | 'duplicates'; stack: string[] }[] = [
  {
    id: 'abonos',
    demo: 'seat-map',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Mercado Pago SDK',
      'Python (Pandas)',
      'CSS Print',
    ],
  },
  {
    id: 'expedientes',
    demo: 'duplicates',
    stack: [
      'NestJS',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Docker',
      'TanStack Query',
      'Tailwind CSS',
    ],
  },
];

/** `repo` adds a "view code" link. Only for repositories checked to hold no secrets. */
const projectList: { id: ProjectId; client: string; stack: string[]; repo?: string }[] = [
  {
    id: 'album',
    client: 'Fundación Puerta 18',
    stack: ['PWA', 'localStorage'],
    repo: 'https://github.com/Proyectos-Puerta/AlbumPuerta',
  },
  {
    id: 'eventQueue',
    client: 'Fundación Puerta 18',
    stack: ['Node.js', 'Express', 'Redis', 'WebSockets', 'React'],
  },
];

const jobIds = ['freelance', 'puerta18', 'irsa'] as const;

const educationList = [
  { id: 'engineering', school: 'Universidad Nacional Arturo Jauretche (UNAJ)' },
  { id: 'backend', school: 'Fundación Puerta 18' },
] as const;

const techStackList = [
  {
    id: 'main',
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Node.js',
      'NestJS',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Tailwind CSS',
      'Python',
    ],
  },
  {
    id: 'infrastructure',
    items: [
      'Docker',
      'Redis',
      'WebSockets',
      'Azure DevOps (CI/CD)',
      'Git',
      'GitHub',
      'Linux',
      'Vite',
      'TanStack Query',
      'Zod',
    ],
  },
] as const;

/** Every record here is fictional. */
const recordCodes: RecordCode[] = ['EX-2026-00481502', 'EX-2026-00479318', 'EX-2025-00913077'];
const detector = {
  initialValue: 'ex 2026 481502',
  examples: ['ex 2026 481502', 'EX202500913077', 'EX-2026-00500123'],
};

/** Everything a page needs, in one language. `locale` is what Astro.currentLocale returns. */
export function getContent(locale: string | undefined) {
  const lang: Lang = locale === 'en' ? 'en' : defaultLang;
  const copy = dictionaries[lang];
  const { records, ...detectorCopy } = copy.duplicateDetector;

  return {
    ...copy,
    lang,
    ...languages[lang],
    profile: {
      ...identity,
      ...copy.profile,
      whatsapp: `https://wa.me/${identity.whatsappNumber}?text=${encodeURIComponent(copy.profile.whatsappMessage)}`,
    },
    nav: sectionIds.map((id) => ({ label: copy.nav[id], href: `#${id}` })),
    caseStudies: caseList.map((item) => ({
      resultLabel: copy.caseLabels.result,
      ...item,
      ...copy.caseStudies[item.id],
    })),
    sideProjects: projectList.map((item) => ({ ...item, ...copy.sideProjects[item.id] })),
    services: [
      { ...copy.services.systems, exampleHref: '#expedientes' },
      { ...copy.services.sales, exampleHref: '#abonos' },
      { ...copy.services.maintenance, exampleLink: undefined, exampleHref: undefined },
    ],
    experience: jobIds.map((id) => copy.experience[id]),
    education: educationList.map(({ id, school }) => ({ school, ...copy.education[id] })),
    techStack: techStackList.map(({ id, items }) => ({ group: copy.techStackGroups[id], items })),
    duplicateDetector: {
      ...detectorCopy,
      ...detector,
      records: recordCodes.map((code) => ({ code, ...records[code] })),
    },
  };
}

export type Content = ReturnType<typeof getContent>;
export type CaseStudyContent = Content['caseStudies'][number];
