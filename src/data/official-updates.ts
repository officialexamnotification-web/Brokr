import items from './headlines.json';

export function officialUpdates(game = 'all', tournaments = false, search = '') {
  const query = search.trim().toLowerCase();
  return items.filter(item =>
    (game === 'all' || game === item.gameId) &&
    (!tournaments || /\b(major|championship|playoffs|tournament|international 20\d\d|grand finals|esports|qualifiers?)\b/i.test(item.title)) &&
    (!query || [item.source, item.title].join(' ').toLowerCase().includes(query))
  ).slice(0, game === 'all' ? 12 : 5);
}
