import scheduledEvents from './tournaments.json' with { type: 'json' };
import { POPULAR_GAMES } from './games.js';

export type TournamentStatus = 'upcoming' | 'live' | 'completed' | 'cancelled' | 'draft' | 'unknown';

export interface TournamentEvent {
  id: string;
  slug: string;
  gameId: string;
  gameName: string;
  name: string;
  organizer?: string;
  startDate?: string;
  endDate?: string;
  dateLabel: string;
  region: string;
  location?: string;
  prizePool?: string;
  teams?: number;
  /** Named entrants confirmed for this event or event stage. */
  participants?: string[];
  participantsLabel?: string;
  participantsNote?: string;
  participantsSourceUrl?: string;
  participantsSourceName?: string;
  format?: string;
  status: TournamentStatus;
  sourceUrl: string;
  sourceName: string;
  updatedAt: string;
  summary: string;
  /** Match schedule with specific times */
  matchSchedule?: {
    date: string;
    time: string;
    teams: string[];
    stage: string;
    score1?: string;
    score2?: string;
    winner?: string;
  }[];
  /** Prize distribution by placement */
  prizeDistribution?: {
    placement: string;
    amount: string;
    team?: string;
  }[];
  /** Tournament bracket data */
  bracket?: {
    rounds: {
      name: string;
      matches: {
        team1: string;
        team2: string;
        score1?: string;
        score2?: string;
        winner?: string;
      }[];
    }[];
  };
  /** ESCharts-style statistics */
  statistics?: {
    peakViewers?: number;
    hoursWatched?: number;
    averageViewers?: number;
    airtime?: string;
    totalMatches?: number;
    peakViewersDate?: string;
  };
  /** Stream information */
  streams?: {
    platform: 'youtube' | 'twitch' | 'kick' | 'facebook';
    url: string;
    language?: string;
    viewerCount?: number;
    isActive?: boolean;
  }[];
  /** Popular matches by viewers */
  popularMatches?: {
    team1: string;
    team2: string;
    viewers: number;
    date: string;
    stage: string;
  }[];
  /** Sponsors */
  sponsors?: string[];
}

export interface TournamentNews {
  id: string;
  slug: string;
  gameId: string;
  gameName: string;
  title: string;
  excerpt: string;
  content: string[];
  tournamentName: string;
  status: TournamentStatus;
  publishedAt: string;
  updatedAt: string;
  sourceUrl: string;
  sourceName: string;
  sourceVerified: boolean;
  tags: string[];
  eventId?: string;
}

export interface TournamentSource {
  gameId: string;
  gameName: string;
  url: string;
  sourceName: string;
  note: string;
  checkedAt?: string;
  /** Date the local tournament directory was reviewed; this is not a source verification date. */
  reviewedAt?: string;
  /** Reference-only sources must not produce automated news drafts. */
  syncEnabled?: boolean;
}

export const TOURNAMENT_EVENTS = scheduledEvents as TournamentEvent[];

export const TOURNAMENT_NEWS: TournamentNews[] = [];

export const OFFICIAL_TOURNAMENT_SOURCES: TournamentSource[] = [
  { gameId: 'bgmi', gameName: 'BGMI', url: 'https://esports.battlegroundsmobileindia.com/', sourceName: 'KRAFTON India Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'pubg', gameName: 'PUBG Mobile', url: 'https://esports.pubgmobile.kr/ko/events', sourceName: 'PUBG MOBILE Esports Korea', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'freefire', gameName: 'Free Fire', url: 'https://ff.garena.com/en/article/1605/', sourceName: 'Garena Free Fire', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'valorant', gameName: 'VALORANT', url: 'https://valorantesports.com/en-US/news/champions-shanghai-everything-you-need-to-know', sourceName: 'Riot Games VALORANT Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'cod', gameName: 'Call of Duty', url: 'https://www.callofdutyleague.com/en-us/schedule?stage=entire-season', sourceName: 'Call of Duty League', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'cs2', gameName: 'Counter-Strike 2', url: 'https://blast.tv/cs/tournaments/thunderpick-world-championship-2026/match?view=results', sourceName: 'BLAST.tv Counter-Strike', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'fortnite', gameName: 'Fortnite', url: 'https://www.fortnite.com/competitive/rules-guidelines/rules-library/fortnite-championship-series-fncs-solos-2026-official-rules?region=NAC', sourceName: 'Epic Games Fortnite Competitive', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'apex', gameName: 'Apex Legends', url: 'https://algs.ea.com/en/year-6/split-2-playoffs/competition-overview', sourceName: 'EA Apex Legends Global Series', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'minecraft', gameName: 'Minecraft', url: 'https://www.minecraft.net/en-us/live', sourceName: 'Minecraft Official', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'roblox', gameName: 'Roblox', url: 'https://about.roblox.com/en-au/newsroom/2026/09/roblox-fall-games-preview', sourceName: 'Roblox Newsroom', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'league', gameName: 'League of Legends', url: 'https://lolesports.com/en-US', sourceName: 'Riot Games LoL Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'rocket_league', gameName: 'Rocket League', url: 'https://www.rocketleague.com/competitive/schedule', sourceName: 'Rocket League Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'overwatch', gameName: 'Overwatch 2', url: 'https://overwatch.blizzard.com/en-us/news/24246297/owcs-2026-/', sourceName: 'Blizzard Overwatch Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'rainbow_six', gameName: 'Rainbow Six Siege', url: 'https://www.ubisoft.com/en-us/esports/rainbow-six/siege', sourceName: 'Ubisoft R6 Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'destiny2', gameName: 'Destiny 2', url: 'https://help.bungie.net/hc/en-us/articles/360049199711-Destiny-and-Destiny-2-Competition-License', sourceName: 'Bungie Help', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'ea_fc', gameName: 'EA Sports FC', url: 'https://www.ea.com/games/ea-sports-fc/fc-pro/news/fc-pro-open-global-qualifier', sourceName: 'EA SPORTS FC Pro', note: 'The event-specific announcement supersedes the older season overview: Global Qualifier is 6–7 Nov in London. FC Pro is one EA circuit; publisher-run console tournaments may have separate schedules.', checkedAt: '2026-10-22' },
  { gameId: 'mobile_legends', gameName: 'Mobile Legends: Bang Bang', url: 'https://en.moonton.com/news/377.html', sourceName: 'MOONTON Games', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'honor_of_kings', gameName: 'Honor of Kings', url: 'https://oca.asia/news/7711-oca-announces-nocs-for-asian-games-esports-competition.html', sourceName: 'Olympic Council of Asia', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'brawl_stars', gameName: 'Brawl Stars', url: 'https://event.supercell.com/brawlstars/en/', sourceName: 'Supercell Brawl Stars Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'clash_of_clans', gameName: 'Clash of Clans', url: 'https://event.supercell.com/clashofclans/en/cups/world-championship/how-to-compete', sourceName: 'Supercell Clash of Clans Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'clash_royale', gameName: 'Clash Royale', url: 'https://event.supercell.com/clashroyale/en', sourceName: 'Supercell Clash Royale League', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'genshin', gameName: 'Genshin Impact', url: 'https://www.hoyolab.com/#/article', sourceName: 'HoYoverse HoYoLAB', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'stumble_guys', gameName: 'Stumble Guys', url: 'https://www.stumbleguys.com/news', sourceName: 'Scopely Stumble Guys', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'among_us', gameName: 'Among Us', url: 'https://www.innersloth.com/games/among-us/', sourceName: 'Innersloth', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'gta_online', gameName: 'GTA Online', url: 'https://www.rockstargames.com/newswire', sourceName: 'Rockstar Games Newswire', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'marvel_rivals', gameName: 'Marvel Rivals', url: 'https://www.marvelrivalsesports.com/20260908/42828_1313342.html', sourceName: 'Marvel Rivals Ignite', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'arena_of_valor', gameName: 'Arena of Valor', url: 'https://lienquan.garena.vn/tag/dau-truong-danh-vong/', sourceName: 'Garena Liên Quân Mobile', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'teamfight_tactics', gameName: 'Teamfight Tactics', url: 'https://teamfighttactics.leagueoflegends.com/en-us/news/esports/', sourceName: 'Riot Games TFT Esports', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'pubg_battlegrounds', gameName: 'PUBG: BATTLEGROUNDS', url: 'https://pubgesports.com/en/', sourceName: 'PUBG Esports / KRAFTON', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'dota2', gameName: 'Dota 2', url: 'https://www.dota2.com/international/overview', sourceName: 'Valve / Dota 2', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'ea_madden', gameName: 'Madden NFL', url: 'https://www.ea.com/games/madden-nfl/madden-nfl-27/news/mcs-27-announcement', sourceName: 'EA SPORTS Madden Championship Series', note: 'Publisher or organizer source for event calendars, schedules and results; open it for the latest published changes.', checkedAt: '2026-10-22' },
  { gameId: 'psn', gameName: 'PlayStation Tournaments (platform)', url: 'https://www.playstation.com/en-us/tournaments/', sourceName: 'PlayStation', note: 'Platform tournament listing for supported games (including sports and fighting titles). Events are game- and territory-specific; this is not one global league. Reference only; not used to auto-publish news.', checkedAt: '2026-10-22', syncEnabled: false },
  { gameId: 'steam', gameName: 'Steam (platform)', url: 'https://store.steampowered.com/tourney/limited_license', sourceName: 'Valve / Steam tournament license', note: 'Policy page, not an event calendar. Steam hosts many games; each game publisher or independent organizer maintains its own competition schedule. Reference only; not used to auto-publish news.', checkedAt: '2026-10-22', syncEnabled: false },
  { gameId: 'xbox', gameName: 'Xbox (platform)', url: 'https://www.xbox.com/en-US/community/esports', sourceName: 'Xbox Esports', note: 'Platform esports overview includes title-specific circuits such as Halo Championship Series and Forza Racing Championship. Follow each game’s organizer for event dates. Reference only; not used to auto-publish news.', checkedAt: '2026-10-22', syncEnabled: false },
];

// This date records the local dataset review, not a fresh verification of every linked source.
OFFICIAL_TOURNAMENT_SOURCES.forEach((source) => {
  source.reviewedAt = '2026-12-02';
});

export function getTournamentGameName(gameId: string): string {
  return POPULAR_GAMES.find((game) => game.id === gameId)?.shortName || gameId;
}

export function statusForEvent(event: Pick<TournamentEvent, 'startDate' | 'endDate' | 'status'>, now = new Date()): TournamentStatus {
  if (event.status === 'cancelled' || event.status === 'draft') return event.status;
  // Do not turn missing or malformed dates into stale "upcoming" or "completed" claims.
  if (!event.startDate) return event.status === 'completed' ? 'completed' : 'unknown';
  const validDate = (value: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  };
  if (!validDate(event.startDate) || (event.endDate && !validDate(event.endDate))) return 'unknown';
  const start = new Date(`${event.startDate}T00:00:00Z`).getTime();
  const end = new Date(`${event.endDate || event.startDate}T23:59:59.999Z`).getTime();
  if (end < start) return 'unknown';
  const timestamp = now.getTime();
  if (timestamp < start) return 'upcoming';
  if (timestamp <= end) return 'live';
  return 'completed';
}


// Game-by-game editorial news pages are maintained alongside esports updates below.
export interface GameNewsPage {
  gameId: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  updateHeading: string;
  updateDate: string;
  publishedDate?: string;
  update: string[];
  detailSections?: Array<{
    title: string;
    description?: string;
    columns: string[];
    rows: string[][];
    sourceUrl?: string;
  }>;
  playerFocusHeading: string;
  playerFocus: string[];
  competitionHeading: string;
  competition: string[];
  sources: Array<{ name: string; url: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

// Game-by-game editorial pages. Each page uses its own publisher update, live
// service details, competitive context and FAQs; do not replace with shared copy.
export const GAME_NEWS_PAGES: GameNewsPage[] = [];
export const GAME_NEWS_BY_ID = new Map(GAME_NEWS_PAGES.map((page) => [page.gameId, page]));
export const GAME_NEWS_INDEX = POPULAR_GAMES.filter((game) => GAME_NEWS_BY_ID.has(game.id));










