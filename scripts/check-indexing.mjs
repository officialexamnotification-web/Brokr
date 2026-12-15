import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = file => readFileSync(join('dist', file), 'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.ok(urls.length);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URL');
const newsIndex = read('esports-news/index.html');
const home = read('index.html');
const firstLinks = [...home.matchAll(/href="\/([^"]+-generator)"/g)].slice(0, 5);
assert.deepEqual(firstLinks.map(match => match[1].split('-')[0]), ['roblox', 'fortnite', 'minecraft', 'xbox', 'psn']);
const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'));
for (const { source, destination } of redirects.filter(rule => rule.source.startsWith('/tournaments/news-'))) {
  const article = source.replace('/tournaments/', '/esports-news/');
  assert.ok(read(join(article, 'index.html')).includes(`href="${destination}"`), source);
}
const titles = new Set();
for (const url of urls) {
  const { pathname } = new URL(url);
  const html = read(join(pathname, 'index.html'));
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, url);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
  assert.equal(html.match(/name="robots"/g)?.length, 1, url);
  assert.doesNotMatch(html, /name="robots"[^>]*noindex|seo-prerender-guard/i, url);
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  const schema = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  assert.equal(schema.length, 1, url);
  JSON.parse(schema[0][1]);
  if (pathname.startsWith('/esports-news/')) {
    assert.ok(newsIndex.includes(`href="${pathname}"`), url);
    const link = html.match(/href="(\/tournaments\/[^"]+)">View tournament details/)?.[1];
    assert.ok(link && urls.includes(new URL(link, url).href), url);
  }
  if (pathname.endsWith('-generator')) {
    assert.ok(home.includes(`href="${pathname}"`), url);
    const title = html.match(/<title>(.+?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), url);
    titles.add(title);
  }
}
console.log(`Checked ${urls.length} sitemap pages and ${titles.size} generator titles and links.`);
