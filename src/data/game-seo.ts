import { GameProfile } from '../types';
import { POPULAR_GAMES } from './games.js';

export const SITE_NAME = 'Tradivex';
export const SITE_SUFFIX = 'GamingNameHub';
export const SITE_DISPLAY_NAME = 'Tradivex GamingNameHub';
export const SITE_URL = 'https://www.tradivex.com';

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface GameSeoContent {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  features: string[];
  faqs: SeoFaq[];
  guide?: GameNamingGuide;
}

export interface GameNamingGuide {
  heading: string;
  intro: string;
  directions: string[];
  tip: string;
  faqs: SeoFaq[];
}

// Curated per-game guidance keeps landing pages useful beyond swapping the game name.
const GAME_NAMING_GUIDES: Record<string, GameNamingGuide> = {
  bgmi: { heading: 'Build a BGMI squad name with a plain backup', intro: 'A strong BGMI identity should stay readable in a fast match and still feel like yours in the lobby. Start from a short personal cue, then add one visual detail if it survives the rename screen.', directions: [
      'Start with RidgeRai. Add 亗 before it to get 亗RidgeRai. If the crown turns into a box in the rename preview, undo it and keep RidgeRai.',
      'For a duo, compare ZoneYash and ZoneNeel. Call out Yash and Neel during a practice round so the shared prefix never slows a revive.',
      'Try SquadNeel with a short clan tag. SQ〆Neel keeps the separator visible. SQNeel is the fallback if the game rejects it.',
    ], tip: 'Read the name aloud as if a teammate is calling it during a fight; trim decorations that make it hard to scan.', faqs: [{ question: 'What makes a BGMI name easy for teammates to recognize?', answer: 'A short, pronounceable core is easier to spot in squad communication. Keep the personal word first and treat symbols as optional decoration.' }, { question: 'Should my BGMI clan tag be part of the name?', answer: 'Try both versions in the preview: a clan-first version for team identity and a standalone version that remains recognizable when you play solo.' }] },
  pubg: { heading: 'Shape a PUBG Mobile squad identity', intro: 'PUBG Mobile names often need to work across solo play and a coordinated squad. Choose a shared naming motif, then give every teammate a different readable call sign.', directions: ['Shared squad word + individual callsign', 'Drop-location or terrain imagery', 'A minimal competitive alias without filler symbols'], tip: 'If you are naming a full squad, agree on one shared element and let each player keep a different second word.', faqs: [{ question: 'How can a PUBG Mobile squad use matching names?', answer: 'Pick one short shared word or prefix, then pair it with a different personal call sign for each teammate so names stay distinguishable.' }, { question: 'Are ornate PUBG Mobile symbols necessary?', answer: 'No. A memorable word can carry the identity on its own; add symbols only after checking that the result remains legible in your current client.' }] },
  pubg_battlegrounds: { heading: 'Create a PUBG: BATTLEGROUNDS player alias', intro: 'For the PC and console battle royale, aim for an alias that reads cleanly in match recaps and alongside a team name. Keep it distinct from your PUBG Mobile identity if you use both.', directions: ['One sharp word with a strong consonant sound', 'A restrained team prefix plus personal alias', 'A terrain, storm or last-circle reference'], tip: 'Check how the name appears in the account or platform profile you actually use; this generator cannot change that profile for you.', faqs: [{ question: 'Can I reuse my PUBG Mobile name here?', answer: 'You can use the same idea as inspiration, but this page does not sync identities between PUBG Mobile and PUBG: BATTLEGROUNDS.' }, { question: 'What style suits a competitive PUBG alias?', answer: 'A short, clearly spelled handle is easy for teammates and viewers to read. Avoid relying on look-alike characters to make it distinctive.' }] },
  dota2: { heading: 'Choose a Dota 2 name for your play style', intro: 'A Dota 2 handle can nod to a role, a favorite lane or the kind of player you want to be. Use a subtle reference that feels personal rather than copying a hero or pro-player name outright.', directions: ['Lane or role cue + your own word', 'A compact fantasy or artifact-inspired phrase', 'A team-ready handle that is easy to announce'], tip: 'Say the handle in a draft-room introduction; if it is awkward to pronounce, simplify it.', faqs: [{ question: 'Can I make a Dota 2 name around my role?', answer: 'Yes. Use a role or lane as a starting prompt, then add a personal word so the result feels like your identity rather than a generic label.' }, { question: 'Should I use a hero name as my Dota 2 handle?', answer: 'A hero-inspired idea can work as a theme. Make it your own with a distinct word or twist instead of presenting yourself as the character.' }] },
  freefire: { heading: 'Fit a Free Fire name around one emblem', intro: 'Free Fire names can be expressive without becoming difficult to read on a small screen. Begin with a short nickname, then choose one style direction—bold, playful, squad-based or clean.', directions: [
      'Put the accent at the end of GlooRush with GlooRushツ. If the last character disappears in preview, try 亗GlooRush instead.',
      'For matching tags, pair BooyahJay with BooyahRue. Check that each ending is readable in the squad list.',
      'Compare EmberAce and Ember亗Ace in the rename field. Keep the plain copy handy if the middle mark changes width.',
    ], tip: 'Preview the whole name at phone size; crowded brackets and repeated symbols can swallow the word you want people to remember.', faqs: [{ question: 'How do I make a Free Fire guild name set?', answer: 'Choose a compact shared prefix, then give each player a different nickname after it. Keep the shared part short enough that individual names remain visible.' }, { question: 'What should I check before using a stylish Free Fire name?', answer: 'Check readability and test the copied result in the current client. This tool offers ideas but cannot guarantee a symbol will be accepted.' }] },
  valorant: { heading: 'Find a Valorant handle with a team-ready callout', intro: 'A Valorant identity is easier to remember when teammates can say it quickly. Build around your preferred role, agent archetype or a personal word, then keep the spelling unmistakable.', directions: ['A concise one-word call sign', 'A subtle agent or map mood, expressed in your own words', 'A duo theme with two distinct, pronounceable handles'], tip: 'Ask a friend to read the name once without explanation; if they hesitate, remove confusing characters.', faqs: [{ question: 'Can this tool create a Valorant Riot ID?', answer: 'It creates name ideas only. Choose a handle here, then apply it through your Riot account and review the current Riot ID rules there.' }, { question: 'How do I make matching Valorant duo names?', answer: 'Use one shared theme or word pattern but keep each handle distinct and easy to call during a round.' }] },
  cod: { heading: 'Create a Call of Duty name for your mode', intro: 'Call of Duty covers different games and player communities, so decide whether the handle is for Warzone, COD Mobile or a broader profile before styling it. A compact tactical alias is easier to carry between modes.', directions: ['A short radio-style callsign', 'A squad phrase with one personal identifier', 'A clean cross-mode handle without title-specific jargon'], tip: 'Keep a plain-text version handy in case a title or platform treats decorated characters differently.', faqs: [{ question: 'Should I use one name for Warzone and COD Mobile?', answer: 'That depends on the account and platform you use. The generator makes ideas for both, but does not synchronize or verify names across Call of Duty titles.' }, { question: 'What makes a Call of Duty callsign memorable?', answer: 'A compact word with a clear sound works well in squad communication. Add a number or symbol only if it helps distinguish you.' }] },
  cs2: { heading: 'Pick a CS2 alias that reads cleanly in a match', intro: 'Counter-Strike names work best when the core alias is easy to recognize in the kill feed, lobby and team comms. Keep the visual style restrained and make the word itself do the work.', directions: ['A one-word competitive alias', 'A team tag followed by a unique callsign', 'A dry, understated or map-inspired name'], tip: 'Check the alias in plain text first; unusual Unicode can look different across fonts and overlays.', faqs: [{ question: 'Should my CS2 name match my Steam profile name?', answer: 'This tool gives inspiration for a CS2 alias or Steam profile name, but it does not connect to Steam or set either value.' }, { question: 'How do I make a CS2 team tag?', answer: 'Use a short common prefix for the roster and preserve a distinct player word after it so teammates and viewers can tell players apart.' }] },
  fortnite: { heading: 'Pick a Fortnite name your duo can call out', intro: 'Fortnite identities often move between solo matches, squads and creative communities. Choose whether you want a personal handle or a coordinated duo theme before adding decoration.', directions: [
      'Try saying “StormEdit, rotate” aloud. If the name sounds like a storm warning, flip it to EditFinch and use Finch in voice chat.',
      'Pair TiltedTea with TiltedToast for a duo. Try calling Tea and Toast without the shared word to see if both players respond correctly.',
      'If SkyBuild is taken, compare SkyVault and SkyRamp. Try the same spelling on your console profile if friends usually find you there.',
    ], tip: 'For a duo, make both names understandable on their own as well as recognizable together.', faqs: [{ question: 'How do I create matching Fortnite duo names?', answer: 'Choose a paired concept—such as two contrasting words—and give each player a distinct half so both names work independently.' }, { question: 'Can I use this as a Fortnite creator handle?', answer: 'Use the results as handle inspiration, then check the account and platform where you plan to display it. This generator does not reserve names.' }] },
  apex: { heading: 'Build an Apex Legends squad callsign', intro: 'Apex-inspired names can signal a squad personality, a favorite kind of movement or a calm clutch-player identity. Keep the actual handle short enough to call out during a fight.', directions: ['A movement or momentum word + personal cue', 'Three squad names with one shared motif', 'A clean, tournament-ready callsign'], tip: 'Try the name in a spoken team callout; unusual punctuation should never obscure the key word.', faqs: [{ question: 'How do I make matching Apex squad names?', answer: 'Choose a common motif for the squad, then pair it with three different callsigns so each player remains identifiable.' }, { question: 'Will this change my Apex display name?', answer: 'No. The tool suggests names only; check the account or platform you use to see where your Apex identity is managed.' }] },
  minecraft: { heading: 'Choose a Minecraft name for a shared world', intro: 'Minecraft names can feel at home in a survival world, a creative build server or a streaming community. Pick a theme that matches how you play and keep it readable in chat.', directions: [
      'Use BirchByte for a redstone builder. For a shared workshop, pair it with SpruceSpark so both owners can sign a build with different initials.',
      'Try CopperOwl on a sign beside CopperFox. If a list cuts off the animal, move it to the front with OwlCopper and FoxCopper.',
      'Say MossMiner aloud before sharing it with a server admin. If friends keep typing MossMinor, try MossPick instead.',
    ], tip: 'Decide whether you want a long-lived identity across worlds or a playful name for one server community.', faqs: [{ question: 'What kind of Minecraft name suits a builder?', answer: 'A name tied to materials, landscapes or a personal creative style can make a fitting starting point; add a distinct word so it feels like yours.' }, { question: 'Is a Minecraft username different from a server nickname?', answer: 'Servers may show profile names differently through their own settings. Check the specific server before relying on a generated name or format.' }] },
  roblox: { heading: 'Turn a Roblox username into a recognizable display name', intro: 'A Roblox name may represent you across many experiences, so choose a theme you will still like outside a single game. Make it easy to recognize in a crowded player list.', directions: [
      'PixelObby works for an obstacle course builder. Ask a friend to search for PixelObby while you use Pixel as your display name. Can they tell which account is yours?',
      'If BrickBun is taken, keep Bun and swap the building material. SlateBun and GlassBun give you two spellings to try.',
      'For a group project, pair BuildKoala with BuildFinch. Give each builder a different animal so the names still work in a short chat message.',
    ], tip: 'Avoid tying the name to a temporary trend if you want it to represent you across different experiences.', faqs: [{ question: 'Can I use one Roblox name across different experiences?', answer: 'This generator creates name ideas for your Roblox identity; how names appear can depend on your account and the experience. Check the current Roblox settings.' }, { question: 'How do I make a Roblox creator name?', answer: 'Choose words that are easy to pronounce, spell and remember. Search the name in the places you plan to publish so it is not confused with another creator.' }] },
  league: { heading: 'Choose a League of Legends identity for the Rift', intro: 'A League handle can hint at your lane, champion pool or competitive mood without locking you into one pick. A flexible name stays relevant when your role or favorite champion changes.', directions: ['A lane-inspired phrase that is not champion-specific', 'A champion archetype turned into an original word', 'A short team-ready name for ranked sessions'], tip: 'If you want a long-term identity, avoid building the whole name around a single current favorite.', faqs: [{ question: 'Should my League name be based on a champion?', answer: 'A champion can inspire a theme, but a broader role, mood or original word gives you room to change your champion pool.' }, { question: 'Does this check League or Riot ID availability?', answer: 'No. It produces ideas only. Check current Riot account rules and availability before attempting to use a name.' }] },
  rocket_league: { heading: 'Create a Rocket League name with team energy', intro: 'Rocket League handles can borrow the speed and precision of the game while staying clean enough for team comms. A concise name feels natural on its own or beside a club identity.', directions: ['A speed or flight image in one compact word', 'A paired duo name with a shared motion theme', 'A club-ready player alias with no extra clutter'], tip: 'Keep the core readable at a glance; a long string of symbols competes with the name in match lists.', faqs: [{ question: 'How can a Rocket League duo use matching names?', answer: 'Use a shared motion, sky or vehicle theme, then choose different words for each player so teammates can call the right person.' }, { question: 'Can this generate a Rocket League club name?', answer: 'It can help brainstorm club and player-name ideas. Check the current game client for the rules and available space before applying one.' }] },
  overwatch: { heading: 'Build an Overwatch 2 name for your team role', intro: 'Overwatch names can reflect the way you support a team—steady, aggressive, protective or adaptable. Use that personality as inspiration rather than copying a hero identity.', directions: ['A role attitude paired with a personal word', 'A coordinated group theme across different roles', 'A bright, simple alias that is easy to call'], tip: 'For a team set, share a style but keep each player name distinct enough to avoid confusion in voice chat.', faqs: [{ question: 'Can I make Overwatch names for a full team?', answer: 'Yes—use a shared motif and give every player a separate callsign. The generator does not create or manage team accounts.' }, { question: 'Should an Overwatch name copy my main hero?', answer: 'A hero can be a starting point, but translating the hero’s mood into your own word makes a more personal, flexible handle.' }] },
  rainbow_six: { heading: 'Choose a Rainbow Six Siege squad callsign', intro: 'Siege squad names benefit from a clear, calm identity that teammates can communicate quickly. A compact callsign can suggest precision or teamwork without borrowing real-world unit names.', directions: ['A concise tactical-sounding word', 'A shared squad prefix plus separate callsigns', 'A map, signal or teamwork reference in your own phrasing'], tip: 'Avoid clutter that makes similar-looking player names difficult to distinguish in a tense round.', faqs: [{ question: 'How do I make matching Siege squad names?', answer: 'Set one short team marker and combine it with different readable player aliases; keep the personal part visually prominent.' }, { question: 'Can I use a real tactical unit name?', answer: 'For a distinctive identity, create an original callsign inspired by teamwork or precision rather than implying an affiliation you do not have.' }] },
  destiny2: { heading: 'Create a Destiny 2 Guardian identity', intro: 'Destiny-inspired names can draw on space, exploration and mythic scale. Pick one image—an orbit, relic, star or frontier—and make the rest of the handle personal.', directions: ['A celestial image plus a grounded personal word', 'A fireteam theme with individual Guardian names', 'A compact sci-fi alias that works outside one activity'], tip: 'Choose a name that fits both your solo character identity and the fireteam you join.', faqs: [{ question: 'How do I make matching Destiny 2 fireteam names?', answer: 'Pick a shared space or exploration theme, then give each Guardian a different word or callsign within it.' }, { question: 'Can I use a Destiny character name directly?', answer: 'Use characters and settings as inspiration, then create your own variation so the handle represents your player identity.' }] },
  ea_fc: { heading: 'Pick an EA Sports FC player or club identity', intro: 'EA Sports FC names can work for a player profile, a club concept or a fantasy squad. Decide which one you are naming first; a profile alias and a club identity serve different purposes.', directions: ['A short player-style nickname', 'A city, color or football-culture club theme', 'A friendly rivalry or duo concept for co-op'], tip: 'Keep club names and player handles distinct when you want both identities to be memorable.', faqs: [{ question: 'Can this make an EA FC club name?', answer: 'It can brainstorm club and player identity ideas, but it does not create a club or check the current in-game name availability.' }, { question: 'How do I make an EA FC co-op duo theme?', answer: 'Choose one shared football or city idea, then give each player a different short nickname built around it.' }] },
  mobile_legends: { heading: 'Build a Mobile Legends squad identity', intro: 'Mobile Legends names can reflect a lane, a team role or a coordinated squad style. Let the shared team motif bring players together while leaving every individual nickname easy to tell apart.', directions: ['A lane or team-role cue + personal word', 'A coordinated five-player naming motif', 'A clean hero-archetype reference in original wording'], tip: 'Keep the personal part visible after any clan prefix so teammates can identify each player quickly.', faqs: [{ question: 'How do I create matching MLBB squad names?', answer: 'Pick one compact shared word or style and pair it with a distinct callsign for each squad member.' }, { question: 'Should an MLBB name use a hero reference?', answer: 'A hero archetype can inspire a name, but an original phrase will remain yours even when you switch heroes.' }] },
  honor_of_kings: { heading: 'Create an Honor of Kings lane-ready name', intro: 'Honor of Kings identities can be built around a lane, a team role or a mythic mood. Choose a theme your group can share, then keep each player’s own call sign recognizable.', directions: ['A lane-inspired player alias', 'A shared team theme with distinct member names', 'A mythic or elemental mood expressed in a short phrase'], tip: 'If you play with an international group, favor words your teammates can pronounce and type.', faqs: [{ question: 'How do I make matching Honor of Kings team names?', answer: 'Use a common motif and separate each player with a short, pronounceable personal word.' }, { question: 'Can I use a hero-inspired Honor of Kings name?', answer: 'Use a hero’s broad mood or theme as a prompt, then build an original name instead of relying on the hero’s exact name.' }] },
  brawl_stars: { heading: 'Make a Brawl Stars name with playful energy', intro: 'Brawl Stars names can lean into humor, bold colors or a favorite play personality. Keep the punchline or personal word up front so the name remains easy to remember.', directions: ['A playful two-word nickname', 'A club identity with a matching personal tag', 'A brawler-inspired mood written in your own words'], tip: 'Read the name quickly; if the joke needs a long explanation, try a simpler version.', faqs: [{ question: 'How can my Brawl Stars club use matching names?', answer: 'Choose one short club marker, then let each member add a different nickname or playful word.' }, { question: 'Should my Brawl Stars name copy a brawler?', answer: 'A brawler’s personality can inspire a theme, but a personal twist makes the result more original.' }] },
  clash_of_clans: { heading: 'Name a Clash of Clans player or clan', intro: 'A player name and a clan name need different kinds of personality: one should identify you, while the other should express a group. Decide which you are creating before choosing a style.', directions: ['A builder or village-themed player alias', 'A clan name that signals its shared attitude', 'A war-roster prefix plus individual names'], tip: 'For a clan roster, test the shared prefix with the longest member name so the set stays balanced.', faqs: [{ question: 'How do I choose a Clash of Clans clan name?', answer: 'Start with what your group wants to be known for—friendly, strategic or competitive—and turn that into a short, distinctive phrase.' }, { question: 'Should clan members add the same tag to their names?', answer: 'A shared tag can make membership easy to recognize. Keep it short so each player’s own name remains clear.' }] },
  clash_royale: { heading: 'Choose a Clash Royale name for your deck style', intro: 'Clash Royale names can nod to your favorite strategy, a playful rivalry or your clan. Keep it short enough to feel punchy and avoid making the name depend on one deck you may stop using.', directions: ['A quick, playful arena nickname', 'A strategy mood expressed without naming one exact deck', 'A clan-linked alias with a personal twist'], tip: 'Pick a name that still fits when you change decks; your identity should outlast one strategy.', faqs: [{ question: 'Can I make a Clash Royale name around my deck?', answer: 'Use a broad strategy or arena mood as inspiration so the name still fits if you change your deck.' }, { question: 'How do I make a matching clan identity?', answer: 'Choose one compact clan motif and let each player add a different personal word or call sign.' }] },
  genshin: { heading: 'Create a Genshin Impact traveler identity', intro: 'Genshin-inspired names can evoke an element, a journey or a region’s atmosphere. Choose a mood that feels personal and avoid tying the whole identity to a temporary event.', directions: ['An elemental mood paired with an original word', 'A travel or constellation-inspired phrase', 'A gentle, elegant or adventurous personal nickname'], tip: 'Use a theme as inspiration rather than presenting the name as an official character identity.', faqs: [{ question: 'Can I make an elemental Genshin Impact name?', answer: 'Yes. Use an element’s mood or imagery as a prompt, then combine it with a personal word for an original handle.' }, { question: 'Should I use a character’s exact name?', answer: 'A character can inspire a style, but an original variation helps distinguish your player identity.' }] },
  stumble_guys: { heading: 'Make a Stumble Guys name people remember', intro: 'Stumble Guys handles can be light and funny. A simple visual gag or short nickname is more likely to land than a complicated string that is hard to read between rounds.', directions: ['A silly two-word phrase', 'A fall, bounce or obstacle-course joke', 'A friend-group theme with different individual tags'], tip: 'Keep the joke readable in one glance, then add decoration only if the punchline still comes through.', faqs: [{ question: 'How do I make matching Stumble Guys friend names?', answer: 'Pick one silly theme and give each friend a different word or character within it.' }, { question: 'What makes a funny Stumble Guys name work?', answer: 'A short phrase with a clear image or harmless wordplay is easier to remember than a long chain of symbols.' }] },
  among_us: { heading: 'Create an Among Us lobby name with a bit of mischief', intro: 'Among Us names are part of the social fun in a lobby. Aim for a quick joke, a recognizable color-adjacent idea or a mystery theme without making the text hard to read.', directions: ['A short mystery or space pun', 'A friend-lobby theme with distinct names', 'A playful misdirection that stays friendly'], tip: 'Use a name that remains understandable when players are reading quickly during a meeting.', faqs: [{ question: 'How do I make a group of Among Us names?', answer: 'Agree on a simple theme—space, snacks or mystery words—and assign each player a different entry.' }, { question: 'Should my Among Us name be hard to read?', answer: 'A readable joke is more fun in a fast lobby than confusing look-alike characters or invisible text.' }] },
  xbox: { heading: 'Test an Xbox gamertag in a party invite', intro: 'An Xbox identity can represent you across many games and social spaces. Build around a word you will still want to use later, then keep the spelling easy to share with friends.', directions: [
      'Compare NeonOtter and NeonOtter7 in the gamertag preview. Read the full result, including any suffix, to the friend sending the invite.',
      'Say PadPilot once and ask a friend to type it with a controller. If they hear BadPilot, swap Pad for Jet.',
      'For a family squad, try LobbyLynx and LobbyBear. Use different animals so the two tags are easy to tell apart on a small TV.',
    ], tip: 'Think about saying the gamertag aloud or typing it to a friend; simple spelling helps people find you.', faqs: [{ question: 'What makes a good Xbox gamertag?', answer: 'Choose something personal, memorable and easy to communicate. This tool suggests ideas but cannot check live tag availability.' }, { question: 'Can I use a game-specific name as my Xbox tag?', answer: 'You can use one as inspiration, though a broader identity may suit you better across different games.' }] },
  psn: { heading: 'Choose a PSN online ID friends can type', intro: 'A PlayStation handle can follow you between games, so choose a name that feels right beyond a single title. A clear personal word is easier for friends to search and remember.', directions: [
      'Try TrophyOwl without punctuation first. If it is taken, swap the animal to TrophyYak before adding digits you will have to dictate.',
      'Compare DualDusk with DuskArc on a phone. Pick the version you can read without zooming in on the profile.',
      'Pair QuestNova with QuestOrbit for co-op. Ask a friend to find Nova using the full online ID before sharing the short nickname.',
    ], tip: 'Check the current PlayStation account rules before applying a name; this page does not reserve or change an Online ID.', faqs: [{ question: 'Does this generator check PlayStation Online ID availability?', answer: 'No. It creates suggestions only. Check current PlayStation account settings for availability and naming rules.' }, { question: 'Should my PSN name match my favorite game?', answer: 'A game reference can be fun, but a broader alias remains useful when you move between titles.' }] },
  steam: { heading: 'Make a Steam profile name easy to recognize', intro: 'A Steam profile name can be a playful display identity or a stable community handle. Decide whether you want a joke, a curated persona or a clean name friends recognize quickly.', directions: [
      'For ValveVine, try Vine as a voice nickname. Ask a friend to spot it among other names starting with Valve.',
      'Pair DeckDrift with DeckDash for a racing lobby. If both names sound alike over voice chat, switch one to HarborRun.',
      'Try SaleSage with and without a seasonal prefix. Keep Sage in the same position so friends recognize you after the sale ends.',
    ], tip: 'Keep a consistent core word if you want friends to recognize you when you experiment with profile styling.', faqs: [{ question: 'Can I use this for a Steam profile name?', answer: 'Yes, as inspiration for a profile display name. This tool does not edit your Steam profile or check availability.' }, { question: 'How do I make a Steam name easy for friends to find?', answer: 'Use a recognizable word or alias and avoid frequently changing the whole name if your friends rely on it to identify you.' }] },
  gta_online: { heading: 'Build a GTA Online crew or player identity', intro: 'GTA Online names can suggest a crew’s city style, a character persona or a tongue-in-cheek criminal caper. Keep a crew name distinct from each member’s own handle.', directions: ['A city or street-culture inspired crew phrase', 'A character alias with a clear persona', 'A crew prefix paired with separate member call signs'], tip: 'Choose an original fictional identity; do not imply a real-world group affiliation you do not have.', faqs: [{ question: 'How do I make a GTA Online crew name?', answer: 'Choose a shared fictional persona or city mood and turn it into a short phrase your members can recognize.' }, { question: 'Should my crew and player names match?', answer: 'A short shared cue can connect them, while a distinct personal alias helps other players identify each member.' }] },
  marvel_rivals: { heading: 'Create a Marvel Rivals team-ready handle', intro: 'Marvel Rivals names can hint at a heroic archetype, a bold team attitude or a favorite kind of play. Make the handle your own instead of borrowing a hero’s exact identity.', directions: ['A faction-like team motif with original wording', 'A hero archetype translated into a personal alias', 'A short competitive callsign that pairs well with a squad'], tip: 'If your group changes heroes often, name the team’s attitude rather than one character pick.', faqs: [{ question: 'Can I create a Marvel Rivals squad naming theme?', answer: 'Yes. Pick a shared attitude or visual motif and give each player a distinct callsign.' }, { question: 'Should I use a Marvel hero’s exact name?', answer: 'A hero can inspire your style, but an original handle is clearer as your own player identity.' }] },
  arena_of_valor: { heading: 'Choose an Arena of Valor name for your lane', intro: 'Arena of Valor players can build a name around a lane, a team role or a regional community. Keep it pronounceable for teammates and adapt the style to the client you play.', directions: ['A lane cue paired with a personal word', 'A coordinated team theme with separate player names', 'A short regional or hero-archetype reference in original wording'], tip: 'If you play a regional version, test the final text in that specific client rather than assuming every character behaves the same.', faqs: [{ question: 'How can an Arena of Valor team use matching names?', answer: 'Use one shared motif and add different personal call signs so the team looks coordinated without confusing members.' }, { question: 'Does this cover regional versions of Arena of Valor?', answer: 'The ideas can inspire names for related regional communities, but check naming support in the exact client you use.' }] },
  teamfight_tactics: { heading: 'Create a TFT name for your tactician persona', intro: 'TFT names can reflect a playful tactician persona, a favorite strategic mood or your wider competitive identity. Pick a theme that still works when the set and meta change.', directions: ['A tactician-style nickname with personality', 'A strategy mood expressed as an original phrase', 'A competitive alias you can use across Riot games'], tip: 'Choose a set-independent name if you want friends to recognize you across future TFT updates.', faqs: [{ question: 'Should my TFT name be tied to the current set?', answer: 'A set reference can be timely, but a broader strategy or tactician theme will stay relevant longer.' }, { question: 'Can I use the same name across TFT and other Riot games?', answer: 'This tool can suggest a shared identity, but it does not verify or change your Riot account name.' }] },
};

// Each landing page has a distinct search intent. Keeping this copy game-specific
// prevents all generator routes from becoming near-identical doorway pages.
const GAME_INTENTS: Record<string, string> = {
  bgmi: 'stylish BGMI names, BGMI symbols, clan tags and clean player names',
  pubg: 'PUBG Mobile nicknames, squad tags and copy-ready stylish names',
  pubg_battlegrounds: 'PUBG: BATTLEGROUNDS PC and console nicknames, squad names and clean player IDs',
  dota2: 'Dota 2 player names, Steam nicknames, hero-inspired handles and team tags',
  freefire: 'Free Fire nicknames, FF name styles and short clan tags',
  valorant: 'Valorant Riot ID ideas, agent-inspired tags and clean handles',
  cod: 'CODM and Warzone gamertags, tactical tags and readable handles',
  cs2: 'CS2 Steam names, team tags and clean competitive aliases',
  fortnite: 'Fortnite display names, duo tags and creator handles',
  apex: 'Apex Legends gamertags, squad tags and legend-inspired handles',
  minecraft: 'Minecraft usernames, server-friendly names and clean aliases',
  roblox: 'Roblox usernames and display names for players and creators',
  league: 'League of Legends Riot IDs, champion-inspired names and ranked handles',
  rocket_league: 'Rocket League gamertags, club tags and team names',
  overwatch: 'Overwatch 2 BattleTag ideas, hero-inspired handles and team names',
  rainbow_six: 'Rainbow Six Siege tactical tags, operator-inspired names and squad handles',
  destiny2: 'Destiny 2 Guardian names, clan tags and science-fiction handles',
  ea_fc: 'EA Sports FC player tags, club names and Ultimate Team identities',
  mobile_legends: 'MLBB nicknames, hero-inspired tags and squad names',
  honor_of_kings: 'Honor of Kings hero names, lane tags and team identities',
  brawl_stars: 'Brawl Stars player names, brawler-inspired tags and club names',
  clash_of_clans: 'Clash of Clans player names, clan names and war-team tags',
  clash_royale: 'Clash Royale player names, deck-inspired tags and clan identities',
  genshin: 'Genshin Impact nicknames, elemental names and traveler-inspired handles',
  stumble_guys: 'Stumble Guys funny nicknames, short tags and tournament handles',
  among_us: 'Among Us funny names, crew tags and impostor-inspired handles',
  xbox: 'Xbox gamertag ideas for multiplayer profiles and social gaming',
  psn: 'PSN Online ID ideas for PlayStation multiplayer profiles',
  steam: 'Steam profile names, aliases and clean gaming identities',
  gta_online: 'GTA Online crew names, Rockstar handles and player identities',
  marvel_rivals: 'Marvel Rivals names, hero-inspired nicknames, faction tags and competitive player handles',
  arena_of_valor: 'Arena of Valor nicknames, AoV hero names, ranked player tags and esports team identities',
  teamfight_tactics: 'Teamfight Tactics names, TFT tactician handles and competitive Riot ID ideas',
};

export const HOME_SEO: GameSeoContent = {
  slug: '',
  title: 'Gaming Username & Gamertag Generator | Tradivex',
  description: 'Find a Roblox username, Fortnite name, Minecraft username, Xbox gamertag or PSN online ID. Try examples, edit your name and copy your favorites for free.',
  h1: 'Gaming Username & Gamertag Generator',
  intro: 'Start with a word your friends know you by. Try it as a Roblox username, a Fortnite name or an Xbox gamertag. Save a few options in this browser, then check availability on your platform.',
  features: ['Game-specific name ideas', 'Clean and stylish output modes', 'Unicode character counting', 'One-click copy and save'],
  faqs: [
    { question: 'What games can I generate names for?', answer: 'Choose from Roblox, Fortnite, Minecraft, Xbox, PlayStation, Call of Duty, Valorant, Steam, CS2, BGMI, PUBG Mobile, Free Fire and more.' },
    { question: 'Are all decorative symbols guaranteed to work?', answer: 'No. Symbol support changes by game, platform and client update. Names are labeled conservatively and should be tested in the current rename or profile screen.' },
    { question: 'How do I choose a game-ready name?', answer: 'Select the exact game first, start with a clean readable result, check the character guidance, and test the final name in the current rename or profile screen.' },
  ],
};

const LABELS: Record<string, { noun: string; identity: string; audience: string; pageTitle?: string }> = {
  bgmi: { noun: 'BGMI', pageTitle: 'BGMI Name Generator - Stylish BGMI Names with Symbols', identity: 'stylish BGMI nickname', audience: 'BGMI mobile gamers' },
  pubg: { noun: 'PUBG Mobile', pageTitle: 'PUBG Mobile Name Generator - Cool PUBG Names & Clan Tags', identity: 'stylish PUBG Mobile name', audience: 'PUBG Mobile players' },
  pubg_battlegrounds: { noun: 'PUBG: BATTLEGROUNDS', pageTitle: 'PUBG Name Generator - PC & Console PUBG Names', identity: 'PUBG PC or console player name', audience: 'PUBG: BATTLEGROUNDS players' },
  dota2: { noun: 'Dota 2', pageTitle: 'Dota 2 Name Generator - Unique Dota 2 Player Names', identity: 'Dota 2 player name', audience: 'Dota 2 players' },
  freefire: { noun: 'Free Fire', pageTitle: 'Free Fire Name Generator - Stylish FF Names & Nicknames', identity: 'stylish Free Fire nickname', audience: 'Free Fire players' },
  valorant: { noun: 'Valorant', pageTitle: 'Valorant Name Generator - Cool Riot ID & Valorant Names', identity: 'Valorant Riot ID', audience: 'VALORANT players' },
  cod: { noun: 'Call of Duty', pageTitle: 'Call of Duty Name Generator - CODM & Warzone Gamertags', identity: 'Call of Duty gamertag', audience: 'COD and Warzone players' },
  cs2: { noun: 'CS2', pageTitle: 'CS2 Name Generator - Counter-Strike 2 Names & Tags', identity: 'CS2 Steam name', audience: 'Counter-Strike players' },
  fortnite: { noun: 'Fortnite', pageTitle: 'Fortnite Name Generator - Epic Fortnite Display Names', identity: 'Fortnite display name', audience: 'Fortnite players' },
  apex: { noun: 'Apex Legends', pageTitle: 'Apex Legends Name Generator - Cool Apex Gamertags', identity: 'Apex Legends gamertag', audience: 'Apex players' },
  minecraft: { noun: 'Minecraft', pageTitle: 'Minecraft Username Generator - Unique MC Names', identity: 'Minecraft username', audience: 'Minecraft players and server communities' },
  roblox: { noun: 'Roblox', pageTitle: 'Roblox Username Generator - Cool Roblox Display Names', identity: 'username or display name', audience: 'Roblox players and creators' },
  league: { noun: 'League of Legends', pageTitle: 'LoL Name Generator - League of Legends Names & Riot IDs', identity: 'League of Legends Riot ID', audience: 'League players' },
  rocket_league: { noun: 'Rocket League', pageTitle: 'Rocket League Name Generator - RLCS Gamertags', identity: 'Rocket League gamertag', audience: 'Rocket League players' },
  overwatch: { noun: 'Overwatch 2', pageTitle: 'Overwatch 2 Name Generator - BattleTag Ideas & Names', identity: 'Overwatch 2 BattleTag idea', audience: 'Overwatch players' },
  rainbow_six: { noun: 'Rainbow Six Siege', pageTitle: 'Rainbow Six Siege Name Generator - R6 Operator Names', identity: 'Rainbow Six Siege gamertag', audience: 'Siege players' },
  destiny2: { noun: 'Destiny 2', pageTitle: 'Destiny 2 Name Generator - Guardian Names & Tags', identity: 'Destiny 2 Guardian name', audience: 'Guardians' },
  ea_fc: { noun: 'EA Sports FC', pageTitle: 'EA FC Name Generator - Ultimate Team Names & Tags', identity: 'EA FC player or club name', audience: 'EA FC players' },
  mobile_legends: { noun: 'Mobile Legends', pageTitle: 'Mobile Legends Name Generator - MLBB Nicknames & Tags', identity: 'Mobile Legends nickname', audience: 'MLBB players' },
  honor_of_kings: { noun: 'Honor of Kings', pageTitle: 'Honor of Kings Name Generator - HoK Names & Tags', identity: 'Honor of Kings nickname', audience: 'Honor of Kings players' },
  brawl_stars: { noun: 'Brawl Stars', pageTitle: 'Brawl Stars Name Generator - BS Names & Club Tags', identity: 'Brawl Stars player name', audience: 'Brawl Stars players' },
  clash_of_clans: { noun: 'Clash of Clans', pageTitle: 'Clash of Clans Name Generator - CoC Names & Clan Tags', identity: 'Clash of Clans player or clan name', audience: 'clan leaders and players' },
  clash_royale: { noun: 'Clash Royale', pageTitle: 'Clash Royale Name Generator - CR Names & Clan Tags', identity: 'Clash Royale player name', audience: 'Clash Royale players' },
  genshin: { noun: 'Genshin Impact', pageTitle: 'Genshin Impact Name Generator - Traveler Names & Tags', identity: 'Genshin Impact nickname', audience: 'Genshin players' },
  stumble_guys: { noun: 'Stumble Guys', pageTitle: 'Stumble Guys Name Generator - Funny SG Names', identity: 'Stumble Guys nickname', audience: 'Stumble Guys players' },
  among_us: { noun: 'Among Us', pageTitle: 'Among Us Name Generator - Funny Crewmate Names', identity: 'Among Us player name', audience: 'Among Us players' },
  xbox: { noun: 'Xbox', pageTitle: 'Xbox Gamertag Generator - Cool Xbox Live Names', identity: 'Xbox Gamertag', audience: 'Xbox players' },
  psn: { noun: 'PlayStation', pageTitle: 'PSN Name Generator - PlayStation Online ID Ideas', identity: 'PSN Online ID', audience: 'PlayStation players' },
  steam: { noun: 'Steam', pageTitle: 'Steam Name Generator - Cool Steam Profile Names', identity: 'Steam profile name', audience: 'Steam players' },
  gta_online: { noun: 'GTA Online', pageTitle: 'GTA Online Name Generator - Crew Names & Player Tags', identity: 'GTA Online crew or player name', audience: 'GTA Online players' },
  marvel_rivals: { noun: 'Marvel Rivals', pageTitle: 'Marvel Rivals Name Generator - Hero Names & Tags', identity: 'Marvel Rivals player name', audience: 'Marvel Rivals players' },
  arena_of_valor: { noun: 'Arena of Valor', pageTitle: 'Arena of Valor Name Generator - AoV Names & Tags', identity: 'Arena of Valor nickname', audience: 'Arena of Valor players' },
  teamfight_tactics: { noun: 'Teamfight Tactics', pageTitle: 'TFT Name Generator - Teamfight Tactics Names', identity: 'TFT player name or Riot ID', audience: 'Teamfight Tactics players' },
};

export function getGameSeo(game: GameProfile): GameSeoContent {
  const guide = GAME_NAMING_GUIDES[game.id];
  if (!guide) throw new Error(`Missing game-specific naming guide for ${game.id}`);
  const label = LABELS[game.id] || { noun: game.shortName, identity: 'gaming username', audience: 'players' };
  const pageTitle = label.pageTitle || `${label.noun} Name Generator`;
  const conciseTitles: Record<string, string> = {
    pubg: 'PUBG Mobile Name Generator',
    freefire: 'Free Fire Name Generator',
    valorant: 'Valorant Riot ID Generator',
    league: 'League of Legends Name Generator',
  };
  const title = `${conciseTitles[game.id] || pageTitle} | Tradivex`;
  const intent = GAME_INTENTS[game.id] || `${label.identity} ideas and clean gamer tags`;
  const descriptionByGame: Record<string, string> = {
    bgmi: 'Create a BGMI nickname with symbols, clan tags or plain text. Check its character count, copy it and test it in the current rename screen.',
    pubg: 'Make a PUBG Mobile nickname or squad tag in a clean or styled format. Copy a name and test it in the game’s current rename screen.',
    pubg_battlegrounds: 'Create a player name for PUBG: BATTLEGROUNDS on PC or console. Check how it appears under your Steam, Epic or console profile rules.',
    dota2: 'Build a Dota 2 player name, team tag or Steam nickname. Choose a readable style and check your current Steam profile rules.',
    freefire: 'Create a Free Fire nickname, FF symbol style or clan tag. Check the working character count, then test the copied name in-game.',
    valorant: 'Create a Valorant display name or Riot ID idea. Review the current character guidance and test your choice with Riot before using it.',
    cod: 'Make a Call of Duty name for Warzone or COD Mobile. Choose a clean gamertag or squad style and check the rules for your title.',
    cs2: 'Create a Counter-Strike 2 name, Steam nickname or team tag. Choose a readable style and check your current Steam profile settings.',
    fortnite: 'Create a Fortnite display-name idea for solo, duo or squad play. Copy a clean or styled option and check it in your Epic account.',
    apex: 'Make an Apex Legends player name or squad identity. Choose a clean or styled option and check the display rules for your EA or console profile.',
    minecraft: 'Create a Minecraft username or server alias. Choose a readable name and check the current username rules for your account type.',
    roblox: 'Create a Roblox username or display-name idea for your profile. Check Roblox’s current naming rules before applying a change.',
    league: 'Make a League of Legends name or Riot ID idea. Choose a readable style and check the current Riot account rules before using it.',
    rocket_league: 'Create a Rocket League player or club name. Choose a clean, readable option and check how it appears on your linked platform.',
    overwatch: 'Make an Overwatch 2 BattleTag idea or hero-inspired handle. Copy a readable option and check the current Battle.net rules.',
    rainbow_six: 'Create a Rainbow Six Siege player name or squad handle. Choose a clean or styled option and test it in your Ubisoft profile.',
    destiny2: 'Make a Destiny 2 Guardian name or clan tag. Choose a sci-fi style and check current Bungie name rules before changing your profile.',
    ea_fc: 'Create an EA SPORTS FC player or club name. Choose a style for Ultimate Team and check current EA account rules before using it.',
    mobile_legends: 'Make a Mobile Legends nickname or hero-inspired tag. Choose a clean or styled name and test it in your regional game client.',
    honor_of_kings: 'Create an Honor of Kings nickname, lane tag or team identity. Choose a readable option and check it in your regional client.',
    brawl_stars: 'Make a Brawl Stars player name, brawler-inspired tag or club name. Choose a short style and test it in the current game client.',
    clash_of_clans: 'Create a Clash of Clans player or clan name. Choose a readable tag and check the current in-game naming rules.',
    clash_royale: 'Make a Clash Royale player name, deck tag or clan identity. Copy a clean or styled idea and test it in-game.',
    genshin: 'Create a Genshin Impact nickname inspired by an element, journey or region. Choose a personal style and check it in the current client.',
    stumble_guys: 'Make a Stumble Guys nickname or tournament handle. Choose a short, readable style and test it in the current game client.',
    among_us: 'Create an Among Us lobby name, crewmate tag or impostor handle. Choose a short idea that stays readable during play.',
    xbox: 'Make an Xbox gamertag idea for your profile. Check current Xbox character rules and availability before changing your gamertag.',
    psn: 'Create a PlayStation Online ID idea. Check current PlayStation naming rules and availability before changing your account ID.',
    steam: 'Make a Steam profile name or gaming alias. Choose a clean or styled option and check how it appears across your games.',
    gta_online: 'Create a GTA Online crew name or player tag. Choose a style for your identity and check current Rockstar profile rules.',
    marvel_rivals: 'Make a Marvel Rivals player name, hero-inspired nickname or faction tag. Choose a readable style and test it in-game.',
    arena_of_valor: 'Create an Arena of Valor nickname or hero-inspired tag. Choose a clean or styled option and test it in your regional client.',
    teamfight_tactics: 'Make a Teamfight Tactics player name or Riot ID idea. Choose a readable style and check your current Riot account rules.',
  };
  const description = descriptionByGame[game.id] || `Create ${intent} in a clean or styled format. Check the ${game.shortName} character guidance, then copy a name to test in-game.`;
  return {
    slug: game.slug,
    title,
    description,
    h1: pageTitle,
    intro: guide.intro,
    guide,
    features: [],
    faqs: [
      ...guide.faqs,
      ...(game.id === 'bgmi' ? [{
        question: 'Why does my BGMI name paste blank on iPhone?',
        answer: 'If your rename field strips an underscore or goes blank with a symbol, start with letters and numbers. For example, replace Devil★ with D3V1L or xDevilx. Keep the name within 14 characters and check the pasted spelling before using a Rename Card. A preview cannot verify which symbols your game accepts.',
      }] : []),
      { question: `Will every symbol work in ${game.shortName}?`, answer: `${game.compatibilityNote} Test the copied result in the current client.` },
    ],
  };
}

export function getGameBySlug(slug: string): GameProfile | undefined {
  return POPULAR_GAMES.find((game) => game.slug === slug);
}

export function getGameById(id: string): GameProfile | undefined {
  return POPULAR_GAMES.find((game) => game.id === id);
}
