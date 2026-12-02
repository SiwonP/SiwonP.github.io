import { CATEGORIES, type Category } from '../consts';

export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.blog': 'Posts',
    'nav.about': 'About',
    'nav.rss': 'RSS',
    'home.intro': 'Hi, I’m Simon. I write about software development, data engineering, data science, infrastructure and AI — what I build, what breaks, and what I learn along the way.',
    'home.latest': 'Latest posts',
    'home.areas': 'Topics',
    'blog.all': 'All posts',
    'blog.empty': 'No posts yet.',
    'post.published': 'Published',
    'post.updated': 'Updated',
    'post.readIn': 'Also available in',
    'post.tags': 'Tags',
    'category.title': 'Category',
    'tag.title': 'Tag',
    'lang.switch': 'Français',
    '404.title': 'Page not found',
    '404.back': 'Back to home',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.blog': 'Articles',
    'nav.about': 'À propos',
    'nav.rss': 'RSS',
    'home.intro': 'Salut, moi c’est Simon. J’écris sur le développement, le data engineering, la data science, l’infrastructure et l’IA : ce que je construis, ce qui casse, et ce que j’en apprends.',
    'home.latest': 'Derniers articles',
    'home.areas': 'Thèmes',
    'blog.all': 'Tous les articles',
    'blog.empty': 'Pas encore d’articles.',
    'post.published': 'Publié le',
    'post.updated': 'Mis à jour le',
    'post.readIn': 'Aussi disponible en',
    'post.tags': 'Tags',
    'category.title': 'Catégorie',
    'tag.title': 'Tag',
    'lang.switch': 'English',
    '404.title': 'Page introuvable',
    '404.back': 'Retour à l’accueil',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export const categoryLabels: Record<Lang, Record<Category, string>> = {
  en: {
    dev: 'Software development',
    'data-engineering': 'Data engineering',
    'data-science': 'Data science',
    infra: 'Infrastructure',
    ai: 'AI',
  },
  fr: {
    dev: 'Développement',
    'data-engineering': 'Data engineering',
    'data-science': 'Data science',
    infra: 'Infrastructure',
    ai: 'IA',
  },
};

export { CATEGORIES };

export function t(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[DEFAULT_LANG][key];
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Build an internal URL for a language, honouring the site base path. */
export function url(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const prefix = lang === DEFAULT_LANG ? '' : `/${lang}`;
  const full = `${BASE}${prefix}/${clean}`;
  return full.endsWith('/') || clean.includes('.') ? full : `${full}/`;
}

/** Path without base and language prefix, e.g. '/blog/hello-world/'. */
export function stripLang(pathname: string): string {
  let p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  for (const l of LANGS) {
    if (l !== DEFAULT_LANG && (p === `/${l}` || p.startsWith(`/${l}/`))) p = p.slice(l.length + 1);
  }
  return p || '/';
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function slugifyTag(tag: string) {
  return tag
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
