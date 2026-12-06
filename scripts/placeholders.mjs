// Generează imagini temporare pentru orice fișier din /images/uploads referit în conținut, dar lipsă.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = [...walk(join(root, 'src/content')), ...walk(join(root, 'src/data'))];
const refs = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/\/images\/uploads\/([\w.-]+\.(?:jpe?g|png|webp))/gi)) refs.add(m[1]);
let n = 0;
for (const name of refs) {
  const out = join(root, 'public/images/uploads', name);
  if (existsSync(out)) continue;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8eefb"/><stop offset="1" stop-color="#efe9de"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><g transform="translate(560 380)" fill="none" stroke="#264bb5" stroke-opacity=".35" stroke-width="3"><path d="M12 6c-5 0-8 4-8 9 0 6 3 9 4 14s2 13 5.5 13S17 36 18 32.5c.6-2.3 1.2-3.5 2-3.5s1.4 1.2 2 3.5C23 36 23 42 26.5 42S31 34 32 29s4-8 4-14c0-5-3-9-8-9-3.6 0-5.4 2-8 2s-4.4-2-8-2z" transform="scale(2)"/></g></svg>`;
  const img = sharp(Buffer.from(svg));
  await (extname(name).toLowerCase() === '.png' ? img.png() : img.jpeg({ quality: 70 })).toFile(out);
  n++;
}
console.log(`referințe: ${refs.size}, placeholder-e create: ${n}`);
