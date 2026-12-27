import fs from 'node:fs';

const file = 'src/data/tournaments.json';
const old = new Map((fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : []).map(e => [e.id,e]));
const response = await fetch('https://www.vlr.gg/events', { signal: AbortSignal.timeout(20000) });
if (!response.ok) throw Error('VLR event listing HTTP ' + response.status);
const html = await response.text();

// The public listing supplies the same VLR IDs as the retired API proxy.
const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
function cleanText(text = '') {
  return text.replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] !== '#') return entities[entity] ?? match;
    const code = /^#x/i.test(entity) ? Number.parseInt(entity.slice(2), 16) : Number(entity.slice(1));
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
  }).replace(/\s+/g, ' ').trim();
}

const rows = [];
for (const [, eventId, card] of html.matchAll(/<a\b[^>]*class="[^"]*\bevent-item\b[^"]*"[^>]*href="\/event\/(\d+)(?:\/[^"]*)?"[^>]*>([\s\S]*?)<\/a>/gi)) {
  rows.push({
    event_id: eventId,
    title: cleanText(card.match(/class="event-item-title"[^>]*>([^<]+)/i)?.[1]),
    status: cleanText(card.match(/class="event-item-desc-item-status[^"]*"[^>]*>([^<]+)/i)?.[1]).toLowerCase(),
    dates: cleanText(card.match(/class="event-item-desc-item mod-dates"[^>]*>([^<]+)/i)?.[1]),
    prize: cleanText(card.match(/class="event-item-desc-item mod-prize"[^>]*>([^<]+)/i)?.[1]),
    region: card.match(/class="flag mod-([a-z]{2})"/i)?.[1] ?? 'UN',
  });
}
if (!rows.length) throw Error('No VLR event cards found. Keeping previous snapshot.');
const now = new Date();
const today = now.toISOString().slice(0,10);
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const names = new Intl.DisplayNames(['en'], {type:'region'});
function date(y,m,d) {
  const dt = new Date(Date.UTC(y,m,+d));
  return m >= 0 && dt.getUTCMonth() === m && dt.getUTCDate() === +d ? dt.toISOString().slice(0,10) : null;
}
// VLR omits years. Accept only one range consistent with the listed status.
function range(row) {
  const match = /^([A-Z][a-z]{2}) (\d{1,2})(?:\s*[-–—]\s*(?:([A-Z][a-z]{2}) )?(\d{1,2}))?$/.exec(row.dates?.trim());
  if (!match) return;
  const [,a,d,b=a,e=d] = match;
  const first = months.indexOf(a), last = months.indexOf(b);
  const year = now.getUTCFullYear();
  const options = [];
  for (const y of [year-1,year,year+1]) {
    const start = date(y,first,d), end = date(y + Number(last < first),last,e);
    if (!start || !end || end < start || Date.parse(end)-Date.parse(start)>180*86400000) continue;
    if (row.status === 'ongoing' ? start <= today && today <= end :
        start > today && Date.parse(start)-Date.parse(today) <= 330*86400000) options.push([start,end]);
  }
  if (options.length === 1) return options[0];
}
const events = new Map();
for (const row of rows) {
  if (!['ongoing','upcoming'].includes(row.status) || !/^\d+$/.test(row.event_id)) continue;
  const dates = range(row);
  if (!dates || !row.title?.trim()) continue;
  const [startDate,endDate] = dates;
  const id = 'valorant-vlr-' + row.event_id;
  const regionCode = String(row.region).toUpperCase();
  const region = regionCode === 'UN' ? 'International' : /^[A-Z]{2}$/.test(regionCode) ? names.of(regionCode) : 'International';
  const dateLabel = new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeZone:'UTC'}).formatRange(new Date(startDate),new Date(endDate));
  const name = row.title.trim();
  const prizePool = /^\$[\d,]+$/.test(row.prize) && Number(row.prize.slice(1).replaceAll(',','')) > 0 ? row.prize : undefined;
  const event = {id, slug:id, gameId:'valorant', gameName:'VALORANT', name,
    startDate,endDate,dateLabel,region,prizePool,status:startDate <= today ? 'live':'upcoming',
    sourceUrl:'https://www.vlr.gg/event/'+row.event_id+'/',sourceName:'VLR.gg',
    summary:name+' runs on the '+region+' VALORANT calendar ('+dateLabel+').',
    updatedAt:old.get(id)?.updatedAt ?? today};
  if (JSON.stringify(event) !== JSON.stringify(old.get(id))) event.updatedAt = today;
  events.set(id,event);
}
if (!events.size) throw Error('No usable dated events. Keeping previous snapshot.');
const sorted = [...events.values()].sort((a,b)=>a.startDate.localeCompare(b.startDate)||a.id.localeCompare(b.id));
fs.writeFileSync(file,JSON.stringify(sorted,null,2)+'\n');
console.log(today,sorted.length,'dated VALORANT events');
