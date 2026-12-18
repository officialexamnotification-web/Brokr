import { useState } from 'react';

export function HandleVariants({ name, maxChars, onUse }: { name: string; maxChars: number | null; onUse: (value: string) => void }) {
  const ceiling = Math.min(20, maxChars ?? 20);
  const [limit, setLimit] = useState(Math.min(12, ceiling));
  const stem = name.normalize('NFKD').replace(/[^a-z0-9]/gi, '');
  if (!stem) return null;
  const options = [...new Set(['', 'GG', 'HQ', '24', 'Arc'].map(suffix =>
    stem.slice(0, limit - suffix.length) + suffix
  ))].filter(option => option !== name && option.length >= 3);
  if (!options.length) return null;

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
      <h2 className="font-bold text-white">Shorten your username</h2>
      <p className="my-2 text-sm text-slate-300">Pick a length for a shared handle across games. These ideas use English letters and numbers. Check availability on each platform.</p>
      <label className="flex flex-wrap items-center gap-3 text-sm text-cyan-200">
        Maximum length: {limit}
        <input className="min-h-11 w-full max-w-xs" type="range" min={Math.min(6, ceiling)} max={ceiling} value={limit} onChange={event => setLimit(Number(event.target.value))} />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map(option => <button type="button" key={option} onClick={() => {
          onUse(option);
          document.getElementById('nickname-input')?.focus();
        }} className="min-h-11 break-all rounded-lg border border-slate-700 px-3 py-2 text-sm text-white hover:border-cyan-300">{option}</button>)}
      </div>
    </section>
  );
}
