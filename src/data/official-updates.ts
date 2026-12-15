import items from './headlines.json';

export function officialUpdates(game = 'all', tournaments = false, search = '') {
  const query = search.trim().toLowerCase();
  const now = Date.now();
  const seen = new Set<string>();
  return items.filter(item =>
    Date.parse(item.date) <= now && Date.parse(item.date) >= now - 30 * 86400000 &&

    (game === 'all' || game === item.gameId) &&
    (!tournaments || /\b(major|championship|playoffs|tournament|international 20\d\d|grand finals|esports|qualifiers?)\b/i.test(item.title)) &&
    (!query || [item.source, item.title].join(' ').toLowerCase().includes(query))
   ).filter(item => !seen.has(item.url) && seen.add(item.url)).slice(0, game === 'all' ? 12 : 5);
}
