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

for (const [id, label, app] of [
  ['pubg_battlegrounds','PUBG: Battlegrounds',578080], ['apex','Apex Legends',1172470],
  ['rocket_league','Rocket League',252950], ['overwatch','Overwatch',2357570],
  ['rainbow_six','Rainbow Six Siege',359550], ['destiny2','Destiny 2',1085660],
  ['ea_fc','EA Sports FC',3405690], ['among_us','Among Us',945360],
  ['steam','Steam',593110], ['gta_online','GTA Online',3240220],
  ['marvel_rivals','Marvel Rivals',2767030], ['cod','Call of Duty',1938090],
]) feeds.push([id, label, 'https://store.steampowered.com/feeds/news/app/' + app + '/?l=english']);

const fallback = id => previous.filter(row => row.gameId === id);
async function get(url) {
  const res = await fetch(url, {signal: AbortSignal.timeout(18000)});
  if (!res.ok) throw Error(String(res.status));
  return res;
}

async function releases(country, ids) {
  let entries = [];
  try {
    const url = 'https://itunes.apple.com/lookup?country=' + country + '&id=' + Object.values(ids).join(',');
    entries = (await (await get(url)).json()).results;
  } catch (e) { console.warn(country, e.message); }
  return Object.entries(ids).flatMap(([gameId, id]) => {
    const app = entries?.find(entry => entry.trackId === id);
    const time = Date.parse(app?.currentVersionReleaseDate);
    if (!app?.version || !app.trackName || !Number.isFinite(time) || time > Date.now()) return fallback(gameId);
    return [{gameId, source: 'App Store · ' + country.toUpperCase(), date: new Date(time).toISOString(),
      title: app.trackName + ' · iOS version ' + app.version,
      url: 'https://apps.apple.com/' + country + '/app/id' + id}];
  });
}

async function riot(gameId, source, host) {
  try {
    const base = 'https://' + host;
    const page = await (await get(base + '/en-us/news/')).text();
    const links = new Map();
    for (const block of page.split('</a>')) {
      const card = block.slice(block.lastIndexOf('<a '));
      const title = card.match(/aria-label="([^"]{1,190})"/)?.[1];
      const href = card.match(/href="([^"]+)"/)?.[1];
      const time = Date.parse(card.match(/<time datetime="([^"]+)"/i)?.[1]);
      if (!href || !title || !Number.isFinite(time) || time > Date.now()) continue;
      const url = new URL(href, base);
      if (![host, 'lolesports.com', 'valorantesports.com'].includes(url.host) ||
          url.protocol !== 'https:' || !url.pathname.includes('/news/') || url.username || url.password) continue;
      links.set(url.href, {gameId,source,title:title.replaceAll('&amp;', '&').replaceAll('&#x27;', "'"),url:url.href,date:new Date(time).toISOString()});
    }
    if (!links.size) throw Error('No dated cards');
    return [...links.values()].sort((a,b) => b.date.localeCompare(a.date)).slice(0,8);
  } catch (e) { console.warn(source,e.message); return fallback(gameId); }
}

const batches = await Promise.all([
  releases('in', {bgmi:1526436837}),
  releases('us', {pubg:1330123889, freefire:1300146617, mobile_legends:6741568655, honor_of_kings:1619254071,
    brawl_stars:1229016807, clash_of_clans:529479190, clash_royale:1053012308, genshin:1517783697,
    stumble_guys:1541153375, arena_of_valor:1150318642, roblox:431946152, minecraft:479516143, fortnite:6483539426}),
  riot('league','League of Legends','www.leagueoflegends.com'),
  riot('valorant','VALORANT','playvalorant.com'),
  riot('teamfight_tactics','Teamfight Tactics','teamfighttactics.leagueoflegends.com'),
  ...feeds.map(async ([gameId, source, feed]) => {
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
})]);
const rows = batches.flat().sort((a,b) => b.date.localeCompare(a.date));
const games = new Set(rows.map(row => row.gameId));
console.log('Games covered:', games.size);
if (games.size !== 33) throw Error('Missing initial feed');
fs.writeFileSync(file, JSON.stringify(rows, null, 2) + '\n');
