import rss from '@astrojs/rss';
import { SITE } from '../consts';
import { url, type Lang } from '../i18n/ui';
import { getPosts, postSlug } from './posts';

export async function buildFeed(lang: Lang, site: URL) {
  const posts = await getPosts(lang);
  return rss({
    title: `${SITE.title}${lang === 'fr' ? ' (FR)' : ''}`,
    description: SITE.description[lang],
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: url(lang, `blog/${postSlug(post)}`),
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>${lang === 'fr' ? 'fr-FR' : 'en-US'}</language>`,
  });
}
