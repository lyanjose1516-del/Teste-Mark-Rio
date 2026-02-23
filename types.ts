export type ThemeColor = 'blue' | 'green' | 'indigo' | 'rose' | 'amber' | 'slate';

export interface SectionItem {
  title: string;
  description: string;
  icon?: string;
}

export interface SectionContent {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  items?: SectionItem[];
  copyright?: string;
}

export type SectionType = 'hero' | 'features' | 'testimonials' | 'cta' | 'footer';

export interface Section {
  type: SectionType;
  content: SectionContent;
}

export interface GeneratedSiteData {
  siteName: string;
  theme: ThemeColor;
  sections: Section[];
}
