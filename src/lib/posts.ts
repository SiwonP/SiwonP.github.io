import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

export const postLang = (p: Post) => p.id.split('/')[0] as Lang;
export const postSlug = (p: Post) => p.id.split('/').slice(1).join('/');

/** Published posts for a language, newest first. Drafts show only in `astro dev`. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    (p) => postLang(p) === lang && (import.meta.env.DEV || !p.data.draft),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** The same post in the other languages, if translated. */
export async function getTranslations(post: Post): Promise<Post[]> {
  const slug = postSlug(post);
  const all = await getCollection('blog', (p) => !p.data.draft || import.meta.env.DEV);
  return all.filter((p) => postSlug(p) === slug && p.id !== post.id);
}
