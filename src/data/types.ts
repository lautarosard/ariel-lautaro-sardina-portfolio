/**
 * Shape of the translatable copy. Both languages implement `Copy`, so the compiler
 * fails when a string is missing in either one. Values that do not change by
 * language live in portfolio.ts.
 */

export type Lang = 'es' | 'en';

export type SectionId = 'casos' | 'servicios' | 'experiencia' | 'contacto';
export type CaseId = 'abonos' | 'expedientes';
export type ProjectId = 'album' | 'eventQueue';
export type JobId = 'freelance' | 'puerta18' | 'irsa';
export type EducationId = 'engineering' | 'backend';
export type StackGroupId = 'main' | 'infrastructure';
export type ShotId = 'panel' | 'phone' | 'list' | 'history';
export type RecordCode = 'EX-2026-00481502' | 'EX-2026-00479318' | 'EX-2025-00913077';

export interface Highlight {
  title: string;
  detail: string;
}

export interface CaseCopy {
  title: string;
  client: string;
  status: string;
  problem: string;
  solution: string;
  result: string;
  highlights: [Highlight, Highlight, Highlight, Highlight];
}

interface ServiceCopy {
  title: string;
  description: string;
}

export interface SeatMapCopy {
  label: string;
  stage: string;
  caption: string;
  names: { stalls: string; box: string; upper: string };
  messages: { boxSelected: string; seatSelected: string; sold: string };
  /** Spoken while moving with the keyboard, so the state never depends on colour. */
  focusStates: { free: string; sold: string; selected: string };
}

export interface DetectorCopy {
  label: string;
  messages: { duplicate: string; new: string; incomplete: string };
  caption: string;
}

export interface Copy {
  seo: { title: string; description: string; imageAlt: string };
  notFound: { title: string; home: string };
  profile: { role: string; location: string; whatsappMessage: string };
  nav: Record<SectionId, string>;
  hero: {
    availability: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    cvCta: string;
    /** Used when the only PDF is in the other language. */
    cvCtaSpanishOnly: string;
  };
  seatMap: SeatMapCopy;
  caseLabels: {
    heading: string;
    problem: string;
    solution: string;
    result: string;
    technical: string;
    /** Opens the collapsed block that `technical` names. */
    showTechnical: string;
    sideProjects: string;
    repoLink: string;
  };
  caseStudies: {
    /** Replaces the default result label: this case is not in production yet. */
    abonos: CaseCopy & { resultLabel: string };
    expedientes: CaseCopy;
  };
  screenshots: {
    /** Says that the data on screen is invented. */
    note: string;
    enlarge: string;
    close: string;
    /** The dialog's toggle: show the image at its real size, or fit it back. */
    fullSize: string;
    fit: string;
    images: Record<ShotId, { caption: string; alt: string }>;
  };
  ticket: {
    title: string;
    disclaimer: string;
    /** `{map}` is replaced by the link to the seat map. */
    caption: string;
    captionLink: string;
  };
  duplicateDetector: DetectorCopy & {
    records: Record<RecordCode, { title: string; date: string }>;
  };
  sideProjects: Record<ProjectId, { title: string; summary: string }>;
  servicesHeading: string;
  services: {
    systems: ServiceCopy & { exampleLink: string };
    sales: ServiceCopy & { exampleLink: string };
    maintenance: ServiceCopy;
  };
  experienceLabels: { heading: string; education: string };
  experience: Record<JobId, { role: string; company: string; period: string; description: string }>;
  education: Record<EducationId, { degree: string; period: string }>;
  techStackGroups: Record<StackGroupId, string>;
  contact: {
    heading: string;
    lead: string;
    whatsappCta: string;
    copyEmailCta: string;
    copiedMessage: string;
    copyFailedMessage: string;
  };
  a11y: { skipLink: string; mainNav: string; darkMode: string; language: string };
}
