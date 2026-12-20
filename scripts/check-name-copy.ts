import assert from 'node:assert/strict';
import { GAME_DIRECTORY } from '../src/data/games';
import { FONT_TRANSFORMATIONS } from '../src/data/fonts';
import { compactNames, reviewName } from '../src/lib/paste-safe';

for (const game of GAME_DIRECTORY) {
  for (const value of ['D�e�v�i�l�', 'D\u0336e\u0336vil', 'Dㅤevil', 'Devil\ud800']) {
    const result = reviewName(value, game);
    assert.ok(result.block, game.id);
    assert.equal(result.plain, 'Devil');
  }
  assert.equal(reviewName('✨', game).plain, '');
  assert.equal(reviewName('亗𝐃𝐞𝐯𝐢𝐥ツ', game).plain, 'Devil');
  for (const name of compactNames('Devil', game)) {
    assert.equal(reviewName(name, game).block, '');
    assert.equal(name.replace('Devil', '').length, 1);
  }
  if (game.maxChars) {
    const full = 'x'.repeat(game.maxChars);
    assert.deepEqual(compactNames(full, game), []);
    assert.ok(reviewName(full + 'ツ', game).block);
  }
}
const bgmi = GAME_DIRECTORY.find(game => game.id === 'bgmi')!;
assert.ok(compactNames('Devil', bgmi).includes('Devilツ'));
assert.equal(reviewName('x'.repeat(13) + 'ツ', bgmi).block, '');
assert.ok(reviewName('x'.repeat(13) + '🔥', bgmi).block);
for (const font of FONT_TRANSFORMATIONS) {
  assert.doesNotMatch(font.transform('𝓓evil🔥'), /\p{Cs}/u, font.id);
}
console.log('Checked', GAME_DIRECTORY.length, 'games and', FONT_TRANSFORMATIONS.length, 'font transforms.');
