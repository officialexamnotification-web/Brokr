import { officialUpdates } from '../data/official-updates';

export function OfficialUpdates({ game, tournaments, query }: {game: string; tournaments?: boolean; query?: string}) {
  const items = officialUpdates(game, tournaments, query);
  if (!items.length) return tournaments ? null : <p className="mt-6 text-slate-300">No recent updates match these filters.</p>;
  return (
    <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-5">
      <h2 className="text-lg font-bold text-white">{tournaments ? 'Tournament headlines' : 'Publisher news and app releases'}</h2>
      <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
        {items.map(item => (
          <li key={item.url} className="border-t border-slate-800 py-3">
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold text-cyan-200 hover:underline">
              <span className="mb-1 block text-xs text-slate-400">{item.source} · <time dateTime={item.date}>{new Date(item.date).toLocaleDateString('en-US', { timeZone: 'UTC', dateStyle: 'medium' })}</time></span>
              {item.title} ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
