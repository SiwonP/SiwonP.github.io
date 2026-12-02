import { CATEGORIES } from '../consts';
import { slugifyTag, type Lang } from '../i18n/ui';
import { getPosts, postSlug } from './posts';

export async function postPaths(lang: Lang) {
  const posts = await getPosts(lang);
  return posts.map((post) => ({ params: { slug: postSlug(post) }, props: { post } }));
}

export function categoryPaths() {
  return CATEGORIES.map((category) => ({ params: { category }, props: { category } }));
}

export async function tagPaths(lang: Lang) {
  const posts = await getPosts(lang);
  const byTag = new Map<string, { tag: string; posts: typeof posts }>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const key = slugifyTag(tag);
      if (!byTag.has(key)) byTag.set(key, { tag, posts: [] });
      byTag.get(key)!.posts.push(post);
    }
  }
  return [...byTag].map(([key, v]) => ({ params: { tag: key }, props: v }));
}
