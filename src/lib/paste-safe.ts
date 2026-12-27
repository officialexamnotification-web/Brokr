import { countCharacters } from './character-count';
import type { GameProfile } from '../types';

const hidden = /[\p{Cf}\p{Cc}\p{Default_Ignorable_Code_Point}\u2800]/gu;
const riot = new Set(['valorant', 'league', 'teamfight_tactics']);

export const smallCapsAlphabet = 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ';
const plainLetters = new Map(Array.from(smallCapsAlphabet, (letter, i) =>
  [letter, String.fromCharCode(97 + i)] as const));

// NFKC alone leaves phonetic small caps and letter-like game emblems intact.
export function toPasteReadyName(value: string, limit: number | null) {
  const decoded = Array.from(value.normalize('NFKC').replace(hidden, ''), char =>
    plainLetters.get(char) ?? char).join('');
  const clean = decoded.normalize('NFKD').replace(/[^A-Za-z0-9]/g, '');
  return limit == null ? clean : clean.slice(0, limit);
}

// The game reports 14 characters but does not tell us how it counts Unicode.
// UTF-16 units conservatively include combining marks and both halves of a pair.
export function nameLength(text: string, game: GameProfile) {
  return game.id === 'bgmi' ? text.length : countCharacters(text);
}

export function bgmiLetterAndNumberIdeas(value: string, limit: number) {
  const stem = toPasteReadyName(value, null);
  if (!stem || stem.length > limit) return [];
  const alternatives = [
    stem.toUpperCase().replace(/[AEIO]/g, letter => ({ A: '4', E: '3', I: '1', O: '0' })[letter] ?? letter),
    stem.toUpperCase(),
    stem + '7',
    'x' + stem + 'x',
    stem + 'OP',
  ];
  return [...new Set(alternatives)].filter(name => name !== stem && name.length <= limit);
}

export function compactNames(value: string, game: GameProfile) {
  if (riot.has(game.id)) return [];
  const stem = toPasteReadyName(value, null);
  if (!stem || (game.maxChars !== null && stem.length >= game.maxChars)) return [];
  // Restore a plain spelling before decorating. Never shorten it to fit a frame.
  return [stem + '_', stem + '.', stem + 'ツ', '亗' + stem, '★' + stem, stem + '乂']
    .filter(name => !reviewName(name, game).block);
}

export function reviewName(text: string, game: GameProfile) {
  const isRiot = riot.has(game.id);
  const limit = isRiot ? 16 : game.maxChars;
  const base = isRiot ? text.split('#')[0] : text;
  const plain = toPasteReadyName(base, limit);
  const size = nameLength(text, game);
  const min = isRiot || game.id === 'fortnite' ? 3 : 1;
  const issue = (value: string) => {
    if (/[\uFFFD\p{Cs}]/u.test(value)) return 'Damaged character detected. Use the original spelling and add one symbol.';
    if (/[\u0332\u0336\u0337]/u.test(value)) return 'Stacked marks can break when pasted. Try a single symbol beside the name.';
    if (!/[\p{L}\p{N}]/u.test(value.replace(/[亗ツ乂么〆彡乛丨]/gu, ''))) return 'Enter your name before adding a symbol.';
    if (value.replace(hidden, '') !== value) return 'Hidden characters can make a name fail or look empty.';
    if (limit && nameLength(value, game) > limit) return 'Shorten the name to fit the ' + limit + '-character limit.';
    if (countCharacters(value) < min) return 'Use at least ' + min + ' characters.';
    if (isRiot && value.includes('#')) return 'Enter the Riot tagline separately from the game name.';
    if (isRiot && /[^\p{L}\p{N}]/u.test(value)) return 'Use letters and numbers for the Riot game name.';
    return '';
  };
  const block = issue(text);
  const reason = block || (/[^a-zA-Z0-9]/.test(text) ? 'This spelling uses characters that some clients may reject or display differently.' : '');
  return { size, reason, block, plain: issue(plain) ? '' : plain };
}
