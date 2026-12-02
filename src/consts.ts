// Site-wide settings. Fill in the TODOs with your own details.
export const SITE = {
  title: 'Simon — Tech Notes',
  author: 'Simon',
  description: {
    en: 'Notes on software development, data engineering, data science, infrastructure and AI.',
    fr: 'Notes sur le développement, le data engineering, la data science, l’infrastructure et l’IA.',
  },
  // Default image for social cards (1200x630), in /public.
  ogImage: '/og-default.png',
};

export const SOCIAL = {
  github: 'https://github.com/SiwonP',
  linkedin: 'https://www.linkedin.com/in/TODO-your-linkedin-handle/',
  email: '', // optional, e.g. 'mailto:you@example.com'
};

// The five areas the blog covers. Each post picks one `category`.
export const CATEGORIES = ['dev', 'data-engineering', 'data-science', 'infra', 'ai'] as const;
export type Category = (typeof CATEGORIES)[number];
