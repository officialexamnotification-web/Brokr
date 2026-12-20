import { countCharacters, truncateCharacters } from './character-count';
import type { GameProfile } from '../types';

const hidden = /[\p{Cf}\p{Cc}\p{Default_Ignorable_Code_Point}\u2800]/gu;
const riot = new Set(['valorant', 'league', 'teamfight_tactics']);

export const smallCapsAlphabet = 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ';
const plainLetters = new Map(Array.from(smallCapsAlphabet, (letter, i) =>
  [letter, String.fromCharCode(97 + i)] as const));

// NFKC alone leaves phonetic small caps and letter-like game emblems intact.
export function plainBgmiName(value: string, limit: number | null) {
  const decoded = Array.from(value.normalize('NFKC').replace(hidden, ''), char =>
    plainLetters.get(char) ?? char).join('');
  const clean = decoded.normalize('NFKD').replace(/[^A-Za-z0-9]/g, '');
  return limit == null ? clean : clean.slice(0, limit);
}

export function toPasteReadyName(value: string, maxChars: number | null): string {
  const clean = value.normalize('NFKC').replace(hidden, '')
    .replace(/[^\p{L}\p{N}\p{M}]/gu, '').replace(/^\p{M}+/u, '');
  return maxChars == null ? clean : truncateCharacters(clean, maxChars);
}

export function reviewName(text: string, game: GameProfile) {
  const isRiot = riot.has(game.id);
  const limit = isRiot ? 16 : game.maxChars;
  const base = isRiot ? text.split('#')[0] : text;
  const plain = game.id === 'bgmi' ? plainBgmiName(base, limit) : toPasteReadyName(base, limit);
  const size = countCharacters(text);
  const min = isRiot || game.id === 'fortnite' ? 3 : 1;
  const issue = (value: string) => {
    if (value.replace(hidden, '') !== value) return 'Hidden characters can make a name fail or look empty.';
    if (!/[\p{L}\p{N}]/u.test(value)) return 'Add a letter or number before copying a name.';
    if (limit && countCharacters(value) > limit) return 'This exceeds the ' + limit + '-character guide.';
    if (countCharacters(value) < min) return 'Use at least ' + min + ' characters.';
    if (isRiot && value.includes('#')) return 'Enter the Riot tagline separately from the game name.';
    if (isRiot && /[^\p{L}\p{N}]/u.test(value)) return 'Use letters and numbers for the Riot game name.';
    return '';
  };
  const block = issue(text);
  const reason = block || (/[^a-zA-Z0-9]/.test(text) ? 'This spelling uses characters that some clients may reject or display differently.' : '');
  return { size, reason, block, plain: issue(plain) ? '' : plain };
}
