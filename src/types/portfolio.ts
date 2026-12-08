export type Language = 'en' | 'id';

export type ProjectFilter = 'ALL' | 'AI / CV' | 'WEB / FULL-STACK' | 'SYSTEMS / CLI';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface ServiceItem {
  index: string;
  artKey: string;
  title: string;
  caption: LocalizedText;
  tag: string;
}

export interface ProjectItem {
  id: string;
  artKey: string;
  index: string;
  title: string;
  year: string;
  filterCategory: Exclude<ProjectFilter, 'ALL'>;
  category: LocalizedText;
  role: LocalizedText;
  stack: string[];
  summary: LocalizedText;
  architecture: LocalizedText;
  highlights: LocalizedList;
  repo: string;
}

export interface DarkShowcaseCard {
  id: string;
  artKey: string;
  badge: string;
  title: string;
  subtitle: string;
  glow: string;
  borderHover: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: LocalizedText;
  note: LocalizedText;
}

export interface CertificationItem {
  date: string;
  title: string;
  detail: LocalizedText;
}

export interface ArsenalGroup {
  index: string;
  group: string;
  items: string[];
}