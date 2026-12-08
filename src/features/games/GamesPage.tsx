import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Candy, Gift, Puzzle } from 'lucide-react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language, Theme } from '../../types';
import { CandyDropGame } from './CandyDropGame';
import {
  FallingCandyOverlay,
  FallingSnowOverlay,
} from './CardAmbientEffects';
import { LogoPuzzleGame } from './LogoPuzzleGame';
import { SecretSantaGame } from './SecretSantaGame';

type GameId = 'secret-santa' | 'slatkisi' | 'slagalica';

interface GamesPageProps {
  language: Language;
  theme: Theme;
}

export function GamesPage({ language, theme }: GamesPageProps) {
  const t = TRANSLATIONS[language].games;
  const [selectedGame, setSelectedGame] = useState<GameId | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <AnimatePresence mode="wait">
        {selectedGame === null ? (
          <motion.div
            key="games-selector"
            initial={FADE_UP_INITIAL}
            animate={FADE_UP_ANIMATE}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="space-y-8"
          >
            <header className="max-w-3xl">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0A0A0B] dark:text-white leading-[1.12] [text-wrap:balance]">
                {t.pageTitle}
              </h1>
            </header>

            {/* Primary Featured Games: Secret Santa & Slatkiši */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. SECRET SANTA — Winter Blizzard Theme */}
              <button
                type="button"
                onClick={() => setSelectedGame('secret-santa')}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/25 dark:border-sky-300/25 bg-gradient-to-b from-[#EDF5FF] to-[#F8FAFC] dark:from-[#0E1624] dark:to-[#11151E] p-7 sm:p-8 text-left shadow-sm shadow-sky-950/[0.06] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/55 dark:hover:border-sky-300/55 hover:shadow-lg hover:shadow-sky-950/[0.09] dark:hover:shadow-[0_12px_32px_-12px_rgba(125,211,252,0.22)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                {/* Live Blizzard Snowfall Across Card */}
                <FallingSnowOverlay density="card" />

                {/* Clean Icy Frost Top Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-sky-500/80 via-sky-300/55 to-transparent dark:from-sky-300/80 dark:via-sky-200/45 dark:to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                />

                {/* Background Gift Watermark */}
                <Gift
                  aria-hidden="true"
                  strokeWidth={1.2}
                  className="pointer-events-none select-none absolute -right-4 -bottom-5 sm:-right-5 sm:-bottom-6 h-36 w-36 sm:h-40 sm:w-40 -rotate-12 text-[#DC2626]/[0.09] dark:text-[#EF4444]/[0.11] transition-all duration-300 group-hover:scale-105 group-hover:text-[#DC2626]/[0.15] dark:group-hover:text-[#EF4444]/[0.17]"
                />

                <div className="relative z-10 max-w-md">
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.secretSanta.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {t.secretSanta.description}
                  </p>
                </div>

                <div className="relative z-10 mt-9 pt-4 border-t border-slate-900/10 dark:border-sky-200/15 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] dark:text-[#F87171] whitespace-nowrap shrink-0">
                    <span>{t.playGameLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>

              {/* 2. SLATKIŠI — Falling Sweets Theme */}
              <button
                type="button"
                onClick={() => setSelectedGame('slatkisi')}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-rose-500/22 dark:border-rose-400/25 bg-gradient-to-b from-[#FFF5F6] to-[#FFFFFF] dark:from-[#191116] dark:to-[#121115] p-7 sm:p-8 text-left shadow-sm shadow-rose-950/[0.05] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/50 dark:hover:border-rose-400/50 hover:shadow-lg hover:shadow-rose-900/[0.08] dark:hover:shadow-[0_12px_32px_-12px_rgba(244,63,94,0.2)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              >
                {/* Live Falling Sweets Across Card */}
                <FallingCandyOverlay density="card" />

                {/* Clean Rose-Crimson Top Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[#E11D48] via-[#FB7185]/55 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                />

                {/* Background Candy Watermark */}
                <Candy
                  aria-hidden="true"
                  strokeWidth={1.2}
                  className="pointer-events-none select-none absolute -right-4 -bottom-5 sm:-right-5 sm:-bottom-6 h-36 w-36 sm:h-40 sm:w-40 -rotate-12 text-[#E11D48]/[0.09] dark:text-[#FB7185]/[0.11] transition-all duration-300 group-hover:scale-105 group-hover:text-[#E11D48]/[0.15] dark:group-hover:text-[#FB7185]/[0.17]"
                />

                <div className="relative z-10 max-w-md">
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#1C1216] dark:text-[#FAF7F8]">
                    {t.candyGame.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#5C4B51] dark:text-[#B4A6AB] leading-relaxed">
                    {t.candyGame.description}
                  </p>
                </div>

                <div className="relative z-10 mt-9 pt-4 border-t border-rose-900/10 dark:border-rose-300/15 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E11D48] dark:text-[#FB7185] whitespace-nowrap shrink-0">
                    <span>{t.playGameLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            </div>

            {/* Secondary / Bonus Game: Slagalica (Quieter, Compact Card) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setSelectedGame('slagalica')}
                className="group relative w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-white/65 dark:bg-[#111114]/70 px-5 py-4.5 sm:px-6 sm:py-5 text-left transition-all duration-200 hover:border-[#DC2626]/40 dark:hover:border-[#EF4444]/40 hover:bg-white/90 dark:hover:bg-[#111114]/90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <Puzzle
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="pointer-events-none select-none absolute -right-3 -bottom-5 h-24 w-24 -rotate-12 text-[#DC2626]/[0.06] dark:text-[#EF4444]/[0.075] transition-all duration-300 group-hover:scale-105 group-hover:text-[#DC2626]/[0.11] dark:group-hover:text-[#EF4444]/[0.12]"
                />

                <div className="relative z-10 min-w-0">
                  <h2 className="font-display text-lg font-bold tracking-tight text-[#27272A] dark:text-[#E4E4E7]">
                    {t.puzzleTitle}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#71717A] dark:text-[#A1A1AA] leading-relaxed">
                    {t.puzzleDescription}
                  </p>
                </div>

                <span className="relative z-10 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DC2626] dark:text-[#EF4444] whitespace-nowrap shrink-0 self-end sm:self-center">
                  <span>{t.playGameLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`active-game-${selectedGame}`}
            initial={FADE_UP_INITIAL}
            animate={FADE_UP_ANIMATE}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="space-y-5"
          >
            <div>
              <button
                type="button"
                onClick={() => setSelectedGame(null)}
                className="inline-flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/12 bg-white/80 dark:bg-[#111114]/90 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#27272A] dark:text-[#E4E4E7] hover:border-[#DC2626]/55 dark:hover:border-[#EF4444]/55 hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.backToGamesLabel}</span>
              </button>
            </div>

            {selectedGame === 'slagalica' && (
              <LogoPuzzleGame language={language} theme={theme} />
            )}

            {selectedGame === 'slatkisi' && (
              <CandyDropGame language={language} theme={theme} />
            )}

            {selectedGame === 'secret-santa' && (
              <SecretSantaGame language={language} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
