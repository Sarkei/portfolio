/**
 * Bildschirmfotos für README und Projektkarten.
 *
 * Voraussetzung: Playwright mit Chromium (`npm i -D playwright && npx playwright install chromium`
 * oder der Container `mcr.microsoft.com/playwright`).
 *
 *   node scripts/screenshots.mjs                    # gegen die Live-Seite
 *   BASIS=http://localhost:4173 node scripts/screenshots.mjs
 *
 * Bilder landen in docs/bilder/ (hell/dunkel, Handy und Desktop).
 */
import { chromium, devices } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASIS = process.env.BASIS || 'https://portfolio.nas-timgreen.com';
const AUS = process.env.AUS || 'docs/bilder';
const HANDY = devices['Pixel 7'].userAgent;
const DESKTOP =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36';

mkdirSync(AUS, { recursive: true });

const faelle = [
  { name: 'startseite-desktop-hell', pfad: '/', ua: DESKTOP, breite: 1440, hoehe: 900, mobil: false, schema: 'light' },
  { name: 'startseite-desktop-dunkel', pfad: '/', ua: DESKTOP, breite: 1440, hoehe: 900, mobil: false, schema: 'dark' },
  { name: 'startseite-mobil-hell', pfad: '/', ua: HANDY, breite: 390, hoehe: 844, mobil: true, schema: 'light' },
  { name: 'projekte-desktop-dunkel', pfad: '/#/projekte', ua: DESKTOP, breite: 1440, hoehe: 900, mobil: false, schema: 'dark' },
  { name: 'projekt-detail-desktop-hell', pfad: '/#/projekte/meal-planner', ua: DESKTOP, breite: 1440, hoehe: 900, mobil: false, schema: 'light' },
];

const browser = await chromium.launch();
const bericht = [];

for (const fall of faelle) {
  const kontext = await browser.newContext({
    userAgent: fall.ua,
    viewport: { width: fall.breite, height: fall.hoehe },
    deviceScaleFactor: fall.mobil ? 2 : 1,
    isMobile: fall.mobil,
    hasTouch: fall.mobil,
    colorScheme: fall.schema,
    locale: 'de-DE',
  });
  const seite = await kontext.newPage();
  const fehler = [];
  seite.on('pageerror', (e) => fehler.push(String(e)));
  seite.on('response', (r) => {
    if (r.status() >= 400) fehler.push(`${r.status()} ${r.url()}`);
  });

  await seite.goto(BASIS + fall.pfad, { waitUntil: 'networkidle' });
  await seite.evaluate(() => document.fonts.ready);
  await seite.waitForTimeout(700);
  await seite.screenshot({ path: `${AUS}/${fall.name}.png` });

  const querscrollen = await seite.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  bericht.push({ fall: fall.name, fehler, querscrollen });
  await kontext.close();
}

await browser.close();
console.log(JSON.stringify(bericht, null, 2));
