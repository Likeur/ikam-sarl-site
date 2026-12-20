// Génère l'image d'aperçu de partage (Open Graph) : public/og-image.png, 1200×630.
// Usage : npm run og   (nécessite Google Chrome installé)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { symbol, word } from '../src/data/logo.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const font = join(root, 'node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2');
const out = join(root, 'public/og-image.png');

const paths = (list) => list.map((d) => `<path d="${d}"/>`).join('');

const html = /* html */ `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<style>
  @font-face { font-family: Montserrat; src: url('${pathToFileURL(font)}') format('woff2'); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { position: relative; background: #092A3B; color: #fff; font-family: Montserrat, sans-serif; }
  .bg { position: absolute; inset: 0; }
  .glow { position: absolute; right: -180px; bottom: -260px; width: 900px; height: 900px; border-radius: 50%;
          background: radial-gradient(closest-side, rgba(217,167,90,.20), rgba(217,167,90,0)); }
  .content { position: absolute; left: 72px; top: 64px; bottom: 72px; width: 780px; display: flex; flex-direction: column; }
  .logo { align-self: flex-start; height: 44px; width: 223px; }
  h1 { margin-top: auto; font-size: 50px; line-height: 1.14; white-space: nowrap; font-weight: 700; letter-spacing: -0.015em; }
  h1 .gold { color: #D9A75A; }
  p { margin-top: 26px; font-size: 22px; white-space: nowrap; font-weight: 500; color: rgba(255,255,255,.72); }
  .symbol { position: absolute; right: 64px; top: 50%; transform: translateY(-44%); width: 290px; }
  .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: #D9A75A; }
</style></head>
<body>
  <svg class="bg" viewBox="0 0 1200 630" fill="none" stroke="#D9A75A" stroke-opacity=".16" stroke-width="1.2">
    <circle cx="930" cy="760" r="210"/><circle cx="930" cy="760" r="350"/>
    <circle cx="930" cy="760" r="510"/><circle cx="930" cy="760" r="690"/>
    <path d="M930 760 L930 0"/>
  </svg>
  <div class="glow"></div>

  <svg class="symbol" viewBox="0 0 115.61 78.85">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ECC98F"/><stop offset=".55" stop-color="#D9A75A"/><stop offset="1" stop-color="#B98942"/>
      </linearGradient>
    </defs>
    <g fill="url(#g)">${paths(symbol)}</g>
  </svg>

  <div class="content">
    <svg class="logo" viewBox="0 0 399.06 78.85">
      <g fill="#D9A75A">${paths(symbol)}</g><g fill="#fff">${paths(word)}</g>
    </svg>
    <h1>Construire des opportunités,<br><span class="gold">développer des solutions,</span><br>créer de la valeur.</h1>
    <p>Entreprise multisectorielle · RD Congo</p>
  </div>
  <div class="bar"></div>
</body></html>`;

const chrome =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'ikam-og-'));
try {
  const page = join(dir, 'og.html');
  writeFileSync(page, html);
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--allow-file-access-from-files',
    '--virtual-time-budget=3000',
    `--user-data-dir=${join(dir, 'profile')}`,
    '--window-size=1200,630',
    `--screenshot=${join(dir, 'og.png')}`,
    pathToFileURL(page).href,
  ], { stdio: 'ignore' });
  copyFileSync(join(dir, 'og.png'), out);
  console.log('Image générée :', out);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
