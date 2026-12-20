import { LucideIcon } from 'lucide-react';

export type Language = 'pt' | 'en' | 'es';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  dataScope: string;
  keyResult: string;
  problem: string;
  approach: string;
  impact: string;
  metricBadge: string;
  year: string;
  tags: string[];
  link: string;
  notebookLink?: string;
  icon: LucideIcon;
  category: 'BI & Analytics' | 'Machine Learning';
  featured?: boolean;
  coverImage?: string;
  hasDemo?: boolean;
}

export interface SkillPillar {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  highlight: string;
  bullets: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}

export interface Translation {
  metaTitle: string;
  nav: {
    work: string;
    experience: string;
    education: string;
    about: string;
    contact: string;
  };
  hero: {
    status: string;
    locationBadge: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    btnProject: string;
    btnContact: string;
    stats: {
      value: string;
      label: string;
      sub: string;
    }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featuredBadge: string;
    filterAll: string;
    filterBI: string;
    filterML: string;
    btnCaseStudy: string;
    btnLiveDemo: string;
    btnGitHub: string;
    cardDataLabel: string;
    cardResultLabel: string;
    moreOnGitHub: string;
    modalProblem: string;
    modalApproach: string;
    modalImpact: string;
    modalOpenRepo: string;
    modalOpenNotebook: string;
    modalClose: string;
  };
  education: {
    eyebrow: string;
    title: string;
    degreeTitle: string;
    degreeMeta: string;
    techDegreeTitle: string;
    techDegreeMeta: string;
    certTitle: string;
    langTitle: string;
    languages: {
      name: string;
      level: string;
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2Start: string;
    p2Bold: string;
    p2End: string;
    pillarCardTitle: string;
    pillarLeftTitle: string;
    pillarLeftItems: string[];
    pillarRightTitle: string;
    pillarRightItems: string[];
    pillarResultLabel: string;
    pillarResultText: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    text: string;
    availabilityBadge: string;
    btnLinkedIn: string;
    btnEmail: string;
    btnCopyEmail: string;
    copiedLabel: string;
    cvNote: string;
  };
  footer: {
    rights: string;
    location: string;
  };
}
