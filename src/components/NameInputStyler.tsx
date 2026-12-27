import React, { useRef } from 'react';
import { GameProfile } from '../types';
import { Shuffle, X, Wand2, AlertTriangle, CheckCircle2, ShieldCheck, Copy, Undo2 } from 'lucide-react';
import { NAME_LANGUAGES } from '../data/languages';
import { getLanguageUi } from '../data/language-ui';
import { bgmiLetterAndNumberIdeas, compactNames, nameLength, reviewName } from '../lib/paste-safe';

interface NameInputStylerProps {
  nameInput: string;
  setNameInput: (val: string) => void;
  selectedGame: GameProfile;
  onQuickSymbolClick: (symbol: string) => void;
  onCopyPreview: (name: string) => Promise<boolean>;
  onReplaceName: (value: string) => void;
  onUndo: () => void;
  canUndo: boolean;
  onlyWorkingInGame: boolean;
  setOnlyWorkingInGame: (val: boolean) => void;
  language: string;
  setLanguage: (val: string) => void;
}

const RANDOM_NICKNAMES = [
  'Shadow', 'Mortal', 'Slayer', 'Ghost', 'Reaper', 'Psycho',
  'Demon', 'Hydra', 'Falcon', 'Sniper', 'Apex', 'Glitch', 'Venom', 
  'Zero', 'Ninja', 'Titan', 'Knight', 'Spectre', 'Rogue', 'Phoenix',
  'Raistar', 'Jonathan', 'Scout', 'Dynamo', 'Alpha', 'Karma', 'Toxic'
];

const POPULAR_QUICK_SYMBOLS = [
  '亗', 'ツ', '★', '⚡', '〆', '꧁༺', '༻꧂', '☬', '✞', '✿', '╰‿╯', '𓆩♡𓆪', '⌖', '么', '乂'
];

export const NameInputStyler: React.FC<NameInputStylerProps> = ({
  nameInput,
  setNameInput,
  selectedGame,
  onQuickSymbolClick,
  onCopyPreview,
  onReplaceName,
  onUndo,
  canUndo,
  onlyWorkingInGame,
  setOnlyWorkingInGame,
  language,
  setLanguage,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [placement, setPlacement] = React.useState<'Before' | 'After' | 'At cursor'>('After');
  const hasName = /[\p{L}\p{N}]/u.test(nameInput);
  const preview = hasName ? nameInput.trim() : 'Name';
  const charCount = nameLength(nameInput, selectedGame);
  const isBgmi = selectedGame.id === 'bgmi';
  const compact = onlyWorkingInGame
    ? (isBgmi ? bgmiLetterAndNumberIdeas(nameInput, selectedGame.maxChars ?? 14) : [])
    : compactNames(nameInput, selectedGame);
  const {plain, block: inputIssue} = reviewName(nameInput, selectedGame);
  const isOverLimit = selectedGame.maxChars !== null && charCount > selectedGame.maxChars;
  const isCloseToLimit = selectedGame.maxChars !== null && charCount >= selectedGame.maxChars - 2 && !isOverLimit;
  const cleanMode = onlyWorkingInGame;
  const languageUi = getLanguageUi(language);

  const handleRandomize = () => {
    const random = RANDOM_NICKNAMES[Math.floor(Math.random() * RANDOM_NICKNAMES.length)];
    onReplaceName(random);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    onReplaceName('');
    inputRef.current?.focus();
  };

  return (
    <div className="w-full bg-[#080d1a] p-5 sm:p-6 rounded-2xl border border-slate-800/90 shadow-xl space-y-4 relative overflow-hidden">
      {/* Top Header Row with Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <label className="text-sm sm:text-base font-gaming font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400"></span>
          {languageUi.nicknameLabel}
        </label>

        {/* Language, character counter and game filter controls */}
        <div className="flex items-center gap-2 flex-wrap sm:justify-end">
          <label className="flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-950/20 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200">
            <span>{languageUi.languageLabel}</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              title="Choose the language and script used for generated name ideas"
              className="max-w-[145px] bg-transparent text-xs font-semibold normal-case tracking-normal text-white outline-none"
            >
              {NAME_LANGUAGES.map((item) => (
                <option key={item.id} value={item.id} className="bg-[#080d1a] text-white">
                  {item.label} · {item.nativeLabel}
                </option>
              ))}
            </select>
          </label>
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold border ${
              isOverLimit
                ? 'bg-red-950/80 text-red-300 border-red-800'
                : isCloseToLimit
                ? 'bg-amber-950/80 text-amber-300 border-amber-800'
                : 'bg-[#040810] text-emerald-400 border-slate-800'
            }`}
          >
            {isOverLimit ? (
              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            )}
            <span>
              {selectedGame.maxChars === null ? `${charCount} chars · limit varies` : `${charCount} / ${selectedGame.maxChars} chars`}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setOnlyWorkingInGame(!onlyWorkingInGame)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
              onlyWorkingInGame
                ? 'bg-emerald-500 text-black border-emerald-400 font-bold'
                : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isBgmi ? (cleanMode ? 'Letters & numbers' : 'Decorative symbols') : (cleanMode ? '✓ Clean Gamertag Mode' : 'All Fonts')}</span>
          </button>
        </div>
      </div>

      {/* Main Input Field */}
      <div className="relative flex items-center">
        <input
          id="nickname-input"
          ref={inputRef}
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder={languageUi.placeholder}
          className="w-full h-14 sm:h-16 bg-[#050914] text-white text-lg sm:text-2xl font-subgaming font-bold tracking-wider pl-4 pr-14 rounded-xl border border-slate-700/80 focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all placeholder:text-slate-600 shadow-inner leading-normal"
        />

        {nameInput && (
          <button
            onClick={handleClear}
            className="absolute right-4 p-1.5 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            title="Clear text"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {nameInput.trim() && (
        <div className="space-y-2">
          {compact.length > 0 && <>
            <p className="text-sm font-bold text-white">{cleanMode ? 'Letter and number ideas' : 'Tap to copy with one symbol'}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {compact.map(name => <button key={name} type="button" aria-label={'Copy ' + name}
                onClick={() => onCopyPreview(name)}
                className="min-h-12 rounded-xl border border-cyan-700 bg-cyan-950/40 px-2 py-2 text-cyan-100 [overflow-wrap:anywhere]">
                <bdi>{name}</bdi> <Copy className="inline h-4 w-4" />
              </button>)}
            </div>
          </>}
          {inputIssue && !isOverLimit && <p className="text-sm text-amber-300">{inputIssue}</p>}
          {plain && <button type="button" onClick={() => onCopyPreview(plain)}
            className="min-h-12 w-full break-all rounded-xl bg-amber-400 px-3 py-2 text-sm font-bold text-black">
            Copy plain name · {plain}
          </button>}
          <p className="text-xs leading-5 text-slate-300">{!plain
            ? 'For a plain copy, enter an English spelling with letters or digits.'
            : !onlyWorkingInGame && selectedGame.maxChars !== null && plain.length >= selectedGame.maxChars
              ? 'Shorten your name to leave room for a symbol.'
              : 'Check the spelling before confirming in game. If symbols look broken on iPhone, try the plain name.'}</p>
        </div>
      )}

      {/* Over limit alert */}
      {isOverLimit && (
        <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          <span>
            <strong>Shorten your name.</strong> The counter shows {charCount} of {selectedGame.maxChars} allowed for {selectedGame.shortName}.
          </span>
        </div>
      )}

      {/* Quick Insert Symbols & Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex w-full min-w-0 items-center gap-1.5 flex-wrap">
          {cleanMode ? (
            <button type="button" onClick={() => setOnlyWorkingInGame(false)}
              className="flex min-h-12 w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/50 bg-amber-500/10 px-4 py-2 text-sm font-bold text-amber-300">
              <span className="flex items-center gap-2"><Wand2 size={17} /> Add symbols</span>
              <span className="max-w-full truncate">亗{preview}ツ</span>
            </button>
          ) : (
            <div className="w-full min-w-0 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-amber-300">Add symbols</h3>
                <button type="button" onClick={onUndo} disabled={!canUndo}
                  className="flex min-h-11 items-center gap-2 px-2 text-sm text-cyan-300 disabled:opacity-40">
                  <Undo2 size={16} /> Undo
                </button>
              </div>
              <p className="text-xs text-slate-300" role="status">
                {hasName ? 'Tap a design to apply it.' : 'Type your name above, then tap a design.'} Some games reject symbols.
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[['亗','ツ'], ['꧁༺','༻꧂'], ['★','★'], ['『','』']].map(([left, right]) => (
                  <button key={left} type="button" disabled={!hasName || !!reviewName(left + preview + right, selectedGame).block}
                    onClick={() => onReplaceName(left + preview + right)}
                    className="min-h-12 rounded-xl border border-amber-500/40 bg-amber-500/10 px-2 py-2 font-bold text-amber-200 [overflow-wrap:anywhere] disabled:opacity-60 hover:border-amber-400">
                    {left}<bdi className="text-white">{preview}</bdi>{right}
                  </button>
                ))}
              </div>
              <p className="text-xs font-semibold text-slate-300">Or choose where to add a symbol</p>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-950 p-1">
                {(['Before', 'After', 'At cursor'] as const).map(position => (
                  <button key={position} type="button" aria-pressed={placement === position}
                    onClick={() => setPlacement(position)}
                    className="min-h-11 rounded-lg text-xs font-bold text-slate-300 aria-pressed:bg-amber-400 aria-pressed:text-black">
                    {position}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(44px,1fr))] gap-1.5">
                {(isBgmi ? ['_', '.', ...POPULAR_QUICK_SYMBOLS] : POPULAR_QUICK_SYMBOLS).map(sym => (
                  <button key={sym} type="button" title={`Insert ${sym}`}
                    disabled={placement !== 'At cursor' && selectedGame.maxChars !== null && nameLength(nameInput + sym, selectedGame) > selectedGame.maxChars}
                    onClick={() => placement === 'At cursor' ? onQuickSymbolClick(sym)
                      : onReplaceName(placement === 'Before' ? sym + nameInput : nameInput + sym)}
                    className="min-h-11 rounded-lg border border-slate-700 bg-[#0e1628] text-amber-300 hover:border-amber-400">
                    {sym}
                  </button>
                ))}
              </div>
            </div>
          )}


        </div>

        <div className="flex flex-wrap items-center gap-2 ml-auto">
            {cleanMode && <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              className="px-3 py-1.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
              title="Undo the last name edit"
            >
              <Undo2 className="w-3.5 h-3.5 text-cyan-300" />
              <span>Undo</span>
            </button>}

            <button
              onClick={handleRandomize}
            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20 cursor-pointer"
            title="Random idea"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Random</span>
          </button>
        </div>
      </div>
    </div>
  );
};
