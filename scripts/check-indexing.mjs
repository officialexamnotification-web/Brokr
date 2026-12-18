import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { join } from 'node:path';

const read = file => readFileSync(join('dist', file), 'utf8');
const xml = read('sitemap.xml');
assert.equal(XMLValidator.validate(xml), true);
const {urlset} = new XMLParser({ignoreAttributes:false}).parse(xml);
assert.equal(urlset['@_xmlns'], 'http://www.sitemaps.org/schemas/sitemap/0.9');
const origin = new URL(process.env.PUBLIC_SITE_URL || 'https://www.tradivex.com').origin;
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
const urls = urlset.url.map(({loc,lastmod}) => {
  const u = new URL(loc);
  assert.equal(loc, origin + u.pathname);
  assert.ok(u.pathname === '/' || /^\/[a-z0-9_-]+(?:\/[a-z0-9_-]+)*$/.test(u.pathname), loc);
  if (lastmod) {
    assert.equal(new Date(lastmod).toISOString().slice(0,10), lastmod);
    assert.ok(lastmod <= new Date().toISOString().slice(0,10), loc);
  }
  return loc;
});
const pages = readdirSync('dist', {recursive:true}).map(file => file.replaceAll('\\','/'))
  .filter(file => /(^|\/)index\.html$/.test(file))
  .map(file => origin + '/' + file.replace(/\/?index\.html$/, ''));
assert.deepEqual(new Set(urls), new Set(pages), 'Sitemap and rendered routes differ');
const reached = new Set([origin + '/']);
for (const url of reached) {
  const html = read(join(new URL(url).pathname, 'index.html'));
  for (const [,href] of html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
    const target = new URL(href, origin);
    if (target.origin !== origin) continue;
    assert.ok(urls.includes(origin + target.pathname), url + ' links to ' + href);
    reached.add(origin + target.pathname);
  }
}
assert.deepEqual(reached, new Set(urls), 'Pages unreachable from homepage');
assert.ok(urls.length);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URL');
assert.doesNotMatch(read('esports-news/index.html'), /Tournament news archive|href="\/esports-news\//);
const home = read('index.html');
const firstLinks = [...home.matchAll(/href="\/([^"]+-generator)"/g)].slice(0, 5);
assert.deepEqual(firstLinks.map(match => match[1].split('-')[0]), ['roblox', 'fortnite', 'minecraft', 'xbox', 'psn']);
const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'));
for (const { source, destination } of redirects.filter(rule => rule.source.startsWith('/tournaments/news-'))) {
  assert.ok(urls.some(url => new URL(url).pathname === destination), source);
}
const titles = new Set();
const descriptions = new Set();
const guides = new Set();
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
  assert.ok(!pathname.startsWith('/esports-news/') && !pathname.startsWith('/game-news'), url);
  if (pathname.endsWith('-generator')) {
    assert.ok(home.includes(`href="${pathname}"`), url);
    const title = html.match(/<title>(.+?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), url);
    titles.add(title);
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(description && !descriptions.has(description), 'Missing or repeated description: ' + url);
    descriptions.add(description);
    const guide = html.match(/<section><h2>[^<]+<\/h2><ul>(.*?)<\/ul><p><strong>Naming tip:/s)?.[1];
    assert.ok(guide && !guides.has(guide), 'Missing or repeated naming guide: ' + url);
    guides.add(guide);
    const related = html.match(/<nav aria-label="Related game generators">(.*?)<\/nav>/s)?.[1] || '';
    const targets = new Set([...related.matchAll(/href="(\/[^"]+-generator)"/g)].map(match => match[1]));
    assert.ok(targets.size >= 3 && !targets.has(pathname), 'Check related links: ' + url);
    for (const target of targets) assert.ok(urls.includes(origin + target), target);
  }
}
console.log(`Checked ${urls.length} sitemap pages and ${titles.size} generator titles and links.`);
