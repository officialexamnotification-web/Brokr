import { useEffect, useState } from 'react';

const id = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim();
const key = 'tradivex-analytics';

export function AnalyticsSettings() {
  const [allowed, setAllowed] = useState(() => {
    try { return localStorage.getItem(key) === 'yes'; } catch { return false; }
  });
  const [error, setError] = useState(false);
  const configured = /^G-[A-Z0-9]{6,20}$/.test(id || '');
  useEffect(() => {
    if (!configured || !allowed || document.getElementById('tradivex-ga4')) return;
    const host = window as Window & { dataLayer?: IArguments[] };
    const queue = host.dataLayer ??= [];
    function tag(..._args: unknown[]) { queue.push(arguments); }
    tag('js', new Date());
    tag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
    });
    const script = document.createElement('script');
    script.id = 'tradivex-ga4';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }, [allowed, configured]);
  if (!configured) return null;
  function choose(next: boolean) {
    try { localStorage.setItem(key, next ? 'yes' : 'no'); }
    catch { setError(true); return; }
    setAllowed(next);
    if (allowed && !next) location.reload();
  }
  return (
    <details className="bg-slate-950 p-4 text-center text-sm text-slate-200">
      <summary className="cursor-pointer">Analytics settings</summary>
      <p className="my-2">Optional Google Analytics uses cookies to measure visits. <a className="underline" href="/cookie-policy">Cookie policy</a></p>
      <button className="rounded border p-2" onClick={() => choose(!allowed)}>
        {allowed ? 'Turn off analytics' : 'Allow analytics'}
      </button>
      {error && <p role="alert">Your browser blocked saving this choice.</p>}
    </details>
  );
}
