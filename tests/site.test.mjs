import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const origin = 'https://portfolio.test';
const base = (process.env.SITE_BASE ?? '').replace(/\/$/, '');
const projects = (locale) => readdirSync(new URL(`../src/content/projects/${locale}/`, import.meta.url)).sort();
const routes = ['', 'slides/', 'projects/', ...projects('en').map((file) => `projects/${file.replace(/\.md$/, '')}/`)];

test('both languages have the same project files', () => {
  assert.deepEqual(projects('en'), projects('it'));
});

test('private configuration and original artwork are not published', () => {
  assert.ok(!existsSync(new URL('.env', dist)));
  assert.ok(!existsSync(new URL('src/assets/', dist)));
  assert.ok(!readdirSync(new URL('_astro/', dist)).some((file) => /alterego|overall.idea/.test(file)));
});

for (const locale of ['en', 'it']) {
  for (const route of routes) {
    const path = `${locale === 'en' ? '' : 'it/'}${route}`;
    test(`/${path}: document, translations, and local links`, () => {
      const html = readFileSync(new URL(`${path}index.html`, dist), 'utf8');
      assert.match(html, new RegExp(`<html[^>]* lang="${locale}"`));
      assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
      assert.match(html, /<title>[^<]*Filippo Riva[^<]*<\/title>/);
      assert.match(html, /id="main"/);
      assert.match(html, /class="topbar"/);
      assert.match(html, /class="phi-logo"/);
      assert.ok(!html.includes('LOCAL_DEV_HOSTNAME'));
      const css = [
        ...[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(([, text]) => text),
        ...[...html.matchAll(/<link\b(?=[^>]*rel="stylesheet")[^>]*href="([^"]+)"/g)]
          .map(([, href]) => readFileSync(new URL(href.slice(base.length + 1), dist), 'utf8')),
      ].join('');
      assert.equal(css.includes('.project-preview'), route.startsWith('projects/'), 'Only project pages load project CSS');
      if (route === '') {
        assert.match(html, /class="destination thesis-link"/);
        assert.ok(html.includes(`class="destination game-link" href="${base}/${locale === 'en' ? '' : 'it/'}projects/my-shelfie/"`));
        assert.ok(html.includes(locale === 'en' ? 'Bachelor’s thesis' : 'Tesi triennale'));
        assert.ok(html.includes(locale === 'en' ? 'I study computer science and build software.' : 'Studio informatica e sviluppo software.'));
        assert.match(html, /class="section-link"/);
        assert.match(html, /sizes="max\(100vw, \d+lvh\)"/);
        assert.ok(css.includes('100lvh'), 'Fixed scene is independent of mobile browser controls');
        assert.ok(!html.includes('archive-link'));
      } else if (route.startsWith('projects/') && route !== 'projects/') {
        assert.equal([...html.matchAll(/class="back-link"/g)].length, 1, 'Only one back-link, at the top');
        assert.ok(!html.includes('project-footer'));
      }
      if (route === 'slides/') assert.ok(html.includes(`href="${base}/slides/arco/index.html"`), 'Presentation index links to the actual HTML file');
      if (route === 'projects/') {
        const starts = [...html.matchAll(/<time datetime="([^"]+)"/g)].filter((_, i) => i % 2 === 0).map(([, date]) => date);
        assert.equal(starts.length, projects(locale).length);
        assert.deepEqual(starts, [...starts].sort().reverse(), 'Newest projects come first');
      }

      const alternates = new Map([...html.matchAll(/<link\b[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)].map(([, lang, href]) => [lang, href]));
      for (const language of ['en', 'it']) {
        assert.ok(alternates.has(language));
        const expected = `${base}/${language === 'en' ? '' : 'it/'}${route}`;
        assert.equal(new URL(alternates.get(language), origin).pathname, expected);
        assert.ok(html.includes(`href="${expected}" lang="${language}"`), 'Language switch preserves the page');
      }

      for (const [, href] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
        const url = new URL(href, `${origin}${base}/${path}`);
        if (url.origin !== origin) continue;
        assert.ok(url.pathname.startsWith(`${base}/`), `Link escaped deployment base: ${href}`);
        const relative = decodeURIComponent(url.pathname.slice(base.length + 1));
        const file = relative.endsWith('/') || !relative ? `${relative}index.html` : relative;
        assert.ok(existsSync(new URL(file, dist)), `Missing local target: ${href}`);
      }
    });
  }
}
