import { describe, expect, test } from 'vitest';
import { robotsTxt, sitemapXml } from './indexing';
import { alternateLinks } from './portfolio';

const site = 'https://example.com';
const sitemap = `${site}/sitemap.xml`;

describe('robotsTxt', () => {
  test('points to the sitemap only when indexing is on', () => {
    expect(robotsTxt(true, sitemap)).toContain(`Sitemap: ${sitemap}`);
    expect(robotsTxt(false, sitemap)).not.toContain('Sitemap');
  });

  test('never blocks crawling, which would hide the noindex', () => {
    expect(robotsTxt(false, sitemap)).toContain('Allow: /');
    expect(robotsTxt(false, sitemap)).not.toContain('Disallow');
  });
});

describe('alternate links', () => {
  test('cover es-AR, en and x-default with absolute URLs', () => {
    expect(alternateLinks(new URL(site))).toEqual([
      { hreflang: 'es-AR', href: `${site}/` },
      { hreflang: 'en', href: `${site}/en/` },
      { hreflang: 'x-default', href: `${site}/` },
    ]);
  });

  test('are repeated for every page of the sitemap', () => {
    const xml = sitemapXml([`${site}/`, `${site}/en/`], alternateLinks(new URL(site)));
    expect(xml.match(/<loc>/g)).toHaveLength(2);
    expect(xml.match(/<xhtml:link /g)).toHaveLength(6);
  });
});
