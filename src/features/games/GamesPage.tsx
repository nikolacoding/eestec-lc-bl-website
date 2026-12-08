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
              {/* 1. SECRET SANTA — Christmas Snowfall Theme */}
              <button
                type="button"
                onClick={() => setSelectedGame('secret-santa')}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-700/20 dark:border-sky-300/20 bg-gradient-to-br from-[#EEF6FF] via-[#F8FAFC] to-[#ECFDF5] dark:from-[#0E1622] dark:via-[#10191C] dark:to-[#161116] p-7 sm:p-8 text-left shadow-sm shadow-sky-950/[0.05] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B91C1C]/45 dark:hover:border-sky-300/45 hover:shadow-lg hover:shadow-sky-950/[0.08] dark:hover:shadow-[0_12px_32px_-12px_rgba(125,211,252,0.18)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                {/* Live Falling Snow Across Card */}
                <FallingSnowOverlay density="card" />

                {/* Festive Top Ribbon (Holly Red -> Warm Gold -> Pine Green) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[#B91C1C] via-[#D97706] to-[#15803D] opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                />

                {/* Background Gift Watermark */}
                <Gift
                  aria-hidden="true"
                  strokeWidth={1.2}
                  className="pointer-events-none select-none absolute -right-4 -bottom-5 sm:-right-5 sm:-bottom-6 h-36 w-36 sm:h-40 sm:w-40 -rotate-12 text-[#B91C1C]/[0.1] dark:text-[#EF4444]/[0.12] transition-all duration-300 group-hover:scale-105 group-hover:text-[#B91C1C]/[0.16] dark:group-hover:text-[#EF4444]/[0.18]"
                />

                <div className="relative z-10 max-w-md">
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#111C24] dark:text-[#F8FAFC]">
                    {t.secretSanta.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#425360] dark:text-[#A8B8C4] leading-relaxed">
                    {t.secretSanta.description}
                  </p>
                </div>

                <div className="relative z-10 mt-9 pt-4 border-t border-slate-800/10 dark:border-sky-200/15 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B91C1C] dark:text-[#F87171] whitespace-nowrap shrink-0">
                    <span>{t.playGameLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>

              {/* 2. SLATKIŠI — Falling Sweets & Sky Theme */}
              <button
                type="button"
                onClick={() => setSelectedGame('slatkisi')}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-pink-500/22 dark:border-pink-400/25 bg-gradient-to-br from-[#FFF6F9] via-[#FFFBF2] to-[#F0F9FF] dark:from-[#1B1220] dark:via-[#151523] dark:to-[#0F1B27] p-7 sm:p-8 text-left shadow-sm shadow-pink-950/[0.04] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-500/45 dark:hover:border-pink-400/50 hover:shadow-lg hover:shadow-pink-500/[0.09] dark:hover:shadow-[0_12px_32px_-12px_rgba(236,72,153,0.22)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777]"
              >
                {/* Live Falling Sweets Across Card */}
                <FallingCandyOverlay density="card" />

                {/* Sweet Candy-Sky Top Ribbon */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[#EC4899] via-[#F59E0B] to-[#0EA5E9] opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                />

                {/* Background Candy Watermark */}
                <Candy
                  aria-hidden="true"
                  strokeWidth={1.2}
                  className="pointer-events-none select-none absolute -right-4 -bottom-5 sm:-right-5 sm:-bottom-6 h-36 w-36 sm:h-40 sm:w-40 -rotate-12 text-[#EC4899]/[0.11] dark:text-[#F472B6]/[0.13] transition-all duration-300 group-hover:scale-105 group-hover:text-[#EC4899]/[0.17] dark:group-hover:text-[#F472B6]/[0.19]"
                />

                <div className="relative z-10 max-w-md">
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#1E1421] dark:text-[#FDF8FB]">
                    {t.candyGame.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#574B5A] dark:text-[#B8ABB9] leading-relaxed">
                    {t.candyGame.description}
                  </p>
                </div>

                <div className="relative z-10 mt-9 pt-4 border-t border-pink-600/12 dark:border-pink-400/15 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DB2777] dark:text-[#F472B6] whitespace-nowrap shrink-0">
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
