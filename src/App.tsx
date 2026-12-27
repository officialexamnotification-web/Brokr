import { recipeFor } from './data/name-recipes';
import { nameLength, reviewName } from './lib/paste-safe';
import { HandleVariants } from './components/HandleVariants';
import { NAME_EXAMPLES } from './data/name-examples';
import React, { lazy, Suspense, useState, useEffect } from 'react';
import { GameProfile, SavedNameItem } from './types';
import { FEATURED_GAMES, PRIORITY_GENERATOR_LINKS } from './data/games';
import { getGameBySlug, getGameSeo, HOME_SEO, SITE_DISPLAY_NAME, SITE_NAME, SITE_SUFFIX } from './data/game-seo';
import { applySeo } from './lib/seo';
import { getGameNameMode } from './lib/game-mode';

import { copyTextToClipboard } from './lib/clipboard';
import { Header } from './components/Header';
import { ContentLanguagePicker } from './components/ContentLanguagePicker';
import { GameSelector } from './components/GameSelector';
import { NameInputStyler } from './components/NameInputStyler';
import { FontResultsList } from './components/FontResultsList';
import { BackendNameIdeas } from './components/BackendNameIdeas';
import { KillFeedSimulator } from './components/KillFeedSimulator';
import { Toast } from './components/Toast';
import { GameSeoSection } from './components/GameSeoSection';
import { 
  Gamepad2, Sparkles, Shield, Trophy, Flame, 
  HelpCircle, CheckCircle, Info, Star, Crosshair
} from 'lucide-react';

function defaultCleanMode(gameId: string) {
  return getGameNameMode(gameId) === 'clean' ||
    (gameId === 'bgmi' && typeof navigator !== 'undefined' && /iPhone|iPod/i.test(navigator.userAgent));
}

const BgmiNameStudio = lazy(() => import('./components/BgmiNameStudio').then((module) => ({ default: module.BgmiNameStudio })));
const InvisibleSpaceGenerator = lazy(() => import('./components/InvisibleSpaceGenerator').then((module) => ({ default: module.InvisibleSpaceGenerator })));
const SymbolPicker = lazy(() => import('./components/SymbolPicker').then((module) => ({ default: module.SymbolPicker })));
const NameBuilderStudio = lazy(() => import('./components/NameBuilderStudio').then((module) => ({ default: module.NameBuilderStudio })));
const TrendingNames = lazy(() => import('./components/TrendingNames').then((module) => ({ default: module.TrendingNames })));
const SavedNamesDrawer = lazy(() => import('./components/SavedNamesDrawer').then((module) => ({ default: module.SavedNamesDrawer })));
const CardPreviewModal = lazy(() => import('./components/CardPreviewModal').then((module) => ({ default: module.CardPreviewModal })));
const RenameSimulatorModal = lazy(() => import('./components/RenameSimulatorModal').then((module) => ({ default: module.RenameSimulatorModal })));

function gameFromCurrentPath() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
  return slug ? getGameBySlug(slug) : undefined;
}

export default function App() {
  const initialRouteGame = gameFromCurrentPath();
  const [activeTab, setActiveTab] = useState<'generator' | 'symbols' | 'studio' | 'trending'>('generator');
  const [nameInput, setNameInput] = useState<string>('');
  const [nameHistory, setNameHistory] = useState<string[]>([]);
  const [language, setLanguage] = useState<string>(() => {
    try {
      return localStorage.getItem('gamingnamehub_language') || 'english';
    } catch {
      return 'english';
    }
  });
  const [selectedGame, setSelectedGame] = useState<GameProfile>(initialRouteGame || FEATURED_GAMES[0]);
  const [routeGameId, setRouteGameId] = useState<string | null>(initialRouteGame?.id || null);
  const [onlyWorkingInGame, setOnlyWorkingInGame] = useState(() => defaultCleanMode((initialRouteGame ?? FEATURED_GAMES[0]).id));
  const [savedNames, setSavedNames] = useState<SavedNameItem[]>(() => {
    try {
      const saved = localStorage.getItem('nickzone_saved_names');
      if (saved) {
        const items = JSON.parse(saved);
        if (Array.isArray(items)) return items.filter(item =>
          typeof item?.game === 'string' && typeof item.id === 'string' &&
          typeof item.name === 'string' && item.name.trim().length > 0);
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cardPreviewName, setCardPreviewName] = useState<string | null>(null);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);
  const [isRenameSimulatorOpen, setIsRenameSimulatorOpen] = useState<boolean>(false);
  const [renameTestName, setRenameTestName] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      const nextGame = gameFromCurrentPath();
      setSelectedGame(nextGame || FEATURED_GAMES[0]);
      setRouteGameId(nextGame?.id || null);
      setOnlyWorkingInGame(defaultCleanMode((nextGame ?? FEATURED_GAMES[0]).id));
      setActiveTab('generator');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    applySeo(routeGameId ? getGameSeo(selectedGame) : HOME_SEO, routeGameId ? selectedGame : undefined);
  }, [routeGameId, selectedGame]);

  useEffect(() => {
    try {
      localStorage.setItem('gamingnamehub_language', language);
    } catch {
      // ignore unavailable browser storage
    }
  }, [language]);

  useEffect(() => {
    const languageCodes: Record<string, string> = {
      global: 'en-US', english: 'en-US', hindi: 'hi', hinglish: 'en-IN', spanish: 'es',
      portuguese: 'pt-BR', indonesian: 'id', french: 'fr', arabic: 'ar',
      arabic_latin: 'en', bengali: 'bn', japanese: 'ja', korean: 'ko', chinese_simplified: 'zh-CN', chinese_traditional: 'zh-TW', vietnamese: 'vi', thai: 'th', russian: 'ru', filipino: 'fil', malay: 'ms',
    };
    document.documentElement.lang = languageCodes[language] || 'en';
    document.documentElement.dir = language === 'arabic' ? 'rtl' : 'ltr';
  }, [language]);

  // Sync saved names to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('nickzone_saved_names', JSON.stringify(savedNames));
    } catch {
      // ignore
    }
  }, [savedNames]);

  const showToast = (text: string) => {
    setToastMessage(text);
    setTimeout(() => {
      setToastMessage((curr) => (curr === text ? null : curr));
    }, 2500);
  };

  const handleCopyText = async (text: string) => {
    if (!text.trim()) return false;
    const copied = await copyTextToClipboard(text);
    showToast(copied ? `Copied "${text}"` : 'Copy was blocked. Long-press the name and choose Copy.');
    return copied;
  };

  const [review, setReview] = useState<{text:string; game:GameProfile} | null>(null);
  const check = review && reviewName(review.text, review.game);
  const copyName = async (text: string) => {
    if (!reviewName(text, selectedGame).reason) return handleCopyText(text);
    setReview({ text, game: selectedGame });
    return false;
  };
  const confirmCopy = async (text:string) => {
    if (await handleCopyText(text)) setReview(null);
  };

  const handleSaveName = (name: string) => {
    if (!name.trim()) return;
    const issue = reviewName(name, selectedGame).block;
    if (issue && !savedNames.some(item => item.game === selectedGame.id && item.name === name)) {
      showToast(issue);
      return;
    }
    setSavedNames((prev) => {
      const exists = prev.find(
        (item) =>
          item.name === name &&
          (item.game === selectedGame.id || item.game === selectedGame.shortName.toLowerCase()),
      );
      if (exists) {
        showToast(`Removed from favorites`);
        return prev.filter((item) => item.name !== name);
      } else {
        showToast(`Saved "${name}" to favorites`);
        return [
          {
            id: `fav-${Date.now()}-${Math.random()}`,
            name,
            game: selectedGame.id,
            addedAt: Date.now(),
          },
          ...prev,
        ];
      }
    });
  };

  const invalidCleanName = onlyWorkingInGame &&
    Boolean(nameInput.trim()) && !/[\p{L}\p{N}]/u.test(nameInput.normalize('NFKC'));
  const savedNamesForSelectedGame = savedNames.filter(
    (item) => item.game === selectedGame.id || item.game === selectedGame.shortName.toLowerCase(),
  );

  const handleRemoveSavedName = (id: string) => {
    setSavedNames((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearSavedNames = () => {
    setSavedNames((prev) =>
      prev.filter(
        (item) =>
          item.game !== selectedGame.id && item.game !== selectedGame.shortName.toLowerCase(),
      ),
    );
    showToast(`Cleared ${selectedGame.shortName} favorites`);
  };

  const replaceNameInput = (nextValue: string) => {
    const input = document.getElementById('nickname-input') as HTMLInputElement | null;
    const previousValue = input?.value ?? nameInput;
    if (previousValue === nextValue) return;
    setNameHistory((history) => [...history.slice(-19), previousValue]);
    setNameInput(nextValue);
  };

  const handleInsertSymbol = (symbol: string) => {
    const input = document.getElementById('nickname-input') as HTMLInputElement | null;
    const currentValue = input?.value ?? nameInput;
    const start = input?.selectionStart ?? currentValue.length;
    const end = input?.selectionEnd ?? currentValue.length;
    const nextValue = currentValue.slice(0, start) + symbol + currentValue.slice(end);
    if (selectedGame.maxChars !== null && nameLength(nextValue, selectedGame) > selectedGame.maxChars) {
      showToast('Shorten the name before inserting this symbol.');
      return;
    }
    replaceNameInput(nextValue);
    window.requestAnimationFrame(() => {
      const activeInput = document.getElementById('nickname-input') as HTMLInputElement | null;
      if (!activeInput) return;
      const cursor = start + symbol.length;
      activeInput.focus();
      activeInput.setSelectionRange(cursor, cursor);
    });
    showToast(`Inserted "${symbol}"`);
  };

  const handleUndoName = () => {
    const previousValue = nameHistory[nameHistory.length - 1];
    if (previousValue === undefined) return;
    setNameInput(previousValue);
    setNameHistory((history) => history.slice(0, -1));
    showToast('Undid the last name edit');
  };

  const handleOpenRenameCard = (nameToTest?: string) => {
    setRenameTestName(nameToTest || nameInput);
    setIsRenameSimulatorOpen(true);
  };

  const handleHome = () => {
    if (window.location.pathname !== '/') window.history.pushState({}, '', '/');
    setSelectedGame(FEATURED_GAMES[0]);
    setRouteGameId(null);
    setOnlyWorkingInGame(defaultCleanMode(FEATURED_GAMES[0].id));
    setActiveTab('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGame = (game: GameProfile) => {
    window.history.pushState({}, '', `/${game.slug}`);
    setSelectedGame(game);
    setRouteGameId(game.id);
    setOnlyWorkingInGame(defaultCleanMode(game.id));
    setActiveTab('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100 antialiased selection:bg-amber-500 selection:text-black bg-cyber-grid">
      {/* Top Esports Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedNamesForSelectedGame.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onOpenRenameSimulator={() => handleOpenRenameCard(nameInput)}
        onHome={handleHome}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <ContentLanguagePicker value={language} onLanguageChange={setLanguage} />
        {/* Game Selector Bar */}
        <section>
          <GameSelector
            selectedGame={selectedGame}
            onSelectGame={handleSelectGame}
            language={language}
          />
        </section>

        <h1 className="font-gaming text-xl font-black text-white sm:text-3xl">
          {routeGameId ? getGameSeo(selectedGame).h1 : HOME_SEO.h1}
        </h1>

        {!routeGameId && <nav aria-label="Popular game generators" className="flex flex-wrap gap-2">
          {PRIORITY_GENERATOR_LINKS.map(game => (
            <a key={game.id} href={`/${game.slug}`} className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 px-3 text-xs font-bold text-cyan-200 hover:border-cyan-400">
              {game.shortName} name generator
            </a>
          ))}
        </nav>}

        {/* Tab 1: Font Generator */}
        {activeTab === 'generator' && (
          <div className="space-y-6">
            {/* 1. Name Input & Character Counter with 1-Click Quick Glyphs */}
            <NameInputStyler
              nameInput={nameInput}
              setNameInput={setNameInput}
              selectedGame={selectedGame}
              onQuickSymbolClick={(sym) => handleInsertSymbol(sym)}
              onCopyPreview={handleCopyText}
              onReplaceName={replaceNameInput}
              onUndo={handleUndoName}
              canUndo={nameHistory.length > 0}
              onlyWorkingInGame={onlyWorkingInGame}
              setOnlyWorkingInGame={setOnlyWorkingInGame}
              language={language}
              setLanguage={setLanguage}
            />

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span>Try a {selectedGame.shortName} name</span>
                {NAME_EXAMPLES[selectedGame.id].map((name) => (
                  <button key={name} type="button"
                    className="min-h-11 rounded-lg border border-cyan-800 px-3 py-2 text-cyan-200 hover:bg-cyan-950"
                    onClick={() => {
                      replaceNameInput(name);
                      document.getElementById('nickname-input')?.focus();
                    }}>
                    {name}
                  </button>
                ))}
            </div>

            {routeGameId && <p className="text-sm leading-6 text-slate-300">{recipeFor(selectedGame.id).advice}</p>}
            <p className="text-xs leading-5 text-slate-400">Check availability in the game before confirming a rename. A character count alone cannot confirm acceptance.</p>
            {routeGameId && !onlyWorkingInGame && ['bgmi', 'pubg', 'freefire'].includes(selectedGame.id) && (
              <BgmiNameStudio
                key={selectedGame.id}
                game={selectedGame}
                nameInput={nameInput}
                onInsertSymbol={handleInsertSymbol}
                onCopyText={copyName}
                onSaveName={handleSaveName}
                onOpenRenameCard={handleOpenRenameCard}
              />
            )}

            {/* One visual result list; PUBG does not show the secondary backend card. */}
            <FontResultsList
              inputText={nameInput}
              selectedGame={selectedGame}
              onCopyText={copyName}
              onSaveName={handleSaveName}
              onPreviewCard={(name) => setCardPreviewName(name)}
              onTestInGame={(name) => handleOpenRenameCard(name)}
              savedNames={savedNames}
              onlyWorkingInGame={onlyWorkingInGame}
            />

            {!invalidCleanName && FEATURED_GAMES.some(game => game.id === selectedGame.id) &&
              <HandleVariants key={selectedGame.id} name={nameInput} maxChars={selectedGame.maxChars} onUse={replaceNameInput} />}

            {/* Shared backend generator: language pools, decorations and game rules */}
            {!invalidCleanName && selectedGame.id !== 'pubg' && !(selectedGame.id === 'bgmi' && onlyWorkingInGame) && (
              <BackendNameIdeas
                keyword={nameInput}
                selectedGame={selectedGame}
                language={language}
                setLanguage={setLanguage}
                conservative={onlyWorkingInGame}
                onCopyText={copyName}
                onSaveName={handleSaveName}
              />
            )}

            {/* 3. Game-inspired kill feed simulator */}
            <KillFeedSimulator
              playerName={invalidCleanName ? '' : nameInput}
              selectedGame={selectedGame}
              onCopyText={copyName}
            />

            {/* Quick Links to Studio */}
            <div className="grid grid-cols-1 gap-4 pt-1">
              <div
                onClick={() => setActiveTab('studio')}
                className="p-4 sm:p-5 rounded-2xl bg-[#090d1a] border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer group flex items-center justify-between shadow-lg"
              >
                <div>
                  <h2 className="font-gaming font-bold text-white text-sm sm:text-base group-hover:text-amber-400 transition-colors flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    Gamer Profile ID Card Studio
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Assemble clan prefixes, duo hearts, and test on BGMI, Free Fire & Valorant banners
                  </p>
                </div>
                <span className="text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform ml-2">
                  Launch →
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Symbols Library */}
        {activeTab === 'symbols' && (
          <Suspense fallback={<div className="min-h-48 rounded-2xl border border-slate-800 bg-[#080d1a]" aria-label="Loading symbols library" />}>
            <div className="space-y-6">
              <InvisibleSpaceGenerator onCopyText={handleCopyText} />
              <SymbolPicker
                onCopySymbol={handleCopyText}
                onInsertSymbol={handleInsertSymbol}
              />
            </div>
          </Suspense>
        )}

        {/* Tab 3: Card Decorator Studio */}
        {activeTab === 'studio' && (
          <Suspense fallback={<div className="min-h-48 rounded-2xl border border-slate-800 bg-[#080d1a]" aria-label="Loading profile studio" />}>
            <div className="space-y-6">
              <NameBuilderStudio
                initialName={nameInput}
                selectedGame={selectedGame}
                onCopyText={handleCopyText}
              />
              <KillFeedSimulator
                playerName={nameInput}
                selectedGame={selectedGame}
                onCopyText={copyName}
              />
            </div>
          </Suspense>
        )}

        {/* Tab 4: Trending Names */}
        {activeTab === 'trending' && (
          <Suspense fallback={<div className="min-h-48 rounded-2xl border border-slate-800 bg-[#080d1a]" aria-label="Loading trending names" />}>
            <TrendingNames
              onCopyText={copyName}
              onSaveName={handleSaveName}
              selectedGame={selectedGame}
            />
          </Suspense>
        )}

        {!routeGameId && (
          <section aria-labelledby="platforms" className="space-y-4">
            <h2 id="platforms" className="font-gaming text-lg font-bold text-white">Find a name for your platform</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED_GAMES.map(game => (
                <a key={game.id} href={`/${game.slug}`} className="rounded-xl border border-slate-700 bg-slate-900 p-4 hover:border-amber-400">
                  <span className="block font-bold text-amber-300">{getGameSeo(game).h1.split(' - ')[0]}</span>
                  <span className="mt-2 block text-sm text-slate-300">{NAME_EXAMPLES[game.id].join(' · ')}</span>
                </a>
              ))}
            </div>
          </section>
        )}

        <GameSeoSection
          game={selectedGame}
          seo={routeGameId ? getGameSeo(selectedGame) : HOME_SEO}
          isHome={!routeGameId}
        />

      </main>

      {/* Site Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-[#04060d] py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_2fr]">
            <div className="max-w-sm">
              <a href="/" className="inline-flex items-center gap-3" aria-label={`${SITE_NAME} home`}>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10"><Gamepad2 className="h-5 w-5" /></span>
                <span><span className="block font-gaming text-sm font-black text-white">{SITE_NAME.toUpperCase()}</span><span className="block text-[10px] text-amber-300">{SITE_SUFFIX}</span></span>
              </a>
              <p className="mt-4 text-xs leading-5 text-slate-400">Game-aware name ideas, stylish nicknames and clean gamertags for popular games and platforms.</p>
              <p className="mt-2 text-[11px] leading-5 text-slate-500">
                {SITE_DISPLAY_NAME} is an independent name-generation tool and is not affiliated with any game publisher or platform. Always test the final name in the current client.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-7 sm:grid-cols-3">
              <div><h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">Explore</h3><nav className="grid gap-2.5 text-xs text-slate-400"><a className="hover:text-white transition-colors" href="/supported-games">Supported Games</a><a className="hover:text-white transition-colors" href="/esports-news">Game News</a><a className="hover:text-white transition-colors" href="/tournaments">Tournaments</a><a className="hover:text-white transition-colors" href="/faq">FAQ</a><a className="hover:text-white transition-colors" href="/contact">Contact</a></nav></div>
              <div><h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">{SITE_SUFFIX}</h3><nav className="grid gap-2.5 text-xs text-slate-400"><a className="hover:text-white transition-colors" href="/about">About Us</a><a className="hover:text-white transition-colors" href="/disclaimer">Disclaimer</a><a className="hover:text-white transition-colors" href="/dmca">Copyright / DMCA</a></nav></div>
              <div><h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">Legal</h3><nav className="grid gap-2.5 text-xs text-slate-400"><a className="hover:text-white transition-colors" href="/privacy-policy">Privacy Policy</a><a className="hover:text-white transition-colors" href="/terms-of-use">Terms of Use</a><a className="hover:text-white transition-colors" href="/cookie-policy">Cookie Policy</a></nav></div>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/80 pt-4 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {SITE_DISPLAY_NAME}. All rights reserved.</p><p>Names are suggestions; support depends on the current game or platform.</p>
          </div>
        </div>
      </footer>

      {/* Slide-out Favorites Drawer */}
      {isSavedDrawerOpen && <Suspense fallback={null}><SavedNamesDrawer
        isOpen
        onClose={() => setIsSavedDrawerOpen(false)}
        savedNames={savedNames}
        onRemoveName={handleRemoveSavedName}
        onClearAll={handleClearSavedNames}
        onCopyText={copyName}
        selectedGame={selectedGame}
      /></Suspense>}

      {/* Card Preview Modal */}
      {cardPreviewName && <Suspense fallback={null}><CardPreviewModal
        name={cardPreviewName}
        onClose={() => setCardPreviewName(null)}
        defaultGame={selectedGame}
        onCopyText={copyName}
      /></Suspense>}

      {/* In-Game Rename Card Simulator Modal */}
      {isRenameSimulatorOpen && <Suspense fallback={null}><RenameSimulatorModal
        isOpen
        onClose={() => setIsRenameSimulatorOpen(false)}
        initialName={renameTestName}
        selectedGame={selectedGame}
        onCopyText={copyName}
      /></Suspense>}

      {review && check && <dialog aria-labelledby="review-title" ref={el => { if (el && !el.open) el.showModal(); }} onCancel={() => setReview(null)}
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-slate-700 bg-slate-950 p-5 text-white backdrop:bg-black/80">
        <h2 id="review-title" className="font-bold">{review.game.shortName} name check</h2>
        <p className="my-3 break-all text-lg" dir="auto">{review.text}</p>
        <p className="text-sm text-amber-200">{check.reason}</p>
        {review.game.id === 'bgmi' && <p className="mt-2 text-sm text-slate-300">{check.plain ? 'If BGMI pastes a blank name, try the plain spelling below.' : 'For a plain copy, go back and enter English letters or digits.'}</p>}
        {check.plain && check.plain !== review.text && <button className="mt-4 min-h-12 w-full rounded-xl bg-amber-400 p-3 font-bold text-black break-all" onClick={() => confirmCopy(check.plain)}>{review.game.id === 'bgmi' ? 'Copy plain name' : 'Copy simpler name'} · {check.plain}</button>}
        {!check.block && <button className="mt-3 min-h-12 w-full rounded-xl border border-slate-600" onClick={() => confirmCopy(review.text)}>Copy original for testing</button>}
        <button className="mt-2 min-h-11 w-full text-cyan-200" onClick={() => setReview(null)}>Go back</button>
      </dialog>}
      <Toast message={toastMessage} />
    </div>
  );
}
