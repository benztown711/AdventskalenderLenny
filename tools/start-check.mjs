// Startseiten-Test: node tools/start-check.mjs
// Prüft den Kalender bei 320, 390 und 1100 px Breite: keine Fehler, kein seitliches Überlaufen,
// Zahnrad öffnet die Einstellungen, der Knobel-Modus schaltet die Knobel-Ecke ein und aus.
// Screenshots: tools/shots/start-<breite>.png und start-<breite>-einstellungen.png
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg' };
const missing = [];
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { missing.push(p); res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;
const shots = path.join(root, 'tools', 'shots'); fs.mkdirSync(shots, { recursive: true });
const browser = await chromium.launch();
let failed = 0;
for (const width of [320, 390, 1100]) {
  const mobile = width < 700;
  const context = await browser.newContext({ viewport: { width, height: mobile ? 700 : 760 }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const over = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  try {
    await page.goto(`${base}/?vorschau=rentier&heute=5`);
    await page.waitForSelector('.door', { timeout: 4000 });
    await page.waitForTimeout(400);
    if (await over() > 0) errors.push(`Startseite läuft seitlich um ${await over()}px über`);
    if (!(await page.locator('.sub').innerText()).includes('U11')) errors.push('Mannschafts-Zeile fehlt');
    if (await page.locator('.door').count() !== 24) errors.push('nicht genau 24 Türchen');
    await page.screenshot({ path: path.join(shots, `start-${width}.png`), fullPage: true });
    await page.locator('#gear').click();
    await page.waitForSelector('.set-card', { timeout: 3000 });
    await page.waitForTimeout(300);
    if (await over() > 0) errors.push(`Einstellungen laufen seitlich um ${await over()}px über`);
    await page.screenshot({ path: path.join(shots, `start-${width}-einstellungen.png`) });
    await page.locator('#set-knobel').click();
    if (!(await page.locator('#knobel').count())) errors.push('Knobel-Modus an: Knobel-Ecke erscheint nicht');
    await page.locator('#set-knobel').click();
    if (await page.locator('#knobel').count()) errors.push('Knobel-Modus aus: Knobel-Ecke bleibt sichtbar');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.set-card', { state: 'detached', timeout: 2000 });
    for (const f of ['manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'audio/tuerchen-auf-herzen-weit-download.mp3']) {
      if (!fs.existsSync(path.join(root, f))) errors.push('Datei fehlt: ' + f);
    }
  } catch (e) { errors.push('ablauf: ' + e.message.split('\n')[0]); }
  if (missing.length) errors.push('nicht gefunden: ' + [...new Set(missing)].join(', '));
  console.log(`Startseite ${width}px: ${errors.length ? 'FEHLER\n  ' + [...new Set(errors)].join('\n  ') : 'ok'}`);
  if (errors.length) failed++;
  await context.close();
}
await browser.close(); server.close();
process.exit(failed ? 1 : 0);
