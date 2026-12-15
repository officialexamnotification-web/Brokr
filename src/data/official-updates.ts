import { POPULAR_GAMES } from './games.js';
import items from './headlines.json' with { type: 'json' };

export function officialUpdates(game = 'all', tournaments = false, search = '') {
  const query = search.trim().toLowerCase();
  const matchingGames = new Set(POPULAR_GAMES.filter(g => [g.id, g.name, g.shortName].join(' ').toLowerCase().includes(query)).map(g => g.id));
  const now = Date.now();
  const seen = new Set<string>();
  return items.filter(item =>
    Date.parse(item.date) <= now && Date.parse(item.date) >= now - 30 * 86400000 &&
    (game === 'all' || game === item.gameId) &&
    (!tournaments || /\b(major|championship|playoffs|tournament|international 20\d\d|grand finals|esports|qualifiers?)\b/i.test(item.title)) &&
    (!query || matchingGames.has(item.gameId) || [item.source, item.title].join(' ').toLowerCase().includes(query))
  ).filter(item => !seen.has(item.url) && seen.add(item.url)).slice(0, game === 'all' ? 12 : 5);
}
