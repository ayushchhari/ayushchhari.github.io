// After the build: give Research, Events and Treks their own addresses (dist/<name>/index.html).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.ayushchhari.com/';
const PAGES = {
  research: ['Research', 'New particle formation precursors at Sonipat in the Indo-Gangetic Plain, measured with nitrate CI-APi-TOF mass spectrometry.'],
  events: ['Posters and events', 'Conference posters, talks and milestones of Ayush Chhari, atmospheric scientist.'],
  treks: ['Treks', 'Himalayan treks and Finnish forest walks, photographed by Ayush Chhari.'],
};
const home = readFileSync('dist/index.html', 'utf8');
for (const [name, [title, text]] of Object.entries(PAGES)) {
  const full = `${title} · Ayush Chhari`;
  const html = home
    .replace('<meta charset="utf-8">', '<meta charset="utf-8"><base href="../">')
    .replace(/<title>[^<]*<\/title>/, `<title>${full}</title>`)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, `$1${text}`)
    .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, `$1${full}`)
    .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")[^"]*/g, `$1${SITE}${name}/`)
    .replace(/<h1>Ayush Chhari<\/h1>\s*<p>[\s\S]*?<\/p>/, `<h1>${full}</h1>\n<p>${text}</p>`);
  mkdirSync(`dist/${name}`, { recursive: true });
  writeFileSync(`dist/${name}/index.html`, html);
}
console.log('pages written:', Object.keys(PAGES).join(', '));
