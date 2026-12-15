import { onCLS, onINP, onLCP, type Metric } from 'web-vitals';

export function showVitals() {
  const panel = document.createElement('aside');
  panel.setAttribute('aria-label', 'Local performance');
  panel.style.cssText = 'position:fixed;bottom:8px;left:8px;z-index:9999;padding:12px;background:#071528;color:white;border:1px solid #22d3ee;border-radius:10px;font:13px/1.6 monospace;max-width:92vw';
  const close = document.createElement('button');
  close.textContent = 'Close';
  close.style.cssText = 'float:right;margin-left:16px;cursor:pointer;text-decoration:underline';
  close.onclick = () => panel.remove();
  panel.append(close, 'This visit only');
  const fields = new Map<string, HTMLElement>();
  for (const name of ['LCP', 'INP', 'CLS']) {
    const field = document.createElement('div');
    field.textContent = name + (name === 'INP' ? ': interact with page' : ': waiting for sample');
    fields.set(name, field);
    panel.append(field);
  }
  document.body.append(panel);
  function report(metric: Metric) {
    const score = metric.name === 'CLS' ? metric.value.toFixed(3) : Math.round(metric.value) + ' ms';
    fields.get(metric.name)!.textContent = metric.name + ': ' + score + ' (' + metric.rating + ')';
  }
  const options = {reportAllChanges: true};
  onLCP(report, options);
  onINP(report, options);
  onCLS(report, options);
}
