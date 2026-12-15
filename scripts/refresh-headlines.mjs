import fs from 'node:fs';
import { XMLParser } from 'fast-xml-parser';

const file = 'src/data/headlines.json';
const previous = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
const feeds = [
  ['xbox', 'Xbox Wire', 'https://news.xbox.com/en-us/feed/'],
  ['psn', 'PlayStation Blog', 'https://blog.playstation.com/feed/'],
  ['cs2', 'Counter-Strike 2', 'https://store.steampowered.com/feeds/news/app/730/?l=english'],
  ['dota2', 'Dota 2', 'https://store.steampowered.com/feeds/news/app/570/?l=english'],
];

const batches = await Promise.all(feeds.map(async ([gameId, source, feed]) => {
  try {
    const response = await fetch(feed, { signal: AbortSignal.timeout(18000) });
    if (!response.ok) throw Error(String(response.status));
    const xml = await response.text();
    if (xml.length > 5000000 || /<!DOCTYPE|<!ENTITY/i.test(xml)) throw Error('Unexpected XML');
    const items = new XMLParser({ parseTagValue: false }).parse(xml).rss?.channel?.item;
    const seen = new Set();
    const stories = [items].flat().flatMap(item => {
      if (!item || typeof item.link !== 'string' || typeof item.title !== 'string') return [];
      let url;
      try { url = new URL(item.link); } catch { return []; }
      const allowed = [new URL(feed).hostname, ...(feed.includes('steampowered.com') ? ['steamcommunity.com'] : [])];
      if (url.protocol !== 'https:' || !allowed.includes(url.host) || url.username || url.password || seen.has(url.href)) return [];
      const time = Date.parse(item.pubDate);
      if (!Number.isFinite(time) || time > Date.now()) return [];
      const title = item.title.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, 190);
      if (!title) return [];
      seen.add(url.href);
      return [{ gameId, source, title, url: url.href, date: new Date(time).toISOString() }];
    }).sort((a,b) => b.date.localeCompare(a.date)).slice(0, 8);
    if (!stories.length) throw Error('No valid stories');
    console.log(source, stories.length, stories[0].date);
    return stories;
  } catch (error) {
    console.warn(source, error.message, 'Keeping earlier headlines');
    return previous.filter(row => row.gameId === gameId);
  }
}));
if (batches.some(batch => !batch.length)) throw Error('Missing initial feed');
const rows = batches.flat().sort((a,b) => b.date.localeCompare(a.date));
fs.writeFileSync(file, JSON.stringify(rows, null, 2) + '\n');
