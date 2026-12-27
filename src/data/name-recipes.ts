import { POPULAR_GAMES } from './games.js';

type Recipe = [example: string, advice: string, related: string];
const recipes: Record<string, Recipe> = {
  bgmi: ['Rai7', 'On iPhone, try a letter-and-number name such as Rai7 or AXRai when a symbol pastes blank. Keep the full spelling within 14 characters and preview it before confirming the rename.', 'pubg freefire cod'],
  pubg: ['EchoDrop', 'Compare EchoDrop with Echo〆Drop on the team list. If the symbol appears as a box, keep the capital D to separate the words.', 'bgmi pubg_battlegrounds freefire'],
  pubg_battlegrounds: ['PanRidge', 'For a duo, pair PanRidge with PanCreek. Keep the location word distinct so a teammate can call one player without reading a number.', 'pubg steam apex'],
  dota2: ['LotusFive', 'LotusFive hints at a support role. If you switch positions, use LotusRune so the number does not imply a fixed role.', 'steam league teamfight_tactics'],
  freefire: ['AceGloo', 'Try Ace亗Gloo with one middle emblem. If it fails, paste AceGloo first, then try a shorter variation like AceG7 before adding decoration.', 'bgmi pubg brawl_stars'],
  valorant: ['MintPeek', 'For MintPeek#K7X, put MintPeek in the Riot game name field and K7X in the tagline field. Use 3 to 16 alphanumeric characters for the game name.', 'league teamfight_tactics cs2'],
  cod: ['PatrolSix', 'If your squad uses a separate clan field, keep the handle PatrolSix and enter the tag there. Avoid copying the same clan prefix into both fields.', 'rainbow_six cs2 bgmi'],
  cs2: ['KiteMid', 'Copy KiteMid as a Steam profile name idea and preview it on the CS2 scoreboard. Your Steam profile name is editable. Your Steam account login name stays the same.', 'steam valorant rainbow_six'],
  fortnite: ['SkyTweak', 'An Epic display name needs 3 to 16 characters. SkyTweak leaves room for a duo suffix like SkyTweak7. On PlayStation or Xbox, check the console name friends see before you rename your Epic profile.', 'xbox psn apex'],
  apex: ['ZipEcho', 'A trio could use ZipEcho, ZipLark and ZipRune. Call out Echo, Lark and Rune in voice chat before committing to the shared prefix.', 'fortnite pubg_battlegrounds xbox'],
  minecraft: ['Moss_Owl', 'For a Java profile try Moss_Owl. For a shared Java and Bedrock identity, try MossOwl first and check the Xbox gamertag separately.', 'xbox roblox steam'],
  roblox: ['ObbyMint', 'Decide whether you are editing the username or display name. Try ObbyMint for the handle and keep a shorter Mint for friends to recognize in experiences.', 'minecraft xbox stumble_guys'],
  league: ['BeeRiver', 'Use BeeRiver as the game name and put the tagline in its own field. A lane-neutral word like River still fits if you move between mid and jungle.', 'valorant teamfight_tactics dota2'],
  rocket_league: ['TapBoost', 'Read TapBoost alongside a three-letter club tag. If the tag already says TAP, shorten the player name to BoostBee to avoid repeating it.', 'fortnite xbox psn'],
  overwatch: ['CartBee', 'When sharing a BattleTag, distinguish the visible name CartBee from the digits after the hash. Leave account digits out of the nickname generator.', 'marvel_rivals valorant apex'],
  rainbow_six: ['DroneBay', 'Try DroneBay and DroneFox for a pair, then reverse them to BayDrone and FoxDrone so the first syllable identifies the player.', 'cod cs2 psn'],
  destiny2: ['DawnOrbit', 'For a raid group, compare DawnOrbit with Dawn0rbit. The letter O is easier to dictate when another player is looking up your Bungie Name.', 'xbox psn steam'],
  ea_fc: ['WingFox', 'Use WingFox as a player handle and a longer phrase such as Wing Fox United for a club. Check which field you are editing before copying.', 'rocket_league xbox psn'],
  mobile_legends: ['RoseRoam', 'Try RoseRoam for a roaming main. If your squad tag already includes a star, use RoseRoam instead of ★RoseRoam to keep the draft row easy to read.', 'honor_of_kings arena_of_valor league'],
  honor_of_kings: ['JadeFox', 'Compare JadeFox with Jade✦Fox in the regional client. Keep the unmarked version handy for friends typing your name on another keyboard.', 'arena_of_valor mobile_legends genshin'],
  brawl_stars: ['GemBee', 'For a Gem Grab trio, use BeeGem, FoxGem and OwlGem. Putting the animal first keeps the three labels distinct in a small space.', 'clash_royale clash_of_clans stumble_guys'],
  clash_of_clans: ['OakRaid', 'If your village name appears beside the clan name, use OakRaid for the village and save the longer group name for the clan field.', 'clash_royale brawl_stars mobile_legends'],
  clash_royale: ['BatCycle', 'BatCycle suggests a fast deck. Choose BatBridge if you change decks often and want the same name to make sense in replays.', 'clash_of_clans brawl_stars teamfight_tactics'],
  genshin: ['LyreMist', 'Try LyreMist for a co-op nickname. Keep your UID separate when inviting a friend so changing the nickname does not change the number you share.', 'honor_of_kings destiny2 roblox'],
  stumble_guys: ['BeanHop', 'Try BeanHop and HopBean side by side. Use the version you can spot most quickly in a crowded finish line without relying on emoji.', 'among_us brawl_stars roblox'],
  among_us: ['MapMango', 'During a meeting, a color-based name can confuse votes. MapMango stays recognizable even when your character changes color.', 'stumble_guys roblox minecraft'],
  xbox: ['OtterPad', 'Try the short base OtterPad first. If the Xbox preview adds a numeric suffix, compare OtterPad with OtterPine before accepting the displayed gamertag.', 'minecraft fortnite psn'],
  psn: ['OwlQuest', 'Start with a letter and try OwlQuest or OwlQuest_7. Check the online ID preview on PlayStation before confirming a change.', 'xbox gta_online ea_fc'],
  steam: ['DriftDeck', 'Use DriftDeck for the public profile. Keep your private login name out of the generator and double-check which profile field you are editing.', 'cs2 dota2 pubg_battlegrounds'],
  gta_online: ['PierFox', 'Keep a crew abbreviation separate when it already appears beside your name. Compare PierFox on your platform profile with the name shown in the player list.', 'psn xbox steam'],
  marvel_rivals: ['DuoNova', 'Pair DuoNova with DuoEcho for a coordinated look. If both start with the same sound in voice chat, switch to NovaDuo and EchoDuo.', 'overwatch apex valorant'],
  arena_of_valor: ['DrakeVox', 'Try DrakeVox for a lane-inspired handle. If the client rejects Drake★Vox, use the capital V as a visible word break.', 'honor_of_kings mobile_legends league'],
  teamfight_tactics: ['GoldRoll', 'Use GoldRoll in the Riot game name field. Keep the tagline separate and consider whether the same name suits your League profile before changing it.', 'league valorant dota2'],
};

export function recipeFor(id: string) {
  const [example, advice, links] = recipes[id];
  const related = links.split(' ').map(key => {
    const game = POPULAR_GAMES.find(g => g.id === key);
    if (!game || key === id) throw Error('Invalid related game for ' + id);
    return game;
  });
  return {example, advice, related};
}
