import fs from 'node:fs';
import { XMLParser } from 'fast-xml-parser';
import { TOURNAMENT_EVENTS, statusForEvent } from '../src/data/tournament-data';

// Only event-specific evidence qualifies. Dates and search snippets are insufficient.
const checks = [
  {
    id: 'cs2-iem-krakow-2026',
    winner: 'Team Vitality',
    url: 'https://pro.eslgaming.com/tour/cs/krakow2026/',
    evidence: /1st Team Vitality [^]{0,65}2nd FURIA/i,
  },
  {
    id: 'dota2-blast-slam-viii-2026',
    winner: 'Team Yandex',
    url: 'https://blast.tv/dota/tournaments/blast-slam-viii/series?view=results',
    evidence: /Team Yandex won BLAST SLAM VIII, defeating Team Spirit/i,
  },
  {
    id: 'dota2-ti-2026',
    winner: 'Team Spirit',
    url: 'https://store.steampowered.com/news/app/570/view/680759856779493378',
    feed: 'https://store.steampowered.com/feeds/news/app/570/?l=english',
    evidence: /Congratulations to Team Spirit, Grand Champions at The International 2026/i,
  },
];

const file = 'src/data/result-checks.json';
const previous = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
const results = await Promise.all(checks.map(async rule => {
  const event = TOURNAMENT_EVENTS.find(item => item.id === rule.id);
  if (!event || statusForEvent(event) !== 'completed' || !event.summary.includes(rule.winner)) {
    throw Error('Review event mapping: ' + rule.id);
  }
  try {
    const response = await fetch(rule.feed || rule.url, {signal: AbortSignal.timeout(15000)});
    if (!response.ok || new URL(response.url).host !== new URL(rule.url).host) throw Error('Source unavailable');
    let html = await response.text();
    if (rule.feed) {
      const articles = new XMLParser().parse(html).rss.channel.item;
      const article = articles.find((a: {link: string}) => a.link === rule.url);
      if (!article) throw Error('Announcement no longer in feed');
      html = article.description;
    }
    const text = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
      .replace(/<[^>]+>|&nbsp;/g, ' ').replace(/\s+/g, ' ');
    if (!rule.evidence.test(text)) {
      console.warn('Evidence missing, removing confirmation:', rule.id);
      return null;
    }
    console.log('Winner confirmed:', rule.id, rule.winner);
    return [rule.id, {winner: rule.winner, url: rule.url, checked: new Date().toISOString().slice(0,10)}];
  } catch (error) {
    console.warn(rule.id, String(error));
    const old = previous[rule.id];
    return old?.url === rule.url && old.winner === rule.winner &&
      Date.now() - Date.parse(old.checked) < 7 * 86400000 ? [rule.id, old] : null;
  }
}));
fs.writeFileSync(file, JSON.stringify(Object.fromEntries(results.filter(row => row !== null)), null, 2) + '\n');
