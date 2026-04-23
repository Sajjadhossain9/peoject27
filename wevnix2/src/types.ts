export type Lang = 'en' | 'bn';
export type Theme = 'light' | 'dark';

export interface Service {
  id: string;
  icon: string;
  title: { en: string; bn: string };
  desc: { en: string; bn: string };
  category: 'Development' | 'Design' | 'AI & Automation' | 'Marketing' | 'Data' | 'Support';
}

export interface Solution {
  id: string;
  icon: string;
  title: { en: string; bn: string };
  desc: { en: string; bn: string };
  features: { en: string[]; bn: string[] };
}

export interface PricingPlan {
  id: string;
  name: { en: string; bn: string };
  tagline: { en: string; bn: string };
  priceBDT: number;
  monthly?: boolean;
  popular?: boolean;
  features: { en: string[]; bn: string[] };
  cta: { en: string; bn: string };
}

export interface Project {
  id: string;
  title: string;
  url: string;
  category: string;
  description: { en: string; bn: string };
  challenge: { en: string; bn: string };
  solution: { en: string; bn: string };
  result: { en: string; bn: string };
  tags: string[];
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: { en: string; bn: string };
  rating: number;
  avatarColor: string;
}

export interface FAQ {
  id: string;
  q: { en: string; bn: string };
  a: { en: string; bn: string };
}
