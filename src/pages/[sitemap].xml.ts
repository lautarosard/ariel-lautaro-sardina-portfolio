import type { APIRoute } from 'astro';
import { sitemapXml } from '../data/indexing';
import { alternateLinks, indexable, languages } from '../data/portfolio';

// A dynamic route, so that no sitemap is built while indexing is off.
export const getStaticPaths = () => (indexable ? [{ params: { sitemap: 'sitemap' } }] : []);

export const GET: APIRoute = ({ site }) => {
  const pages = Object.values(languages).map(({ path }) => new URL(path, site).href);
  return new Response(sitemapXml(pages, alternateLinks(site!)));
};
