/** Identity, contact details and page-level copy shared by the portfolio and the CV. */
import type { IconName } from '@/lib/icons';
import type { Link } from './types';

export const person: {
  name: string;
  location: string;
  email: string;
  website: string;
  github: string;
  linkedin?: string;
} = {
  name: 'Kefan Zhao',
  location: 'Singapore',
  email: 'Kefan_Zhao@u.nus.edu',
  website: 'https://chnyei.github.io',
  github: 'https://github.com/chnyei',
};

export const seo = {
  title: 'Kefan Zhao — Robotics & Embodied AI',
  description:
    'Kefan Zhao — Legged manipulation, whole-body MPC & reinforcement learning, dynamic motion planning, and dexterous manipulation.',
  ogDescription:
    'Robotics and embodied AI portfolio of Kefan Zhao at NUS CoreLab and Advanced Robotics Centre.',
  themeColor: '#f7f9fc',
} as const;

export const nav: Link[] = [
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
];

export const profile = {
  avatar: { src: '/assets/icons/avatar-kz.svg', alt: 'Kefan Zhao' },
  role: 'M.Sc. Robotics · National University of Singapore',
  links: [
    { icon: 'mail', label: 'Email', href: `mailto:${person.email}` },
    { icon: 'github', label: 'GitHub', href: person.github, external: true },
  ] satisfies (Link & { icon: IconName })[],
};

export const hero = {
  eyebrow: 'Robotics · Legged Manipulation · Embodied AI',
  /** One plain line under the name. */
  tagline:
    'I build whole-body control, motion planning, and learning systems for legged, dexterous, and arm robots.',
  /** Scannable facts instead of paragraphs. `live` marks the availability line. */
  facts: [
    { term: 'Now', value: 'M.Sc. Robotics at NUS · CoreLab & Advanced Robotics Centre' },
    {
      term: 'Research',
      value: 'Policy-aware whole-body MPC + RL for legged manipulation & dynamic arm planning',
    },
    { term: 'Based in', value: person.location },
    { term: 'Open to', value: 'Robotics, embodied AI, and control/RL research opportunities', live: true },
  ] as { term: string; value: string; live?: boolean }[],
  /** Background film: an illustration of the research theme, labelled as such on the page. */
  film: {
    src: '/assets/media/dynur/arm-studio.mp4',
    poster: '/assets/media/dynur/arm-studio-poster.webp',
    note: 'Illustration · whole-arm avoidance',
    href: '/projects/dynamic-manipulator-planning.html',
  },
};

export const footer = {
  text: 'Robotics and embodied AI portfolio. Built with Astro.',
  links: [
    { label: 'Email', href: `mailto:${person.email}` },
    { label: 'GitHub', href: person.github },
  ] satisfies Link[],
};
