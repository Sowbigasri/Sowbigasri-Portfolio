// Common types for the portfolio

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  techs: string[];
  github: string;
  live: string;
  featured?: boolean;
}

export interface Certificate {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
  image: string;
}

export interface Experience {
  period: string;
  title: string;
  company: string;
  description: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Achievement {
  title: string;
  description: string;
  date: string;
}

export interface Repository {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
  topics: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
