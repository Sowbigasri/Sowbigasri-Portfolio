// Portfolio Constants

export const SITE_CONFIG = {
  title: 'Premium Portfolio - SignBridge',
  description: 'Professional portfolio showcasing software engineering excellence',
  author: 'Your Name',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ogImage: '/og-image.jpg',
};

export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    icon: 'Github',
    url: 'https://github.com',
    color: 'text-neon-blue',
  },
  {
    label: 'LinkedIn',
    icon: 'Linkedin',
    url: 'https://linkedin.com',
    color: 'text-aurora-blue',
  },
  {
    label: 'Twitter',
    icon: 'Twitter',
    url: 'https://twitter.com',
    color: 'text-neon-cyan',
  },
  {
    label: 'Email',
    icon: 'Mail',
    url: 'mailto:your.email@example.com',
    color: 'text-neon-pink',
  },
];

export const COLOR_PALETTE = {
  primary: {
    blue: '#0ea5e9',
    purple: '#a855f7',
    pink: '#ec4899',
  },
  secondary: {
    cyan: '#06b6d4',
    neonBlue: '#00d9ff',
    neonPurple: '#8b5cf6',
  },
  dark: {
    bg: '#0a0e27',
    primary: '#1a1f3a',
    secondary: '#16213e',
  },
  text: {
    primary: '#ffffff',
    secondary: '#b4c1d6',
    tertiary: '#8a96ab',
  },
};

export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 0.9,
    verySlow: 1.2,
  },
  delay: {
    minimal: 0.05,
    small: 0.1,
    medium: 0.2,
    large: 0.3,
  },
  ease: {
    in: [0.42, 0, 1, 1],
    out: [0, 0, 0.58, 1],
    inOut: [0.42, 0, 0.58, 1],
  },
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const CONTACT_INFO = {
  email: 'your.email@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  timezone: 'PST',
};

export const EDUCATION = {
  school: 'University Name',
  degree: 'Bachelor of Science',
  field: 'Computer Science',
  year: '2020',
  gpa: '3.8/4.0',
};

export const EXTERNAL_LINKS = {
  resume: '/resume.pdf',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  portfolio: 'https://yourportfolio.com',
};

export const ANIMATION_VARIANTS = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideIn: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  slideInLeft: {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  },
  slideInRight: {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  },
};
