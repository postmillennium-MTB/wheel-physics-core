// usage: JSDOM=<path to jsdom/lib/api.js> node page_text.mjs <built page .html> <keyword|keyword|...>
// Mounts a tool's built page in jsdom (not a real browser: no layout, no mobile)
// with its default build, and prints the page text around each keyword, so the
// numbers it shows can be read against the engine. The README's Results list
// the keywords used and what the page showed.
import { readFileSync } from 'node:fs';
const { JSDOM, VirtualConsole } = await import(process.env.JSDOM);
const html = readFileSync(process.argv[2], 'utf-8');
const errors = [], vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push(String(e.message || e)));
const dom = new JSDOM(html, { url: 'https://example.com/page/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
dom.window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
dom.window.HTMLElement.prototype.getBoundingClientRect = () => ({ width: 600, height: 400, top: 0, left: 0, right: 600, bottom: 400, x: 0, y: 0, toJSON() {} });
await new Promise(r => setTimeout(r, 800));
const t = dom.window.document.body.textContent.replace(/\s+/g, ' ');
for (const kw of (process.argv[3] || 'kgf').split('|')) {
  let i = -1, n = 0;
  while ((i = t.indexOf(kw, i + 1)) >= 0 && n++ < 3) console.log(`[${kw}]`, t.slice(i, i + 300));
}
console.log('script errors:', errors.length ? errors : 'none');
dom.window.close();
