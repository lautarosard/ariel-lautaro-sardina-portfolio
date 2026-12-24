import type { APIRoute } from 'astro';
import { robotsTxt } from '../data/indexing';
import { indexable } from '../data/portfolio';

export const GET: APIRoute = ({ site }) =>
  new Response(robotsTxt(indexable, new URL('/sitemap.xml', site).href));
