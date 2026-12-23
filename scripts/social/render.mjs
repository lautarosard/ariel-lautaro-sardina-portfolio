/**
 * Draws the sharing images (one per language) and the Apple touch icon with a headless
 * Chromium browser, and writes them to public/. Run with `pnpm social`; set CHROME_PATH
 * if the browser is not found.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildPlaces, SEAT_RADIUS } from '../../src/components/demos/seatGeometry.ts';
import { en } from '../../src/data/en.ts';
import { es } from '../../src/data/es.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (path) => readFileSync(join(root, path), 'utf8');

const browser = [
  process.env.CHROME_PATH,
  join(process.env['ProgramFiles(x86)'] ?? '', 'Microsoft/Edge/Application/msedge.exe'),
  join(process.env.ProgramFiles ?? '', 'Google/Chrome/Application/chrome.exe'),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('No browser found: set CHROME_PATH.');

const temp = mkdtempSync(join(tmpdir(), 'social-'));

function screenshot(html, out, width, height) {
  const page = join(temp, 'page.html');
  writeFileSync(page, html);
  execFileSync(browser, [
    '--headless=new',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--default-background-color=00000000',
    '--virtual-time-budget=2000',
    `--user-data-dir=${join(temp, 'profile')}`,
    `--window-size=${width},${height}`,
    `--screenshot=${join(root, out)}`,
    pathToFileURL(page).href,
  ]);
  console.log(`${out}: ${Math.round(statSync(join(root, out)).size / 1024)} KB`);
}

// The light value of each colour token, taken from the site's stylesheet.
const tokens = [
  ...read('src/styles/global.css').matchAll(/(--color-[a-z-]+): (?:light-dark\()?(#[0-9a-f]+)/g),
]
  .map(([, name, value]) => `${name}: ${value};`)
  .join(' ');

const font = `data:font/woff2;base64,${readFileSync(
  join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'),
).toString('base64')}`;

/** The stalls, boxes and upper tier of the demo, with one box selected. */
function seatMap() {
  const shapes = buildPlaces().map((place) => {
    const selected = place.id === 'box-4';
    const fill = `var(--color-${selected ? 'accent' : place.sold ? 'brand-deep' : 'brand-soft'})`;
    const outline = selected
      ? 'stroke="var(--color-on-brand)" stroke-width="12" paint-order="stroke"'
      : '';
    return place.section === 'box'
      ? `<rect x="${place.x - 26}" y="${place.y - 15}" width="52" height="30" rx="7" transform="rotate(${place.angle} ${place.x} ${place.y})" fill="${fill}" ${outline}/>`
      : `<circle cx="${place.x}" cy="${place.y}" r="${SEAT_RADIUS}" fill="${fill}"/>`;
  });
  // A crop of the left half: the image shows part of the map, large enough to read small.
  return `<svg viewBox="40 80 400 400">${shapes.join('')}</svg>`;
}

const template = read('scripts/social/template.html');
for (const [lang, copy] of [
  ['es', es],
  ['en', en],
]) {
  const values = {
    lang,
    tokens,
    font,
    name: 'Lautaro Sardina',
    title: copy.hero.title,
    map: seatMap(),
  };
  const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
  screenshot(html, `public/social/og-${lang}.png`, 1200, 630);
}

// iOS rounds the corners itself, so the icon goes on a square.
const icon = read('public/favicon.svg').replace(' rx="7"', '');
screenshot(
  `<!doctype html><style>body{margin:0}svg{display:block;width:180px;height:180px}</style>${icon}`,
  'public/apple-touch-icon.png',
  180,
  180,
);

rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
