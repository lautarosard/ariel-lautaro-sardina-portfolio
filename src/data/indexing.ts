/** What search engines are told. Both files follow the single `indexable` switch. */

interface Alternate {
  hreflang: string;
  href: string;
}

/** Crawling stays allowed while indexing is off, so that robots can see the noindex. */
export function robotsTxt(indexable: boolean, sitemapUrl: string): string {
  const lines = ['User-agent: *', 'Allow: /'];
  if (indexable) lines.push('', `Sitemap: ${sitemapUrl}`);
  return `${lines.join('\n')}\n`;
}

/** One entry per page, each listing every language version, itself included. */
export function sitemapXml(pages: string[], alternates: Alternate[]): string {
  const links = alternates
    .map(
      ({ hreflang, href }) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
    )
    .join('\n');
  const urls = pages.map((page) => `  <url>\n    <loc>${page}</loc>\n${links}\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}
