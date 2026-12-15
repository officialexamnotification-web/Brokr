import { officialUpdates } from '../src/data/official-updates.js';
import { feedPayload } from '../src/lib/tournament-feed.js';

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=900');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const items = officialUpdates(typeof req.query?.game === 'string' ? req.query.game : 'all', false, typeof req.query?.q === 'string' ? req.query.q : '')
    .map(item => ({ ...item, updatedAt: item.date, publishedAt: item.date, sourceUrl: item.url, sourceName: item.source }));
  return res.status(200).json(feedPayload(items));
}
