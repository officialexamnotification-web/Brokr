import { POPULAR_GAMES } from './games.js';

export type TournamentStatus = 'upcoming' | 'live' | 'completed' | 'cancelled' | 'draft' | 'unknown';

export interface TournamentEvent {
  id: string;
  slug: string;
  gameId: string;
  gameName: string;
  name: string;
  organizer: string;
  startDate?: string;
  endDate?: string;
  dateLabel: string;
  region: string;
  location: string;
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

export const TOURNAMENT_EVENTS: TournamentEvent[] = [
  {
    id: 'cs2-iem-krakow-2026', slug: 'cs2-iem-krakow-2026', gameId: 'cs2', gameName: 'Counter-Strike 2',
    name: 'IEM Kraków 2026', organizer: 'ESL / ESL FACEIT Group',
    startDate: '2026-01-28', endDate: '2026-02-08', dateLabel: '28 Jan – 8 Feb 2026', region: 'Global', location: 'TAURON Arena, Kraków, Poland',
    prizePool: '$1,250,000', teams: 24, format: '24-team event with playoffs', status: 'completed',
    sourceUrl: 'https://pro.eslgaming.com/tour/cs/krakow2026/', sourceName: 'ESL Pro Tour', updatedAt: '2026-12-02',
    summary: 'Team Vitality defeated FURIA 3–1 in the Grand Final on 8 February to win the inaugural IEM Kraków. ESL lists 24 teams and a $1,250,000 total prize pool. The tournament is complete.',
  },
  {
    id: 'dota2-ti-2026', slug: 'dota2-ti-2026', gameId: 'dota2', gameName: 'Dota 2',
    name: 'The International 2026', organizer: 'Valve',
    startDate: '2026-08-13', endDate: '2026-08-23', dateLabel: '13–23 Aug 2026', region: 'Global', location: 'Shanghai, China',
    prizePool: '$3,906,263', teams: 16, format: 'Modified-Swiss group stage followed by eight-team double-elimination main event', status: 'completed',
    sourceUrl: 'https://www.dota2.com/international/prelims/results/', sourceName: 'Dota 2 / Valve', updatedAt: '2026-12-02',
    summary: 'Team Spirit won The International 2026, defeating TEAM VISION 3-2 in the Grand Final. The tournament took place in Shanghai from August 13-23, 2026. Team Spirit earned their third Aegis of Champions with a first-place prize of $1,660,200. The peak viewership exceeded 3 million during the Grand Final.',
    participants: ['Team Spirit', 'TEAM VISION', 'Team Yandex', 'BoomBoys', 'Team Liquid', 'Nigma Galaxy', 'Team Falcons', 'Iron Wing', 'Aurora Gaming', 'GamerLegion', 'LGD Gaming', 'Team Resilience', 'Vici Gaming', 'OG', 'Xtreme Gaming', 'HULIGANI'],
    participantsLabel: 'Main Event teams',
    participantsNote: '16 teams qualified through regional qualifiers to the main event in Shanghai.',
    participantsSourceUrl: 'https://dota2freaks.com/tournaments/the-international-2026/',
    participantsSourceName: 'Dota2Freaks',
    matchSchedule: [
      { date: '2026-08-13', time: 'TBD', teams: ['Group Stage Start'], stage: 'Group Stage', score1: '16', score2: 'teams', winner: 'Modified-Swiss format' },
      { date: '2026-08-15', time: 'TBD', teams: ['Group Stage Rounds'], stage: 'Group Stage', score1: '4', score2: 'rounds', winner: 'Top 8 advance' },
      { date: '2026-08-17', time: 'TBD', teams: ['Group Stage Rounds'], stage: 'Group Stage', score1: '4', score2: 'rounds', winner: 'Elimination stage' },
      { date: '2026-08-20', time: 'TBD', teams: ['Main Event Start'], stage: 'Playoffs', score1: '8', score2: 'teams', winner: 'Double-elimination' },
      { date: '2026-08-21', time: 'TBD', teams: ['Lower Bracket Finals'], stage: 'Playoffs', score1: 'Team Spirit', score2: 'Team Yandex', winner: 'Spirit 2-0' },
      { date: '2026-08-22', time: 'TBD', teams: ['Upper Bracket Finals'], stage: 'Playoffs', score1: 'TEAM VISION', score2: 'Team Yandex', winner: 'Vision advanced' },
      { date: '2026-08-23', time: 'TBD', teams: ['Grand Final'], stage: 'Grand Final', score1: 'Team Spirit', score2: 'TEAM VISION', winner: 'Spirit 3-2' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '$1,660,200' },
      { placement: '2nd', amount: '$507,800' },
      { placement: '3rd', amount: '$351,600' },
      { placement: '4th', amount: '$234,400' },
      { placement: '5th-6th', amount: '$195,300' },
      { placement: '7th-8th', amount: '$156,300' },
      { placement: '9th-13th', amount: '$70,300' },
      { placement: '14th-15th', amount: '$39,100' },
      { placement: '16th', amount: '$19,500' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Lower Bracket Finals',
          matches: [
            { team1: 'Team Spirit', team2: 'Team Yandex', score1: '2', score2: '0', winner: 'Team Spirit' }
          ]
        },
        {
          name: 'Upper Bracket Finals',
          matches: [
            { team1: 'TEAM VISION', team2: 'Team Yandex', score1: 'TBD', score2: 'TBD', winner: 'TEAM VISION' }
          ]
        },
        {
          name: 'Grand Final',
          matches: [
            { team1: 'Team Spirit', team2: 'TEAM VISION', score1: '3', score2: '2', winner: 'Team Spirit' }
          ]
        }
      ]
    },
  },
  {
    id: 'dota2-riyadh-2026', slug: 'dota2-riyadh-2026', gameId: 'dota2', gameName: 'Dota 2',
    name: 'ESL One Riyadh 2026', organizer: 'ESL / Saudi Esports Federation',
    startDate: '2026-07-06', endDate: '2026-07-14', dateLabel: '6–14 Jul 2026', region: 'Global', location: 'Riyadh, Saudi Arabia',
    prizePool: '$5,000,000', teams: 16, format: 'Group stage followed by single-elimination playoffs', status: 'completed',
    sourceUrl: 'https://liquipedia.net/dota2/ESL/One/Riyadh/2026', sourceName: 'ESL / Liquipedia', updatedAt: '2026-12-02',
    summary: 'ESL One Riyadh 2026 featured 16 invited teams competing at Boulevard City. The tournament concluded with the Grand Final on 14 July. Match results and the champion are listed on the official Liquipedia page.',
    participants: ['Team Spirit', 'Team Liquid', 'PSG.LGD', 'OG', 'Secret', 'Tundra Esports', 'Talon Esports', 'TSM', 'beastcoast', 'Evil Geniuses', 'Thunder Predator', 'Entity', 'Aster', 'Virtus.pro', 'Alliance', 'NaVi'],
    participantsLabel: 'Participating teams',
    participantsSourceUrl: 'https://liquipedia.net/dota2/ESL/One/Riyadh/2026',
    participantsSourceName: 'Liquipedia',
  },
  {
    id: 'lol-worlds-2026', slug: 'lol-worlds-2026', gameId: 'league', gameName: 'League of Legends',
    name: 'World Championship 2026', organizer: 'Riot Games',
    startDate: '2026-10-15', endDate: '2026-11-14', dateLabel: '15 Oct – 14 Nov 2026', region: 'Global', location: 'Los Angeles / Allen, Texas / Brooklyn, NY',
    prizePool: '$5,000,000', teams: 19, format: 'Play-In (4 teams), Swiss Stage (16 teams), Knockout Stage (8 teams)', status: 'live',
    sourceUrl: 'https://lolesports.com/en-US', sourceName: 'Riot Games LoL Esports', updatedAt: '2026-12-02',
    summary: "The announced 15 October–14 November event window has ended. This listing does not contain a verified final bracket or champion; those result fields remain unknown until confirmed from Riot’s completed event records.",
    participants: ['Gen.G', 'Hanwha Life Esports', 'T1', 'Dplus Kia', 'G2 Esports', 'Movistar KOI', 'Karmine Corp', 'Team Liquid', 'LYON', 'Cloud9', 'Anyone\'s Legend', 'Bilibili Gaming', 'TOP Esports', 'Shanghai Invictus Gaming', 'Team Secret Whales', 'CTBC Flying Oyster', 'MVK Esports', 'LOS', 'FURIA'],
    participantsLabel: 'Qualified teams',
    participantsNote: '19 teams qualified from regional leagues and MSI 2026.',
    participantsSourceUrl: 'https://lolesports.com/en-US/news/worlds-2026-primer',
    participantsSourceName: 'Riot Games LoL Esports',
    matchSchedule: [
      { date: '2026-10-15', time: 'TBD', teams: ['Play-In Stage Start'], stage: 'Play-In', score1: '4', score2: 'teams', winner: 'Double-elimination Bo5' },
      { date: '2026-10-18', time: 'TBD', teams: ['Swiss Stage Start'], stage: 'Swiss Stage', score1: '16', score2: 'teams', winner: '5 rounds, Bo1/Bo3' },
      { date: '2026-10-23', time: '12:00 PM CDT', teams: ['Swiss Round 1'], stage: 'Swiss Stage', score1: '8', score2: 'matches', winner: 'Adv/elim matches' },
      { date: '2026-10-24', time: '12:00 PM CDT', teams: ['Swiss Round 2'], stage: 'Swiss Stage', score1: '8', score2: 'matches', winner: '3 wins advance' },
      { date: '2026-10-25', time: '12:00 PM CDT', teams: ['Swiss Round 3'], stage: 'Swiss Stage', score1: '8', score2: 'matches', winner: '3 losses out' },
      { date: '2026-10-26', time: '12:00 PM CDT', teams: ['Swiss Round 4'], stage: 'Swiss Stage', score1: '8', score2: 'matches', winner: 'Final rounds' },
      { date: '2026-10-31', time: '12:00 PM CDT', teams: ['Swiss Round 5'], stage: 'Swiss Stage', score1: '8', score2: 'matches', winner: 'Swiss complete' },
      { date: '2026-11-03', time: '4:00 PM CST', teams: ['Quarterfinals'], stage: 'Knockout', score1: 'Bo5', score2: 'matches', winner: 'Allen, Texas' },
      { date: '2026-11-04', time: '4:00 PM CST', teams: ['Quarterfinals'], stage: 'Knockout', score1: 'Bo5', score2: 'matches', winner: 'Allen, Texas' },
      { date: '2026-11-05', time: '4:00 PM CST', teams: ['Quarterfinals'], stage: 'Knockout', score1: 'Bo5', score2: 'matches', winner: 'Allen, Texas' },
      { date: '2026-11-06', time: '4:00 PM CST', teams: ['Quarterfinals'], stage: 'Knockout', score1: 'Bo5', score2: 'matches', winner: 'Allen, Texas' },
      { date: '2026-11-07', time: '4:00 PM CST', teams: ['Semifinals'], stage: 'Knockout', score1: 'Bo5', score2: 'matches', winner: 'Allen, Texas' },
      { date: '2026-11-08', time: '4:00 PM CST', teams: ['Semifinals'], stage: 'Knockout', score1: 'Bo5', score2: 'matches', winner: 'Allen, Texas' },
      { date: '2026-11-14', time: '2:00 PM EST', teams: ['Grand Final'], stage: 'Knockout', score1: 'Bo5', score2: 'match', winner: 'Barclays Center, Brooklyn' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '$2,225,000' },
      { placement: '2nd', amount: '$600,000' },
      { placement: '3rd-4th', amount: '$300,000' },
      { placement: '5th-8th', amount: '$200,000' },
      { placement: '9th-14th', amount: '$100,000' },
      { placement: '15th-18th', amount: '$50,000' },
      { placement: '19th', amount: '$25,000' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Play-In Stage',
          matches: [
            { team1: 'Karmine Corp', team2: 'Cloud9', score1: 'TBD', score2: 'TBD', winner: 'Advances to Swiss' },
            { team1: 'MVK Esports', team2: 'Winner', score1: 'TBD', score2: 'TBD', winner: 'Double-elimination' }
          ]
        },
        {
          name: 'Swiss Stage',
          matches: [
            { team1: '8 Teams Advance', team2: '8 Teams Eliminated', score1: '3W-0L/3W-1L/3W-2L', score2: '3L', winner: 'To Knockout' }
          ]
        },
        {
          name: 'Knockout Stage',
          matches: [
            { team1: 'Quarterfinal Winners', team2: 'Semifinal Winners', score1: 'Bo5', score2: 'Bo5', winner: 'Grand Final' }
          ]
        }
      ]
    },
  },
  {
    id: 'lol-msi-2026', slug: 'lol-msi-2026', gameId: 'league', gameName: 'League of Legends',
    name: 'Mid-Season Invitational 2026', organizer: 'Riot Games',
    startDate: '2026-05-01', endDate: '2026-05-21', dateLabel: '1–21 May 2026', region: 'Global', location: 'Chengdu, China',
    prizePool: '$250,000', teams: 13, format: 'Double round robin group stage followed by bracket stage', status: 'completed',
    sourceUrl: 'https://liquipedia.net/leagueoflegends/Mid-Season/Invitational/2026', sourceName: 'Riot Games / Liquipedia', updatedAt: '2026-12-02',
    summary: 'MSI 2026 featured 13 teams from all major regions. The tournament concluded in Chengdu. Match results and the champion are listed on the official Liquipedia page.',
    participants: ['T1', 'Gen.G', 'JD Gaming', 'Bilibili Gaming', 'LNG Esports', 'Royal Never Give Up', 'WBG', 'FunPlus Phoenix', 'Edward Gaming', 'G2 Esports', 'Fnatic', 'MAD Lions KOI', 'Team Liquid'],
    participantsLabel: 'Participating teams',
    participantsSourceUrl: 'https://liquipedia.net/leagueoflegends/Mid-Season/Invitational/2026',
    participantsSourceName: 'Liquipedia',
  },
  {
    id: 'bgmi-bmsd-2026', slug: 'bgmi-bmsd-2026', gameId: 'bgmi', gameName: 'BGMI',
    name: 'Battlegrounds Mobile India Showdown 2026 (BMSD)', organizer: 'KRAFTON India',
    startDate: '2026-09-22', endDate: '2026-10-18', dateLabel: '22 Sep – 18 Oct 2026',
    region: 'India', location: 'Savaaya Convention, Hyderabad', teams: 16,
    format: '18 matches over 3 days; highest-scoring team wins', status: 'completed',
    sourceUrl: 'https://www.linkedin.com/posts/kraftoninc-india_kraftonforindia-gamingforindia-bgmi-activity-7485252349389643776-GtHg',
    sourceName: 'KRAFTON India', updatedAt: '2026-12-02',
    summary: 'Team SouL won BMSD 2026 with 155 points and 2 chicken dinners after 18 matches. Gladiators Esports finished second with 141 points, and iQOO 8Bit third with 140 points. The top 6 teams qualified for BMIC 2026, and the champion earned a PMGC 2026 spot.',
    participants: ['Team SouL', 'Gladiators Esports', 'iQOO 8Bit', 'K9 Esports', 'Blitz Epigrotive Gaming', 'Team Outrage', 'Version1 x Blue Army', 'WELT ESPORTS', 'META NINZA', 'Team Apex Gaming', 'Revenant Xspark', 'MYTH OFFICIAL', 'Wyld Fangs', 'Nebula Esports', 'Godlike Esports', 'Genesis Esports'],
    participantsLabel: 'Grand Finals teams',
    participantsNote: '16 teams competed in the LAN Grand Finals from 16-18 October.',
    participantsSourceUrl: 'https://www.talkesport.com/news/bmsd-2026-grand-finals-semi-finals-and-survival-stage-teams-confirmed/',
    participantsSourceName: 'TalkEsport',
    matchSchedule: [
      { date: '2026-10-16', time: '13:45 IST', teams: ['Match 1 - All Teams'], stage: 'Day 1', score1: '6', score2: 'matches', winner: 'SouL: 34 pts (9th)' },
      { date: '2026-10-16', time: '14:25 IST', teams: ['Match 2 - All Teams'], stage: 'Day 1', score1: '6', score2: 'matches', winner: '3 days total' },
      { date: '2026-10-16', time: '15:10 IST', teams: ['Match 3 - All Teams'], stage: 'Day 1', score1: '6', score2: 'matches', winner: '18 matches' },
      { date: '2026-10-16', time: '15:50 IST', teams: ['Match 4 - All Teams'], stage: 'Day 1', score1: '6', score2: 'matches', winner: 'Smash Point: 126' },
      { date: '2026-10-16', time: '16:40 IST', teams: ['Match 5 - All Teams'], stage: 'Day 1', score1: '6', score2: 'matches', winner: '16 teams' },
      { date: '2026-10-16', time: '17:20 IST', teams: ['Match 6 - All Teams'], stage: 'Day 1', score1: '6', score2: 'matches', winner: '8Bit led Day 2' },
      { date: '2026-10-17', time: '13:45 IST', teams: ['Match 7 - All Teams'], stage: 'Day 2', score1: '6', score2: 'matches', winner: '8Bit: 116 pts (1st)' },
      { date: '2026-10-17', time: '14:25 IST', teams: ['Match 8 - All Teams'], stage: 'Day 2', score1: '6', score2: 'matches', winner: 'Blitz: 100 pts (2nd)' },
      { date: '2026-10-17', time: '15:10 IST', teams: ['Match 9 - All Teams'], stage: 'Day 2', score1: '6', score2: 'matches', winner: 'K9: 99 pts (3rd)' },
      { date: '2026-10-17', time: '15:50 IST', teams: ['Match 10 - All Teams'], stage: 'Day 2', score1: '6', score2: 'matches', winner: 'Welt: 88 pts (4th)' },
      { date: '2026-10-17', time: '16:40 IST', teams: ['Match 11 - All Teams'], stage: 'Day 2', score1: '6', score2: 'matches', winner: 'Outrage: 85 pts (5th)' },
      { date: '2026-10-17', time: '17:20 IST', teams: ['Match 12 - All Teams'], stage: 'Day 2', score1: '6', score2: 'matches', winner: 'SouL: 88 pts (4th)' },
      { date: '2026-10-18', time: '13:45 IST', teams: ['Match 13 - All Teams'], stage: 'Day 3', score1: '6', score2: 'matches', winner: 'SouL won Day 3' },
      { date: '2026-10-18', time: '14:25 IST', teams: ['Match 14 - All Teams'], stage: 'Day 3', score1: '6', score2: 'matches', winner: 'SouL WWCD Match 14' },
      { date: '2026-10-18', time: '15:10 IST', teams: ['Match 15 - All Teams'], stage: 'Day 3', score1: '6', score2: 'matches', winner: 'Final standings' },
      { date: '2026-10-18', time: '15:50 IST', teams: ['Match 16 - All Teams'], stage: 'Day 3', score1: '6', score2: 'matches', winner: 'Gladiators: 141 pts (2nd)' },
      { date: '2026-10-18', time: '16:40 IST', teams: ['Match 17 - All Teams'], stage: 'Day 3', score1: '6', score2: 'matches', winner: '8Bit: 140 pts (3rd)' },
      { date: '2026-10-18', time: '17:20 IST', teams: ['Match 18 - All Teams'], stage: 'Day 3', score1: '6', score2: 'matches', winner: 'SouL Champion 155 pts' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '₹30,00,000' },
      { placement: '2nd', amount: '₹15,00,000' },
      { placement: '3rd', amount: '₹10,00,000' },
      { placement: '4th', amount: '₹7,50,000' },
      { placement: '5th', amount: '₹6,25,000' },
      { placement: '6th', amount: '₹4,50,000' },
      { placement: '7th-8th', amount: '₹3,75,000' },
      { placement: '9th-10th', amount: '₹2,50,000' },
      { placement: '11th-12th', amount: '₹2,00,000' },
      { placement: '13th-14th', amount: '₹1,50,000' },
      { placement: '15th-16th', amount: '₹1,25,000' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Final Standings',
          matches: [
            { team1: 'Team SouL', team2: 'Gladiators Esports', score1: '155', score2: '141', winner: 'Team SouL' },
            { team1: 'iQOO 8Bit', team2: 'K9 Esports', score1: '140', score2: 'N/A', winner: '3rd place' }
          ]
        }
      ]
    },
  },
  {
    id: 'bgmi-bmic-2026', slug: 'bgmi-bmic-2026', gameId: 'bgmi', gameName: 'BGMI',
    name: 'BGMI International Cup 2026 (BMIC)', organizer: 'KRAFTON India',
    startDate: '2026-10-30', endDate: '2026-11-01', dateLabel: '30 Oct – 1 Nov 2026',
    region: 'India, South Korea and Japan', location: 'Mumbai, India', teams: 16,
    format: "16 teams; 18-match Grand Finals across three days", status: 'completed',
    sourceUrl: "https://www.talkesport.com/mobile-gaming/bgmi/ns-redforce-win-bmic-2026/",
    sourceName: "TalkEsport (event results report)", updatedAt: '2026-12-02',
    summary: "Nongshim RedForce won BMIC 2026 with 233 points from 18 matches, taking five Chicken Dinners. NS RedForce earned ₹30 lakh and a PMGC 2026 Gauntlet place. The 16-team event ran 30 October–1 November at The Dome, SVP Indoor Stadium, Mumbai.",
    participantsNote: "Six teams represented India, five South Korea and five Japan. Final standings and score are reported by TalkEsport.",
  },
  {
    id: 'pubgm-pmps-korea-s2-2026', slug: 'pubgm-pmps-korea-s2-2026', gameId: 'pubg', gameName: 'PUBG Mobile',
    name: 'PUBG MOBILE Pro Series Korea 2026 Season 2', organizer: 'PUBG MOBILE Esports Korea',
    startDate: '2026-10-03', endDate: '2026-10-18', dateLabel: '3–18 Oct 2026', region: 'South Korea', location: 'Daejeon Dream Arena',
    prizePool: '₩40,000,000', teams: 16, format: 'Five circuit days followed by two Finals days; six matches per day', status: 'completed',
    sourceUrl: 'https://esports.pubgmobile.kr/en/news/208', sourceName: 'PUBG MOBILE Esports Korea', updatedAt: '2026-12-02',
    summary: 'PMPS Korea Season 2 completed its 17–18 October Finals at Daejeon Dream Arena. The official event page confirms 16 teams and a ₩40 million prize pool. The champion qualifies for PMGC 2026; the top three qualify for BMIC subject to the duplicate-slot rule. The checked official schedule does not expose a final standings table, so no score or winner is claimed.',
    participants: ['5Hz', 'APEX', 'Chungnam CNJ esports', 'DAEJEON GAME PT', 'Dplus Kia', 'FN SEJONG', 'FOCUS', 'G.N. Revenant NOVA', 'GyeongBuk Ascenders', 'INCHEON WAVE', 'Jeonnam Esports', 'KIWOOM DRX', 'KX GAMING', 'NS RedForce', 'Re Mind', 'TEAM CG'],
    participantsLabel: 'Participating teams',
    participantsSourceUrl: 'https://esports.pubgmobile.kr/ko/events',
    participantsSourceName: 'PUBG MOBILE Esports Korea',
  },
  {
    id: 'pubgm-pmwc-ewc-2026', slug: 'pubgm-pmwc-ewc-2026', gameId: 'pubg', gameName: 'PUBG Mobile',
    name: 'PUBG MOBILE World Cup 2026 at Esports World Cup', organizer: 'Esports World Cup Foundation / PUBG MOBILE Esports',
    startDate: '2026-08-06', endDate: '2026-08-16', dateLabel: '6–16 Aug 2026', region: 'Global', location: 'Paris, France',
    prizePool: '$3,000,000', teams: 32, format: 'Group Stage, Survival Stage and Match Point Finals', status: 'completed',
    sourceUrl: 'https://ewc-web.prod.esf-systems.com/en/competitions/2026/pmwc', sourceName: 'Esports World Cup', updatedAt: '2026-12-02',
    summary: 'The official EWC results page lists S2G Esports as champion and QZZ as MVP. Thirty-two teams competed in Paris; the EWC rulebook lists a $3 million prize pool for PUBG MOBILE.',
    participants: ['4Thrives Esports', '721 GS Esports', 'AG.AL', 'Alpha7 Esports', 'AlUla Club Esports', 'Aurora Gaming', 'DOPENESS', 'eArena', 'ETSH Esports', 'FURIA', 'Gaming Stars Esports', 'Geekay Esports', 'GOAT Team', 'GodLike Esports', 'Horaa Esports', 'Hustler Crew', 'IDA Esports', 'Kiwoom DRX', 'Nigma Galaxy', 'Nongshim RedForce', 'Orangutan', 'S2G Esports', 'Team Flash', 'Team RRQ', 'Team Vitality', 'ThunderTalk Gaming', 'Tianba', 'TT Project', 'ULF Esports', 'Wolves Esports', 'XForce Rejects', 'Yangon Galacticos'],
    participantsLabel: 'Participating teams',
    participantsNote: 'The roster list is cross-checked against official EWC event results; final standings are on the linked event page.',
    participantsSourceUrl: 'https://ewc-web.prod.esf-systems.com/en/competitions/2026/pmwc',
    participantsSourceName: 'Esports World Cup official results',
  },
  {
    id: 'pubgm-pmgc-2026', slug: 'pubgm-pmgc-2026', gameId: 'pubg', gameName: 'PUBG Mobile',
    name: 'PUBG MOBILE Global Championship 2026', organizer: 'KRAFTON / PUBG MOBILE Esports',
    startDate: '2026-11-26', endDate: '2026-12-13', dateLabel: '26 Nov - 13 Dec 2026', region: 'Global', location: 'Istanbul, Turkey',
    prizePool: '$3,000,000', format: 'Gauntlet, Group Stage, Last Chance and Grand Finals', status: 'completed',
    sourceUrl: 'https://press.levelinfinite.com/en-US/FINAL-PREPARATIONS-UNDERWAY-AS-2026-PUBG-MOBILE-GLOBAL-CHAMPIONSHIP-GE', sourceName: 'Level Infinite - PUBG MOBILE Esports', updatedAt: '2026-12-15',
    summary: 'The published Istanbul schedule ended December 13. Fifteen qualifying places and one host invitation made up the 16-team finals field.',
  },
  {
    id: 'pubg-asia-stars-2026', slug: 'pubg-asia-stars-2026', gameId: 'pubg_battlegrounds', gameName: 'PUBG: BATTLEGROUNDS',
    name: 'PUBG Asia Stars Tournament & Web Event 2026', organizer: 'KRAFTON / PUBG: BATTLEGROUNDS',
    startDate: '2026-09-17', endDate: '2026-09-20', dateLabel: '17–20 Sep 2026 (tournament); web event through 13 Oct', region: 'Asia', location: 'Online',
    format: 'Six-region streamer competition across PUBG UGC modes plus web event', status: 'completed',
    sourceUrl: 'https://pubg.com/en/events/notice/10926', sourceName: 'PUBG: BATTLEGROUNDS official event notice', updatedAt: '2026-12-02',
    summary: 'PUBG’s official notice lists tournament broadcasts on 17, 19 and 20 September for six Asian regions, with a separate web event open through 13 October. The notice does not provide a result table in its overview.',
  },
  {
    id: 'free-fire-ffws-global-finals-2026', slug: 'free-fire-ffws-global-finals-2026', gameId: 'freefire', gameName: 'Free Fire',
    name: 'Free Fire World Series Global Finals 2026', organizer: 'Garena',
    startDate: '2026-11-06', dateLabel: 'Begins 6 Nov 2026; runs across four weekends', region: 'Global', location: 'Bangkok, Thailand', teams: 24,
    format: 'Global Finals across four high-stakes weekends; detailed stage schedule not listed in the roadmap', status: 'upcoming',
    sourceUrl: 'https://ff.garena.com/en/article/1605/', sourceName: 'Garena Free Fire', updatedAt: '2026-12-02',
    summary: 'Garena’s roadmap scheduled the 24-team FFWS Global Finals to begin on 6 November in Bangkok and run across four weekends. That event window has passed; the final date, venue, prize pool, qualified roster and results are not confirmed in this listing.',
    participantsLabel: 'Qualified teams', participantsNote: 'The cited Garena roadmap confirms a 24-team field but does not list the qualified teams.',
  },
  {
    id: 'valorant-champions-shanghai-2026', slug: 'valorant-champions-shanghai-2026', gameId: 'valorant', gameName: 'VALORANT',
    name: 'VALORANT Champions Shanghai 2026', organizer: 'Riot Games',
    startDate: '2026-09-24', endDate: '2026-10-18', dateLabel: '24 Sep – 18 Oct 2026', region: 'Global', location: 'Shanghai, China', teams: 16,
    format: 'Four-group stage followed by double-elimination playoffs; best-of-three except best-of-five finals', status: 'completed',
    sourceUrl: 'https://valorantesports.com/en-US/news/champions-shanghai-everything-you-need-to-know', sourceName: 'VALORANT Esports', updatedAt: '2026-12-02',
    summary: 'LOUD defeated Team Vitality 3-1 in the Grand Final on 18 October 2026 at Shanghai Mercedes-Benz Arena to win their second VALORANT Champions title. LOUD became the first organization to win Champions twice. The tournament featured 16 teams from Americas, EMEA, Pacific, and China competing for a $2.25 million prize pool.',
    participants: ['LOUD', 'Team Vitality', '100 Thieves', 'G2 Esports', 'NRG', 'T1', 'Nongshim RedForce', 'Paper Rex', 'Team Liquid', 'Karmine Corp', 'Global Esports', 'FUT Esports', 'JD Gaming', 'Edward Gaming', 'TYLOO', 'Xi Lai Gaming'],
    participantsLabel: 'Qualified teams',
    participantsNote: '16 teams qualified from VCT Americas, EMEA, Pacific, and China leagues.',
    participantsSourceUrl: 'https://vlr.gg/event/2766/valorant-champions-2026',
    participantsSourceName: 'VLR.gg',
    matchSchedule: [
      { date: '2026-09-24', time: 'TBD', teams: ['Group Stage Start'], stage: 'Group Stage', score1: '16', score2: 'teams', winner: '4 groups' },
      { date: '2026-09-25', time: 'TBD', teams: ['Group A Matches'], stage: 'Group Stage', score1: 'Bo3', score2: 'matches', winner: '100T 1st Group A' },
      { date: '2026-09-26', time: 'TBD', teams: ['Group B Matches'], stage: 'Group Stage', score1: 'Bo3', score2: 'matches', winner: 'Team Vitality 1st Group B' },
      { date: '2026-09-27', time: 'TBD', teams: ['Group C Matches'], stage: 'Group Stage', score1: 'Bo3', score2: 'matches', winner: 'LOUD 1st Group C' },
      { date: '2026-09-28', time: 'TBD', teams: ['Group D Matches'], stage: 'Group Stage', score1: 'Bo3', score2: 'matches', winner: 'NRG 1st Group D' },
      { date: '2026-10-04', time: 'TBD', teams: ['Group Stage Complete'], stage: 'Group Stage', score1: '8', score2: 'advance', winner: 'To Playoffs' },
      { date: '2026-10-07', time: 'TBD', teams: ['Upper Quarterfinals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'NRG, LOUD, VIT advance' },
      { date: '2026-10-08', time: 'TBD', teams: ['Upper Quarterfinals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: '100T, G2 advance' },
      { date: '2026-10-09', time: 'TBD', teams: ['Lower Round 1'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'Elimination matches' },
      { date: '2026-10-10', time: 'TBD', teams: ['Lower Rounds'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'Teams eliminated' },
      { date: '2026-10-11', time: 'TBD', teams: ['Upper Semifinals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'LOUD, VIT advance' },
      { date: '2026-10-12', time: 'TBD', teams: ['Lower Semifinals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: '100T advances' },
      { date: '2026-10-13', time: 'TBD', teams: ['Lower Semifinals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'G2 advances' },
      { date: '2026-10-14', time: 'TBD', teams: ['Lower Finals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: '100T vs G2' },
      { date: '2026-10-15', time: 'TBD', teams: ['Upper Finals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'LOUD advances to GF' },
      { date: '2026-10-16', time: 'TBD', teams: ['Lower Finals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'Team Vitality advances' },
      { date: '2026-10-17', time: 'TBD', teams: ['Lower Bracket Finals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'VIT 2-0' },
      { date: '2026-10-18', time: '14:00 UTC+8', teams: ['Grand Final'], stage: 'Grand Final', score1: 'LOUD', score2: 'Team Vitality', winner: 'LOUD 3-1' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '$1,000,000' },
      { placement: '2nd', amount: '$400,000' },
      { placement: '3rd', amount: '$250,000' },
      { placement: '4th', amount: '$130,000' },
      { placement: '5th-6th', amount: '$85,000' },
      { placement: '7th-8th', amount: '$50,000' },
      { placement: '9th-12th', amount: '$30,000' },
      { placement: '13th-16th', amount: '$20,000' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Group Stage',
          matches: [
            { team1: 'Group A Winner', team2: 'Group B Winner', score1: '100T', score2: 'Team Vitality', winner: 'Advanced' },
            { team1: 'Group C Winner', team2: 'Group D Winner', score1: 'LOUD', score2: 'NRG', winner: 'Advanced' }
          ]
        },
        {
          name: 'Playoffs',
          matches: [
            { team1: 'Upper Semifinals', team2: 'Winners', score1: 'LOUD', score2: 'Team Vitality', winner: 'To Upper Final' },
            { team1: 'Lower Bracket', team2: 'Winners', score1: '100T', score2: 'G2', winner: 'To Lower Final' }
          ]
        },
        {
          name: 'Grand Final',
          matches: [
            { team1: 'LOUD', team2: 'Team Vitality', score1: '3', score2: '1', winner: 'LOUD Champion' }
          ]
        }
      ]
    },
  },
  {
    id: 'hok-kic-2026', slug: 'hok-kic-2026', gameId: 'honor_of_kings', gameName: 'Honor of Kings',
    name: 'Honor of Kings International Championship 2026', organizer: 'Level Infinite / TiMi Studios',
    dateLabel: 'Dates pending official verification', region: 'Unknown', location: 'Pending organizer confirmation',
    format: 'Pending official organizer confirmation', status: 'upcoming',
    sourceUrl: 'https://www.levelinfinite.com/', sourceName: 'Level Infinite (official publisher home)', updatedAt: '2026-12-02',
    summary: 'Current event dates, venue, team field, format, prize pool, qualified teams and results are pending confirmation from the official organizer. This entry was retained as an unverified listing; use Level Infinite’s official announcements for confirmed details.',
  },
  {
    id: 'valorant-game-changers-americas-lcq-2026', slug: 'valorant-game-changers-americas-lcq-2026', gameId: 'valorant', gameName: 'VALORANT',
    name: 'Game Changers Americas Last Chance Qualifier 2026', organizer: 'Riot Games', startDate: '2026-10-14', endDate: '2026-10-15', dateLabel: '14–15 Oct 2026',
    region: 'Americas', location: 'Riot Games Arena, São Paulo, Brazil', teams: 3,
    format: 'Three-team round robin Bo3 on 14 Oct; top two advance to a Bo5 final on 15 Oct', status: 'completed',
    sourceUrl: 'https://valorantesports.com/en-US/leagues/gc_americas_lcq', sourceName: 'VALORANT Esports', updatedAt: '2026-12-02',
    summary: 'The Americas LCQ concluded on 15 October 2026. FlyQuest RED defeated MIBR 3-0 in the Bo5 final to qualify for the Game Changers Championship. FlyQuest RED had previously won 2-1 over Akave Esports and 2-0 over MIBR in the round robin.',
    participants: ['MIBR', 'Akave Esports Black', 'FlyQuest RED'],
    participantsLabel: 'Participating teams',
    participantsSourceUrl: 'https://valorantesports.com/en-US/leagues/gc_americas_lcq',
    participantsSourceName: 'Riot Games VALORANT Esports',
  },
  {
    id: 'valorant-game-changers-championship-2026', slug: 'valorant-game-changers-championship-2026', gameId: 'valorant', gameName: 'VALORANT',
    name: 'VALORANT Game Changers Championship 2026', organizer: 'Riot Games', startDate: '2026-10-22', endDate: '2026-11-01', dateLabel: '22 Oct – 1 Nov 2026',
    region: 'Global', location: 'São Paulo, Brazil', prizePool: '$500,000', teams: 10,
    format: '10-team double-elimination bracket; Bo3 matches, Bo5 for Lower Final and Grand Final', status: 'completed',
    sourceUrl: "https://valorantesports.com/en-US/results/117200126947483851/stage/117200188348360454", sourceName: "Riot Games VALORANT Esports", updatedAt: '2026-12-02',
    summary: "Gentle Mates won the VALORANT Game Changers Championship 2026 after the event ran 22 October–1 November in São Paulo. Riot’s completed bracket lists M8 as runner-up. The 10-team tournament used a double-elimination format and a $500,000 prize pool.",
    participants: ['Team Liquid Brazil', 'MIBR GC', 'G2 Gozen', 'Gentle Mates GC', 'SK Nebula', 'Gen.G GC', 'FENNEL GC', 'Nova Esports GC', 'KRÜ Blaze', 'Shopify Rebellion Gold'],
    participantsLabel: 'Qualified teams',
    participantsNote: '10 teams from EMEA (3), Pacific (2), China (1), Brazil (1), LATAM (1), NA (1), Americas LCQ (1).',
    participantsSourceUrl: 'https://www.strafe.com/news/read/valorant-game-changers-championship-2026-teams-format-schedule/',
    participantsSourceName: 'Strafe',
    matchSchedule: [
      { date: '2026-10-22', time: 'TBD', teams: ['FENNEL GC vs MIBR GC'], stage: 'Upper Round 1', score1: 'Bo3', score2: 'match', winner: 'To Quarterfinals' },
      { date: '2026-10-22', time: 'TBD', teams: ['SK Nebula vs Nova Esports GC'], stage: 'Upper Round 1', score1: 'Bo3', score2: 'match', winner: 'To Quarterfinals' },
      { date: '2026-10-23', time: 'TBD', teams: ['Upper Quarterfinals'], stage: 'Quarterfinals', score1: 'Bo3', score2: 'matches', winner: 'To Semifinals' },
      { date: '2026-10-24', time: 'TBD', teams: ['Upper Quarterfinals'], stage: 'Quarterfinals', score1: 'Bo3', score2: 'matches', winner: 'To Semifinals' },
      { date: '2026-10-27', time: 'TBD', teams: ['Upper Semifinals'], stage: 'Semifinals', score1: 'Bo3', score2: 'matches', winner: 'To Upper Final' },
      { date: '2026-10-28', time: 'TBD', teams: ['Lower Quarterfinals'], stage: 'Lower Bracket', score1: 'Bo3', score2: 'matches', winner: 'To Lower Final' },
      { date: '2026-10-30', time: 'TBD', teams: ['Upper Final'], stage: 'Upper Final', score1: 'Bo3', score2: 'match', winner: 'To Grand Final' },
      { date: '2026-10-31', time: 'TBD', teams: ['Lower Final'], stage: 'Lower Final', score1: 'Bo5', score2: 'match', winner: 'To Grand Final' },
      { date: '2026-11-01', time: 'TBD', teams: ['Grand Final'], stage: 'Grand Final', score1: 'Bo5', score2: 'match', winner: 'Champion' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '$180,000' },
      { placement: '2nd', amount: '$100,000' },
      { placement: '3rd', amount: '$70,000' },
      { placement: '4th', amount: '$50,000' },
      { placement: '5th-6th', amount: '$35,000' },
      { placement: '7th-8th', amount: '$20,000' },
      { placement: '9th-10th', amount: '$10,000' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Upper Bracket',
          matches: [
            { team1: 'FENNEL GC', team2: 'MIBR GC', score1: 'Bo3', score2: 'match', winner: 'Upper Round 1' },
            { team1: 'SK Nebula', team2: 'Nova Esports GC', score1: 'Bo3', score2: 'match', winner: 'Upper Round 1' }
          ]
        },
        {
          name: 'Finals',
          matches: [
            { team1: 'Grand Final', team2: 'Champion', score1: 'Bo5', score2: 'match', winner: 'GCC Winner' }
          ]
        }
      ]
    },
  },
  {
    id: 'cs2-esl-pro-league-s24-2026', slug: 'cs2-esl-pro-league-s24-2026', gameId: 'cs2', gameName: 'Counter-Strike 2',
    name: 'ESL Pro League Season 24', organizer: 'ESL', startDate: '2026-10-03', endDate: '2026-10-11', dateLabel: '3–11 Oct 2026',
    region: 'Global', location: 'Katowice, Poland', prizePool: '$1,000,000', teams: 16, format: 'Swiss group stage followed by single-elimination playoffs', status: 'completed',
    sourceUrl: 'https://pro.eslgaming.com/csgo/proleague/', sourceName: 'ESL Pro League', updatedAt: '2026-12-02',
    summary: 'Team Vitality won ESL Pro League Season 24, defeating MOUZ 3-0 in the Grand Final. The tournament took place from October 3-11 in Katowice, Poland with 16 teams competing for a $1 million prize pool. ZywOo was named the tournament MVP. Vitality made a clean run through the group stage and defeated PARIVISION, Aurora Gaming, and MOUZ in the playoffs.',
    participants: ['Team Spirit', 'Team Falcons', 'MOUZ', '9z Team', 'Team Vitality', 'Natus Vincere', 'Legacy', 'FURIA', 'BetBoom Team', 'Aurora Gaming', 'G2 Esports', 'PARIVISION', '1Win', 'M80', 'Shinden', 'tyloo'],
    participantsLabel: 'Participating teams',
    participantsNote: '16 teams invited plus 4 from ESL Challenger League.',
    participantsSourceUrl: 'https://www.hltv.org/events/8244/esl-pro-league-season-24',
    participantsSourceName: 'HLTV',
    matchSchedule: [
      { date: '2026-10-03', time: 'TBD', teams: ['Group Stage Start'], stage: 'Group Stage', score1: '16', score2: 'teams', winner: 'Swiss format' },
      { date: '2026-10-07', time: 'TBD', teams: ['Group Stage End'], stage: 'Group Stage', score1: 'Top 8', score2: 'advance', winner: 'To Playoffs' },
      { date: '2026-10-09', time: 'TBD', teams: ['Quarterfinals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'Semifinals' },
      { date: '2026-10-10', time: 'TBD', teams: ['Semifinals'], stage: 'Playoffs', score1: 'Bo3', score2: 'matches', winner: 'Grand Final' },
      { date: '2026-10-11', time: 'TBD', teams: ['Grand Final'], stage: 'Grand Final', score1: 'Team Vitality', score2: 'MOUZ', winner: 'Vitality 3-0' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '$125,000' },
      { placement: '2nd', amount: '$50,000' },
      { placement: '3rd', amount: '$30,000' },
      { placement: '4th', amount: '$20,000' },
      { placement: '5th-8th', amount: '$10,000' },
      { placement: '9th-11th', amount: '$6,000' },
      { placement: '12th-14th', amount: '$4,000' },
      { placement: '15th-16th', amount: '$2,500' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Playoffs',
          matches: [
            { team1: 'Team Vitality', team2: 'PARIVISION', score1: '3', score2: '0', winner: 'Vitality' },
            { team1: 'Aurora Gaming', team2: 'Team Vitality', score1: '1', score2: '3', winner: 'Vitality' },
            { team1: 'Team Vitality', team2: 'MOUZ', score1: '3', score2: '0', winner: 'Vitality Champion' }
          ]
        }
      ],
    },
  },
  {
    id: 'cs2-thunderpick-world-championship-2026', slug: 'cs2-thunderpick-world-championship-2026', gameId: 'cs2', gameName: 'Counter-Strike 2',
    name: 'Thunderpick World Championship 2026', organizer: 'Thunderpick / BLAST', startDate: '2026-10-14', endDate: '2026-10-18', dateLabel: '14–18 Oct 2026',
    region: 'Global', location: 'BLAST Studio, Malta', prizePool: '$1,000,000', teams: 8,
    format: 'Two groups followed by playoffs and a third-place playoff', status: 'completed',
    sourceUrl: 'https://dev.blast.tv/cs/tournaments/thunderpick-world-championship-2026', sourceName: 'BLAST Counter-Strike event page', updatedAt: '2026-12-02',
    summary: 'Thunderpick World Championship 2026 concluded on 18 October 2026. FURIA won the Grand Final 3-2 over BetBoom, while Aurora defeated Team Falcons for third place. The tournament featured 8 teams competing at BLAST Studio in Malta for $1 million.',
    participants: ['9z', 'Aurora', 'Team Falcons', 'Ninjas in Pyjamas', 'Legacy', 'PARIVISION', 'FURIA', 'BetBoom'],
    participantsLabel: 'Participating teams', participantsSourceUrl: 'https://dev.blast.tv/cs/tournaments/thunderpick-world-championship-2026', participantsSourceName: 'BLAST Counter-Strike event page',
  },
  {
    id: 'cs2-pgl-masters-bucharest-2026', slug: 'cs2-pgl-masters-bucharest-2026', gameId: 'cs2', gameName: 'Counter-Strike 2',
    name: 'PGL Masters Bucharest 2026', organizer: 'PGL', startDate: '2026-10-24', endDate: '2026-10-31', dateLabel: '24–31 Oct 2026',
    region: 'Global', location: 'Bucharest, Romania', prizePool: '$1,250,000', teams: 16,
    format: 'Group stage, playoffs and third-place match; 16 teams', status: 'completed',
    sourceUrl: "https://www.hltv.org/events/8050/pgl-masters-bucharest-2026", sourceName: "HLTV (event results)", updatedAt: '2026-12-02',
    summary: 'PGL Masters Bucharest 2026 concluded on 31 October. FURIA defeated Nemiga 3–2 in the Grand Final; MOUZ beat Vitality 2–0 for third place. The event had 16 teams and a $1.25 million listed total prize pool.',
    participants: ['Team Spirit', 'Team Vitality', 'Natus Vincere', 'FURIA', 'MOUZ', 'Legacy', 'Aurora Gaming', 'G2 Esports', 'BetBoom Team', 'FUT Esports', '9z Team', 'The MongolZ', 'Nemiga Gaming', 'Team Liquid', 'DENDELE', 'TYLOO'],
    participantsLabel: 'Invited teams',
    participantsSourceUrl: "https://www.pglesports.com/cs2/pgl-masters-bucharest-2026/",
    participantsSourceName: "PGL official event page",
  },
  {
    id: 'cs2-pgl-singapore-major-2026', slug: 'cs2-pgl-singapore-major-2026', gameId: 'cs2', gameName: 'Counter-Strike 2',
    name: 'PGL Singapore Major 2026', organizer: 'PGL', startDate: '2026-11-25', endDate: '2026-12-13', dateLabel: '25 Nov – 13 Dec 2026',
    region: 'Global', location: 'Singapore', prizePool: '$1,250,000', teams: 32, format: 'Counter-Strike Major', status: 'upcoming',
    sourceUrl: 'https://blast.tv/cs/tournaments/pgl-singapore-major-2026', sourceName: 'BLAST.tv Counter-Strike', updatedAt: '2026-12-02',
    summary: 'PGL’s official event listing confirms a 32-team Major in Singapore from 25 November to 13 December, with a $1.25 million prize pool.',
  },
  {
    id: 'cs2-iem-beijing-2026', slug: 'cs2-iem-beijing-2026', gameId: 'cs2', gameName: 'Counter-Strike 2',
    name: 'IEM Beijing 2026', organizer: 'ESL', startDate: '2026-11-02', endDate: '2026-11-08', dateLabel: '2–8 Nov 2026',
    region: 'Global', location: 'Beijing, China', prizePool: '$1,250,000', teams: 16,
    format: 'Four stages: groups, playoffs and third-place playoff', status: "live",
    sourceUrl: 'https://blast.tv/cs/tournaments/iem-china-2026', sourceName: 'BLAST.tv Counter-Strike', updatedAt: '2026-12-02',
    summary: "The 2–8 November IEM Beijing event window has ended. The listing confirms 16 teams and a $1.25 million prize pool; final standings and match results are not confirmed in this entry.",
  },
  {
    id: 'cs2-blast-rivals-hk-2026', slug: 'cs2-blast-rivals-hk-2026', gameId: 'cs2', gameName: 'Counter-Strike 2',
    name: 'BLAST Premier Rivals Hong Kong 2026', organizer: 'BLAST', startDate: '2026-11-11', endDate: '2026-11-15', dateLabel: '11–15 Nov 2026',
    region: 'Global', location: 'Hong Kong', prizePool: '$1,000,000', teams: 8,
    format: 'Eight teams; group stage and playoffs', status: 'upcoming',
    sourceUrl: 'https://blast.tv/cs/tournaments/rivals-2026-season-2', sourceName: 'BLAST.tv Counter-Strike', updatedAt: '2026-12-02',
    summary: 'BLAST lists an eight-team event with a $1 million prize pool from 11–15 November in Hong Kong. Team lineups and further event details remain on the official event page.',
  },
  {
    id: 'fortnite-fncs-solo-october-2026', slug: 'fortnite-fncs-solo-october-2026', gameId: 'fortnite', gameName: 'Fortnite',
    name: 'FNCS Solo Tournament (October 2026)', organizer: 'Epic Games', startDate: '2026-10-05', endDate: '2026-10-27', dateLabel: '5–27 Oct 2026',
    region: 'Regional online competition', location: 'Online (7 regions)', prizePool: 'Regional prize pools vary by region',
    format: 'Solo qualifiers, Heats, Last Chance Qualifier and Finals; official rules list exact rounds', status: 'completed',
    sourceUrl: 'https://www.fortnite.com/competitive/rules-guidelines/rules-library/fortnite-championship-series-fncs-solos-2026-official-rules?region=NAC', sourceName: 'Fortnite Competitive official rules', updatedAt: '2026-12-02',
    summary: 'Epic’s official rules list the October FNCS Solos competition stages and regional scoring rules. The Finals window ended on 27 October; final placements are not reproduced here without a linked official results table.',
  },
  {
    id: 'apex-algs-y6-split-2-playoffs', slug: 'apex-algs-y6-split-2-playoffs', gameId: 'apex', gameName: 'Apex Legends',
    name: 'ALGS Year 6 Split 2 Playoffs', organizer: 'Electronic Arts', startDate: '2026-10-29', endDate: '2026-11-01', dateLabel: '29 Oct – 1 Nov 2026',
    region: 'Global', location: 'Orleans Arena, Las Vegas, United States', prizePool: '$2,000,000', teams: 40,
    format: 'Round-robin group stage, double-elimination bracket, Match Point Finals', status: 'completed',
    sourceUrl: 'https://algs.ea.com/en/year-6/split-2-playoffs/competition-overview', sourceName: 'Apex Legends Global Series', updatedAt: '2026-12-02',
    summary: "The ALGS Year 6 Split 2 Playoffs ran 29 October–1 November in Las Vegas, bringing together 40 teams from the Americas, EMEA, APAC North and APAC South for a $2 million prize pool. The event window has ended; use EA’s official event page for its published final standings.",
  },
  {
    id: 'rlcs-world-championship-2026', slug: 'rlcs-world-championship-2026', gameId: 'rocket_league', gameName: 'Rocket League',
    name: 'RLCS World Championship 2026', organizer: 'Rocket League Esports', startDate: '2026-09-15', endDate: '2026-09-20', dateLabel: '15–20 Sep 2026',
    region: 'Global', location: 'Dickies Arena, Fort Worth, Texas', prizePool: '$1,200,000', teams: 20, format: '2026 Rocket League World Championship', status: 'completed',
    sourceUrl: 'https://www.rocketleague.com/competitive/schedule', sourceName: 'Rocket League official schedule', updatedAt: '2026-12-02',
    summary: 'Team Falcons won the RLCS 2026 World Championship, defeating Spacestation Gaming 4-0 in the Grand Final. This was Team Falcons\' first Rocket League world championship title, making them the first MENA region team to win the RLCS World Championship. The tournament took place from September 15-20 at Dickies Arena in Fort Worth, Texas with 20 teams competing for a $1.2 million prize pool.',
    participants: ['Team Falcons', 'Spacestation Gaming', 'Karmine Corp', 'FUT Esports', 'NRG', 'Virtus.pro', 'Gentle Mates', 'Shopify Rebellion', 'FURIA', 'Manchester City', 'Twisted Minds', 'Team Vitality', 'Ninjas in Pyjamas', 'Wildcard', 'Bigodes', 'MIBR', 'Mate y Tapa', 'R8 Esports', 'Five Fears', 'TSM'],
    participantsLabel: 'Qualified teams',
    participantsNote: '20 teams qualified from EU, NA, SAM, MENA, OCE, APAC, and SSA regions.',
    participantsSourceUrl: 'https://www.rocketleague.com/news/2026-rocket-league-world-championship-primer',
    participantsSourceName: 'Rocket League Esports',
    matchSchedule: [
      { date: '2026-09-15', time: 'TBD', teams: ['Play-in Stage'], stage: 'Play-in', score1: '20', score2: 'teams', winner: 'To Group Stage' },
      { date: '2026-09-16', time: 'TBD', teams: ['Group Stage Start'], stage: 'Group Stage', score1: 'Round', score2: 'robin', winner: 'Advancement' },
      { date: '2026-09-17', time: 'TBD', teams: ['Group Stage'], stage: 'Group Stage', score1: 'Top', score2: 'advance', winner: 'To Playoffs' },
      { date: '2026-09-18', time: 'TBD', teams: ['Playoffs Start'], stage: 'Playoffs', score1: 'Lower', score2: 'bracket', winner: 'Elimination' },
      { date: '2026-09-19', time: 'TBD', teams: ['Playoffs Matches'], stage: 'Playoffs', score1: 'Bo7', score2: 'series', winner: 'Semifinals' },
      { date: '2026-09-20', time: 'TBD', teams: ['Grand Final'], stage: 'Grand Final', score1: 'Team Falcons', score2: 'Spacestation Gaming', winner: 'Falcons 4-0' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '$300,000' },
      { placement: '2nd', amount: '$153,000' },
      { placement: '3rd-4th', amount: '$99,000' },
      { placement: '5th-6th', amount: '$84,000' },
      { placement: '7th-8th', amount: '$66,000' },
      { placement: '9th-12th', amount: '$37,500' },
      { placement: '13th-16th', amount: '$17,250' },
      { placement: '17th-18th', amount: '$9,000' },
      { placement: '19th-20th', amount: '$6,000' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Playoffs',
          matches: [
            { team1: 'Team Falcons', team2: 'Karmine Corp', score1: '4', score2: '2', winner: 'Falcons' },
            { team1: 'Spacestation Gaming', team2: 'TBD', score1: '4', score2: 'TBD', winner: 'To Finals' }
          ]
        },
        {
          name: 'Grand Final',
          matches: [
            { team1: 'Team Falcons', team2: 'Spacestation Gaming', score1: '4', score2: '0', winner: 'Team Falcons Champion' }
          ]
        }
      ]
    }
  },
  {
    id: 'owcs-stage-3-2026', slug: 'owcs-stage-3-2026', gameId: 'overwatch', gameName: 'Overwatch 2',
    name: 'Overwatch Champions Series 2026 Stage 3', organizer: 'Overwatch Esports', startDate: '2026-10-03', endDate: '2026-11-08', dateLabel: '3 Oct – 8 Nov 2026 (regional schedules vary)',
    region: 'Regional leagues', location: 'Online regional competition', format: 'Regional Stage 3 leagues and playoffs; dates vary by region', status: 'upcoming',
    sourceUrl: 'https://overwatch.blizzard.com/en-us/news/24246297/owcs-2026-/', sourceName: 'Overwatch Esports', updatedAt: '2026-12-02',
    summary: 'Blizzard’s 2026 schedule separates OWCS Stage 3 by region. China’s regular-season weeks run 3–4, 10–11, 17–18, 24–25 October and 30 October–1 November, with playoffs on 7–8 November. NA and EMEA regular-season weekends run 10–11, 17–18 and 24–25 October, with playoffs on 30 October–1 November. The 2026 World Finals are scheduled for 2–6 December.',
  },
  {
    id: 'r6-osaka-major-2026', slug: 'r6-osaka-major-2026', gameId: 'rainbow_six', gameName: 'Rainbow Six Siege',
    name: 'BLAST R6 Major Osaka 2026', organizer: 'Ubisoft and BLAST', startDate: '2026-11-07', endDate: '2026-11-15', dateLabel: '7–15 Nov 2026',
    region: 'Global', location: 'ATC Hall, Osaka, Japan', prizePool: '$600,000', format: 'Global Major; winner earns a place at Six Invitational 2027', status: 'upcoming',
    sourceUrl: 'https://www.ubisoft.com/en-us/esports/rainbow-six/siege/presales/osaka', sourceName: 'Ubisoft R6 Esports', updatedAt: '2026-12-02',
    summary: 'Ubisoft confirms nine days of competition in Osaka, a $600,000 prize pool and a Six Invitational 2027 qualification place. Team lineups and match-by-match schedule are not yet listed on the ticket announcement.',
  },
  {
    id: 'ea-fc-pro-27-ladder-2026', slug: 'ea-fc-pro-27-ladder-2026', gameId: 'ea_fc', gameName: 'EA FC',
    name: 'EA SPORTS FC Pro 27 Open Ladder', organizer: 'Electronic Arts', startDate: '2026-09-21', endDate: '2026-10-03', dateLabel: '21 Sep – 3 Oct 2026',
    region: 'Ten online regions', location: 'In-game FC Pro mode', format: 'Open regional ladder; top-ranked competitors advance to Regional Qualifiers', status: 'completed',
    sourceUrl: 'https://www.ea.com/games/ea-sports-fc/fc-pro/news/fc-pro-27-deep-dive', sourceName: 'EA SPORTS FC Pro', updatedAt: '2026-12-02',
    summary: 'The Open Ladder ended 3 October. EA lists 1,376 advancing players across ten regions; Regional Qualifiers were scheduled for 10–11 October, followed by the Global Qualifier on 6–7 November according to EA’s newer event-specific announcement.',
  },
  {
    id: 'mlbb-mpl-ph-s18-playoffs-2026', slug: 'mlbb-mpl-ph-s18-playoffs-2026', gameId: 'mobile_legends', gameName: 'MLBB',
    name: 'MPL Philippines Season 18', organizer: 'MOONTON Games and Mineski Global',
    startDate: '2026-08-21', endDate: '2026-10-25', dateLabel: '21 Aug – 25 Oct 2026',
    region: 'Philippines', location: 'Victoria Sports Tower / PhilSports Arena, Pasig City', teams: 8,
    format: 'Double Round Robin Regular Season + Hybrid Elimination Playoffs', status: 'completed',
    sourceUrl: 'https://en.moonton.com/news/377.html', sourceName: 'MOONTON Games', updatedAt: '2026-12-02',
    summary: 'MPL Philippines Season 18 concluded in October. Aurora Gaming PH defeated Team Falcons 4–2 in the Grand Final to claim its first league title. MOONTON says both finalists will represent the Philippines at M8 in Istanbul in January 2027.',
    participants: ['Team Liquid PH', 'Team Falcons PH', 'ONIC PH', 'Aurora Gaming PH', 'Smart Omega', 'TNC Pro Team', 'AP.Bren', 'Twisted Minds PH'],
    participantsLabel: 'Franchise teams',
    participantsNote: '8 franchise teams competing in the eleventh consecutive season with franchise system.',
    participantsSourceUrl: 'https://liquipedia.net/mobilelegends/MPL/Philippines/Season_18',
    participantsSourceName: 'Liquipedia',
    matchSchedule: [
      { date: '2026-08-21', time: 'TBD', teams: ['Regular Season Start'], stage: 'Group Stage', score1: '8', score2: 'teams', winner: 'Double Round Robin' },
      { date: '2026-09-25', time: 'TBD', teams: ['Regular Season Matches'], stage: 'Group Stage', score1: 'Weekly', score2: 'matches', winner: 'Victoria Sports Tower' },
      { date: '2026-10-11', time: 'TBD', teams: ['Regular Season End'], stage: 'Group Stage', score1: 'Top 6', score2: 'advance', winner: 'To Playoffs' },
      { date: '2026-10-21', time: '3:00 PM PHT', teams: ['Upper Bracket Quarterfinals'], stage: 'Playoffs', score1: 'ONIC vs TNC', score2: 'Aurora vs Omega', winner: 'BO5' },
      { date: '2026-10-22', time: '3:00 PM PHT', teams: ['Upper Bracket Semifinals'], stage: 'Playoffs', score1: 'Falcons vs ONIC', score2: 'Liquid vs Aurora', winner: 'BO5' },
      { date: '2026-10-23', time: '3:00 PM PHT', teams: ['Lower Bracket Semifinal'], stage: 'Playoffs', score1: 'TBD', score2: 'TBD', winner: 'BO5' },
      { date: '2026-10-23', time: '7:00 PM PHT', teams: ['Upper Bracket Final'], stage: 'Playoffs', score1: 'TBD', score2: 'TBD', winner: 'BO5' },
      { date: '2026-10-24', time: '5:00 PM PHT', teams: ['Lower Bracket Final'], stage: 'Playoffs', score1: 'TBD', score2: 'TBD', winner: 'BO5' },
      { date: '2026-10-25', time: '5:00 PM PHT', teams: ['Grand Final'], stage: 'Grand Final', score1: 'TBD', score2: 'TBD', winner: 'Champion + M8 Slots' }
    ],
    prizeDistribution: [
      { placement: '1st', amount: '$75,000' },
      { placement: '2nd', amount: '$30,000' },
      { placement: '3rd', amount: '$15,000' },
      { placement: '4th', amount: '$10,000' },
      { placement: '5th-6th', amount: '$7,500' },
      { placement: '7th-8th', amount: '$5,000' }
    ],
    bracket: {
      rounds: [
        {
          name: 'Regular Season',
          matches: [
            { team1: 'Team Liquid PH', team2: 'Team Falcons PH', score1: '12-2', score2: '12-2', winner: 'Liquid 1st (net games)' },
            { team1: 'ONIC PH', team2: 'Aurora Gaming PH', score1: '9-5', score2: '9-5', winner: 'Playoffs qualified' }
          ]
        },
        {
          name: 'Playoffs',
          matches: [
            { team1: 'Upper Bracket', team2: 'Lower Bracket', score1: 'Hybrid', score2: 'Elimination', winner: 'Grand Final' },
            { team1: 'Grand Final', team2: 'M8 Qualifiers', score1: 'Top 2', score2: 'teams', winner: 'To M8 World Championship' }
          ]
        }
      ]
    },
  },
  {
    id: 'hok-asian-games-2026', slug: 'hok-asian-games-2026', gameId: 'honor_of_kings', gameName: 'Honor of Kings',
    name: 'Aichi-Nagoya 2026 Asian Games — Honor of Kings', organizer: 'Aichi-Nagoya 2026 Asian Games / OCA', startDate: '2026-09-23', endDate: '2026-10-02', dateLabel: '23 Sep – 2 Oct 2026',
    region: 'National teams', location: 'Aichi Sky Expo, Japan', format: 'Medal event in the Asian Games esports programme', status: 'completed',
    sourceUrl: 'https://oca.asia/news/7711-oca-announces-nocs-for-asian-games-esports-competition.html', sourceName: 'Olympic Council of Asia', updatedAt: '2026-12-02',
    summary: 'The scheduled Asian Games esports window, 23 September–2 October at Aichi Sky Expo, has ended. The linked OCA notice includes Honor of Kings but does not publish a separate result or match-by-match schedule.',
  },
  {
    id: 'brawl-stars-world-finals-2026', slug: 'brawl-stars-world-finals-2026', gameId: 'brawl_stars', gameName: 'Brawl Stars',
    name: 'Brawl Stars World Finals 2026', organizer: 'Supercell', startDate: '2026-11-20', endDate: '2026-11-22', dateLabel: '20–22 Nov 2026',
    region: 'Global', location: 'Tokyo Metropolitan Gymnasium, Tokyo, Japan', prizePool: '$1,000,000', teams: 12,
    format: 'Eight-team GSL group stage; eight-team double-elimination playoffs; best-of-seven Grand Final', status: 'upcoming',
    sourceUrl: 'https://supercell.com/en/games/brawlstars/blog/esports/brawl-stars-world-finals-format/', sourceName: 'Brawl Stars Esports', updatedAt: '2026-12-02',
    summary: 'Supercell confirms the dates, venue, 12-team field and $1 million prize pool. The first day is a GSL group stage; playoffs run over the next two days.',
  },
  {
    id: 'brawl-stars-october-event-weekend-2026', slug: 'brawl-stars-october-event-weekend-2026', gameId: 'brawl_stars', gameName: 'Brawl Stars',
    name: 'Brawl Stars Championship broadcast weekend', organizer: 'Supercell', startDate: '2026-10-17', endDate: '2026-10-18', dateLabel: '17–18 Oct 2026',
    region: 'Global', location: 'Online broadcast',
    format: 'Two broadcast days; match title and full schedule are shown on the official event hub', status: 'completed',
    sourceUrl: 'https://event.supercell.com/brawlstars/en/', sourceName: 'Brawl Stars Championship', updatedAt: '2026-12-02',
    summary: 'Supercell’s Championship hub listed broadcast days on 17–18 October at 05:00 UTC. Both dates have passed; the public schedule snapshot checked did not identify the event title or matchups.',
  },
  {
    id: 'coc-world-championship-2026-lcq', slug: 'coc-world-championship-2026-lcq', gameId: 'clash_of_clans', gameName: 'Clash of Clans',
    name: 'Clash of Clans World Championship 2026 Last Chance Qualifier', organizer: 'Supercell',
    dateLabel: 'October 2026; exact dates not yet published', region: 'Global', location: 'Online / details pending', prizePool: '$1,000,000 season prize pool', teams: 8,
    format: 'Top eight unqualified teams on the leaderboard compete; top three earn World Finals Golden Tickets', status: 'completed',
    sourceUrl: 'https://event.supercell.com/clashofclans/en/cups/world-championship/how-to-compete', sourceName: 'Clash of Clans World Championship Series', updatedAt: '2026-12-02',
    summary: 'Supercell’s competition guide confirms an October Last Chance Qualifier for the eight highest-ranked teams that have not already qualified. The top three earn the final Golden Tickets; exact match dates are not stated in the guide.',
  },
  {
    id: 'clash-royale-league-lcq-2026', slug: 'clash-royale-league-lcq-2026', gameId: 'clash_royale', gameName: 'Clash Royale',
    name: 'Clash Royale League 2026 Last Chance Qualifier', organizer: 'Supercell', startDate: '2026-09-05', endDate: '2026-09-06', dateLabel: '5–6 Sep 2026',
    region: 'Global', location: 'Online broadcast', format: 'Last Chance Qualifier; Woo won the two-day event', status: 'completed',
    sourceUrl: 'https://event.supercell.com/clashroyale/en', sourceName: 'Clash Royale League', updatedAt: '2026-12-02',
    summary: 'Supercell’s CRL event site records the Last Chance Qualifier on 5–6 September and lists Woo as the winner. The event is complete; the site says more events are coming but does not yet date the next one.',
  },
  {
    id: 'roblox-showdown-cup-2026', slug: 'roblox-showdown-cup-2026', gameId: 'roblox', gameName: 'Roblox',
    name: 'Showdown Cup — Roblox Fall Games 2026', organizer: 'Roblox platform experience developer',
    dateLabel: 'September 2026; dates not specified in Roblox’s preview', region: 'In-game', location: 'Roblox Esports Arena experience',
    format: 'In-game tournament inside the featured experience; not a Roblox-wide esports league', status: 'completed',
    sourceUrl: 'https://about.roblox.com/en-au/newsroom/2026/09/roblox-fall-games-preview', sourceName: 'Roblox Newsroom', updatedAt: '2026-12-02',
    summary: 'Roblox’s 2 September preview described SuperGaming’s Showdown Cup as an in-experience tournament planned for early September. Roblox did not publish exact match dates, entrants, rules, results or prizes in that article. This was a game-specific event, not a platform-wide Roblox championship; no current live status is claimed.',
  },
  {
    id: 'marvel-rivals-ignite-stage-2-2026', slug: 'marvel-rivals-ignite-stage-2-2026', gameId: 'marvel_rivals', gameName: 'Marvel Rivals',
    name: 'Marvel Rivals Ignite 2026 Stage 2 Playoffs', organizer: 'NetEase / Marvel Rivals Esports', startDate: '2026-10-08', endDate: '2026-10-18', dateLabel: '8–18 Oct 2026',
    region: 'Global: Pacific, Americas, EMEA and China', location: 'Online regional playoffs', prizePool: '$650,000', teams: 12,
    format: 'Regional double-elimination playoffs; BO5 matches, BO7 regional finals', status: 'completed',
    sourceUrl: 'https://www.marvelrivalsesports.com/20260908/42828_1313342.html', sourceName: 'Marvel Rivals Ignite', updatedAt: '2026-12-02',
    summary: 'The official guide scheduled Ignite Stage 2 playoffs for 8–18 October. The playoff window has passed; twelve teams qualify for the late-November Grand Finals. Use the official esports page for the completed regional results and live Grand Finals details.',
  },
  {
    id: 'marvel-rivals-ignite-grand-finals-2026', slug: 'marvel-rivals-ignite-grand-finals-2026', gameId: 'marvel_rivals', gameName: 'Marvel Rivals',
    name: 'Marvel Rivals Ignite 2026 Grand Finals', organizer: 'NetEase / Marvel Rivals Esports',
    sourceUrl: 'https://www.marvelrivals.com/gameupdate/20261111/41548_1319332.html', sourceName: 'Marvel Rivals official Season 11 announcement', updatedAt: '2026-12-15',
    startDate: '2026-11-23', endDate: '2026-11-29', dateLabel: '23-29 Nov 2026', region: 'Global', location: 'Stockholm, Sweden', teams: 12,
    format: '12 regional qualifiers', status: 'completed',
    summary: 'The official Stockholm schedule ran November 23-29. The Americas and EMEA each had four places. China and Pacific each had two.',
  },
  {
    id: 'aov-10fest-winter-finals-2026', slug: 'aov-10fest-winter-finals-2026', gameId: 'arena_of_valor', gameName: 'Arena of Valor',
    name: 'Arena of Valor 10Fest — Winter 2026 Finals', organizer: 'Garena Liên Quân Mobile', startDate: '2026-11-07', endDate: '2026-11-07', dateLabel: '7 Nov 2026',
    region: 'Vietnam', location: 'My Dinh National Stadium, Hanoi',
    format: 'Đấu Trường Danh Vọng (Arena of Glory) Winter 2026 Grand Final; matchup details pending', status: 'upcoming',
    sourceUrl: 'https://lienquan.garena.vn/tag/dau-truong-danh-vong/', sourceName: 'Garena Liên Quân Mobile', updatedAt: '2026-12-02',
    summary: 'Garena’s 10Fest announcement scheduled the Đấu Trường Danh Vọng Winter 2026 Grand Final for 7 November at My Dinh National Stadium in Hanoi. That event date has passed; the final matchup and result are not confirmed in this listing.',
  },
  {
    id: 'aov-aic-2026', slug: 'aov-aic-2026', gameId: 'arena_of_valor', gameName: 'Arena of Valor',
    name: 'Arena of Valor International Championship 2026', organizer: 'Garena', dateLabel: 'Year-end 2026 in Thailand; exact dates pending',
    region: 'International', location: 'Thailand', format: 'Year-end international championship; teams and format pending', status: 'upcoming',
    sourceUrl: 'https://www.garena.sg/news/2M54DC', sourceName: 'Garena', updatedAt: '2026-12-02',
    summary: 'Garena confirms AIC 2026 as a year-end championship in Thailand. The linked official announcement does not yet give exact dates, team count, format, prize pool or match schedule; those fields are left open until the organizer publishes them.',
  },
  {
    id: 'tft-tacticians-superbrawl-2026', slug: 'tft-tacticians-superbrawl-2026', gameId: 'teamfight_tactics', gameName: 'Teamfight Tactics',
    name: 'TFT Tactician’s Superbrawl — Set 18', organizer: 'Riot Games', startDate: '2026-11-06', endDate: '2026-11-08', dateLabel: '6–8 Nov 2026',
    region: 'AMER, EMEA and APAC', location: 'Online regional competition', teams: 96,
    format: '96 teams per region; four-player rosters; single-elimination BO3 bracket', status: 'upcoming',
    sourceUrl: 'https://teamfighttactics.leagueoflegends.com/en-us/news/esports/4v4-arrives-to-compete-tft/', sourceName: 'Riot Games TFT Esports', updatedAt: '2026-12-02',
    summary: 'Riot scheduled the open-to-all regional 4v4 Tactician’s Superbrawl for 6–8 November, with 96 teams per region in a single-elimination best-of-three bracket. The event window has passed; regional winners and final results are not confirmed in this listing.',
  },
  {
    id: 'tft-vegas-open-2026', slug: 'tft-vegas-open-2026', gameId: 'teamfight_tactics', gameName: 'Teamfight Tactics',
    name: 'TFT Vegas Open 2026', organizer: 'Riot Games', startDate: '2026-12-11', endDate: '2026-12-13', dateLabel: '11–13 Dec 2026',
    region: 'Global open bracket', location: 'Las Vegas, Nevada, USA', prizePool: '$311,300', teams: 1024,
    format: 'Three-day open-bracket LAN; 1,024 competitors, eight-player lobbies and checkmate final', status: 'upcoming',
    sourceUrl: 'https://teamfighttactics.leagueoflegends.com/en-us/news/esports/tft-vegas-open-2026-competitor-info/', sourceName: 'Riot Games TFT Esports', updatedAt: '2026-12-02',
    summary: 'Riot confirms a 1,024-player open bracket at Convergence Fest in Las Vegas from 11–13 December. The top 128 share a $311,300 prize pool, with $100,000 for the champion. The published format uses eight-player lobbies and a checkmate final; Set 19 is planned for the event.',
  },
  {
    id: 'pubg-pgs-circuit-4-2026', slug: 'pubg-pgs-circuit-4-2026', gameId: 'pubg_battlegrounds', gameName: 'PUBG: BATTLEGROUNDS',
    name: 'PUBG Global Series Circuit 4 (PGS 10–12)', organizer: 'KRAFTON / PUBG Esports',
    startDate: '2026-10-14', endDate: '2026-11-01', dateLabel: '14 Oct – 1 Nov 2026', region: 'Global', location: 'Online / official event locations',
    format: 'Three connected series; consult PUBG Esports for each match-day schedule', status: 'completed',
    sourceUrl: 'https://pubgesports.com/en/', sourceName: 'PUBG Esports', updatedAt: '2026-12-02',
    summary: 'The listed PGS 10–12 circuit window ended on 1 November. PUBG’s official event pages provide the separate match schedules and results for each series; this aggregate record does not combine their standings.',
  },
  {
    id: 'pubg-pgc-2026', slug: 'pubg-pgc-2026', gameId: 'pubg_battlegrounds', gameName: 'PUBG: BATTLEGROUNDS',
    name: 'PUBG Global Championship 2026', organizer: 'KRAFTON / PUBG Esports',
    startDate: "2026-12-01", endDate: "2026-12-13", dateLabel: "1–13 Dec 2026", region: 'Global', location: "İstanbul, Türkiye",
    prizePool: "$1,500,000+ (crowdfunding adds to pool)", teams: 32, format: "Nine match days; starting stage depends on PGS and regional-league results", status: "upcoming",
    sourceUrl: "https://pubg.com/en/news/10110", sourceName: "PUBG: BATTLEGROUNDS official news", updatedAt: '2026-12-02',
    summary: "PUBG Esports confirms PGC 2026 will run 1–13 December in İstanbul with 32 teams and a $1.5 million-plus prize pool, increased by crowdfunding. The organizer says each team’s starting stage depends on its PGS and regional-league results. This is PUBG: BATTLEGROUNDS’ PGC, separate from PUBG MOBILE’s PMGC.",
    participantsNote: "The organizer confirms a 32-team field; qualified teams are not yet listed in this announcement.",
    participantsSourceUrl: "https://pubg.com/en/news/10110",
    participantsSourceName: "PUBG: BATTLEGROUNDS official news",
  },
  {
    id: 'apex-algs-y6-lcq', slug: 'apex-algs-y6-lcq', gameId: 'apex', gameName: 'Apex Legends',
    name: 'ALGS Year 6 Last Chance Qualifier', organizer: 'Electronic Arts / Respawn',
    startDate: '2026-11-20', endDate: '2026-11-22', dateLabel: '20–22 Nov 2026', region: 'Americas, EMEA, APAC North and APAC South', location: 'Online',
    format: 'Regional LCQs; top two teams per region qualify for the Championship', status: 'upcoming',
    sourceUrl: 'https://algs.ea.com/en/year-5/split-1-pro-league-apac-south/news/year-6-is-here', sourceName: 'Apex Legends Global Series', updatedAt: '2026-12-02',
    summary: 'EA’s Year 6 calendar schedules the online Last Chance Qualifier for 20–22 November. The top two teams from each region earn the final Championship places.',
  },
  {
    id: 'apex-algs-y6-championship', slug: 'apex-algs-y6-championship', gameId: 'apex', gameName: 'Apex Legends',
    name: 'ALGS Year 6 Championship', organizer: 'Electronic Arts / Respawn',
    startDate: '2027-01-28', endDate: '2027-01-31', dateLabel: '28–31 Jan 2027', region: 'Global', location: 'Daiwa House Premist Dome, Sapporo, Japan',
    prizePool: '$2,000,000', teams: 40, format: 'Group Stage, double-elimination bracket and Match Point Finals', status: 'upcoming',
    sourceUrl: 'https://algs.ea.com/en/year-5/split-1-pro-league-apac-south/news/year-6-is-here', sourceName: 'Apex Legends Global Series', updatedAt: '2026-12-02',
    summary: 'The Year 6 season finale brings 40 teams from four regions to Sapporo for a $2 million prize pool. EA says 32 places come through Championship Points and eight through regional LCQs.',
  },
  {
    id: 'ea-fc-pro-27-global-qualifier', slug: 'ea-fc-pro-27-global-qualifier', gameId: 'ea_fc', gameName: 'EA SPORTS FC',
    name: 'FC Pro 27 Open Global Qualifier', organizer: 'Electronic Arts', startDate: '2026-11-06', endDate: '2026-11-07', dateLabel: '6–7 Nov 2026',
    region: 'Global', location: 'London, United Kingdom', prizePool: '$152,000', teams: 64,
    format: '64-player Swiss stage; top 32 enter knockout play; 16 qualify for FC Pro Open', status: 'upcoming',
    sourceUrl: 'https://www.ea.com/games/ea-sports-fc/fc-pro/news/fc-pro-open-global-qualifier', sourceName: 'EA SPORTS FC Pro', updatedAt: '2026-12-02',
    summary: 'EA scheduled the 64-player Global Qualifier for 6–7 November in London. The event window has passed; the advancing-player list and final results are not confirmed in this listing.',
  },
  {
    id: 'madden-mcs-27-most-feared-qualifier', slug: 'madden-mcs-27-most-feared-qualifier', gameId: 'ea_madden', gameName: 'Madden NFL',
    name: 'MCS 27 Open Qualifier: Most Feared', organizer: 'Electronic Arts', startDate: '2026-10-10', endDate: '2026-11-11', dateLabel: '10 Oct – 11 Nov 2026',
    region: 'Eligible online entrants', location: 'Online elimination stage; Open Qualifier Final on 11 Nov', prizePool: '$50,000',
    format: 'Open ladder, elimination bracket and Open Qualifier Final', status: 'live',
    sourceUrl: 'https://www.ea.com/games/madden-nfl/madden-nfl-27/news/mcs-27-announcement', sourceName: 'EA SPORTS Madden Championship Series', updatedAt: '2026-12-02',
    summary: 'EA’s schedule placed the Most Feared ladder in October and the Open Qualifier Final on 11 November. These dates have passed; the qualifier winner and Madden Bowl place are not confirmed in this listing.',
  },
  {
    id: 'dota2-blast-slam-viii-2026', slug: 'dota2-blast-slam-viii-2026', gameId: 'dota2', gameName: 'Dota 2',
    name: 'BLAST Slam VIII', organizer: 'BLAST', startDate: '2026-09-29', endDate: '2026-10-11', dateLabel: '29 Sep – 11 Oct 2026',
    region: 'Global', location: 'BLAST Arena Studios, Malta', prizePool: '$750,000', teams: 16,
    format: 'Four-group stage followed by seeding matches and playoffs', status: 'completed',
    sourceUrl: 'https://blast.tv/dota/tournaments/blast-slam-viii/series?view=results', sourceName: 'BLAST Dota 2 results', updatedAt: '2026-12-02',
    summary: 'BLAST’s results page confirms Team Yandex defeated Team Spirit 3–1 in the 11 October Grand Final. The 16-team event had a $750,000 prize pool.',
  }
];

// BEGIN GENERATED TOURNAMENT NEWS
// Migrated from the generated news file; the sync workflow maintains this section.
export const GENERATED_TOURNAMENT_NEWS: TournamentNews[] = [
  {
    "id": "generated-cs2-blast-premier-rivals-hong-kong-2026",
    "slug": "cs2-blast-premier-rivals-hong-kong-2026",
    "gameId": "cs2",
    "gameName": "Counter-Strike 2",
    "title": "BLAST Premier Rivals Hong Kong 2026 Slated for November 2026",
    "excerpt": "BLAST Premier Rivals Hong Kong 2026 is listed as an upcoming Counter-Strike 2 tournament scheduled to take place in Hong Kong in November 2026.",
    "content": [
      "BLAST Premier Rivals Hong Kong 2026 has been included on the Counter-Strike 2 competitive schedule as an upcoming tournament set to take place in Hong Kong.",
      "According to the official BLAST.tv tournament listings, the event is scheduled for November 2026 as part of the broader Counter-Strike esports calendar."
    ],
    "tournamentName": "BLAST Premier Rivals Hong Kong 2026",
    "status": "upcoming",
    "publishedAt": "2026-09-26",
    "updatedAt": "2026-09-26",
    "sourceUrl": "https://blast.tv/cs/tournaments",
    "sourceName": "BLAST.tv Counter-Strike",
    "sourceVerified": false,
    "tags": [
      "Counter-Strike 2",
      "BLAST Premier",
      "Hong Kong"
    ]
  },
  {
    "id": "generated-apex-algs-split-2-playoffs",
    "slug": "apex-algs-split-2-playoffs",
    "gameId": "apex",
    "gameName": "Apex Legends",
    "title": "ALGS Split 2 Playoff Tickets Go on Sale for Las Vegas Event",
    "excerpt": "Tickets are now available for the ALGS Split 2 Playoffs in Las Vegas as Year 6 of the Apex Legends Global Series continues across three global LAN events.",
    "content": [
      "Tickets are now officially available for the ALGS Split 2 Playoffs, bringing live in-person competition to Las Vegas. The event invites fans to watch the world's top squads battle in high-stakes matches on stage.",
      "The announcement coincides with Year 6 of the Apex Legends Global Series, recognized as the biggest season yet with three global LAN competitions and an overall prize pool of $7M across the circuit.",
      "In addition to playoff ticket availability, ALGS Year 6 continues to move forward following the kickoff of the Split 2 Pro League."
    ],
    "tournamentName": "ALGS Split 2 Playoffs",
    "status": "upcoming",
    "publishedAt": "2026-09-26",
    "updatedAt": "2026-09-26",
    "sourceUrl": "https://algs.ea.com/",
    "sourceName": "Apex Legends Global Series",
    "sourceVerified": false,
    "tags": [
      "Apex Legends",
      "ALGS",
      "Split 2 Playoffs",
      "ALGS Year 6"
    ]
  }
];
// END GENERATED TOURNAMENT NEWS

// Only source-checked editorial articles are public; generated AI output remains a private draft.
// Article status follows the linked event dates so old news does not stay falsely "upcoming".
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










