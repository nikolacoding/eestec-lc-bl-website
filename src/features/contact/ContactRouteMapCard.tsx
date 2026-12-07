import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Compass, ExternalLink, Home, MapPin } from 'lucide-react';
import {
  EASE_OUT_EXPO,
  FADE_UP_ANIMATE,
  FADE_UP_INITIAL,
  SOCIAL_LINKS,
} from '../../config';
import { SocialIcon } from '../../components/ui';
import { SocialPlatform } from '../../types';

interface ContactRouteMapCardProps {
  title: string;
  subtitle: string;
  startLabel: string;
  startName: string;
  destinationLabel: string;
  destinationName: string;
  address: string;
  mapsUrl: string;
  openMapsLabel: string;
}

interface WaypointPlacement {
  leftPercent: number;
  topPercent: number;
  cardPosition: 'above' | 'below';
}

const WAYPOINT_PLACEMENTS: Record<SocialPlatform, WaypointPlacement> = {
  instagram: {
    leftPercent: 29,
    topPercent: 35.42,
    cardPosition: 'above',
  },
  facebook: {
    leftPercent: 45,
    topPercent: 71.88,
    cardPosition: 'below',
  },
  linkedin: {
    leftPercent: 64,
    topPercent: 31.25,
    cardPosition: 'above',
  },
};

const ROUTE_PATH_D =
  'M 110 345 C 185 345, 200 170, 290 170 C 375 170, 370 345, 450 345 C 545 345, 545 150, 640 150 C 745 150, 775 235, 880 235';

export function ContactRouteMapCard({
  title,
  subtitle,
  startLabel,
  startName,
  destinationLabel,
  destinationName,
  address,
  mapsUrl,
  openMapsLabel,
}: ContactRouteMapCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const desktopMapRef = useRef<HTMLDivElement>(null);
  const routePathRef = useRef<SVGPathElement>(null);
  const desktopDotRef = useRef<HTMLSpanElement>(null);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const mobileStartRef = useRef<HTMLDivElement>(null);
  const mobileEndRef = useRef<HTMLDivElement>(null);
  const mobileSpineRef = useRef<HTMLDivElement>(null);
  const mobileDotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const syncMobileSpine = () => {
      const listEl = mobileListRef.current;
      const startEl = mobileStartRef.current;
      const endEl = mobileEndRef.current;
      const spineEl = mobileSpineRef.current;
      if (!listEl || !startEl || !endEl || !spineEl || listEl.offsetHeight === 0) {
        return;
      }

      const startCenterY = startEl.offsetTop + startEl.offsetHeight / 2;
      const endCenterY = endEl.offsetTop + endEl.offsetHeight / 2;
      const span = Math.max(0, endCenterY - startCenterY);

      spineEl.style.top = `${startCenterY}px`;
      spineEl.style.height = `${span}px`;
      spineEl.style.bottom = 'auto';
    };

    syncMobileSpine();
    const observer = new ResizeObserver(syncMobileSpine);
    if (mobileListRef.current) {
      observer.observe(mobileListRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const TRAVEL_MS = 4800;
    const PAUSE_MS = 850;
    const CYCLE_MS = TRAVEL_MS + PAUSE_MS;
    const INITIAL_DELAY_MS = 1050;

    let rafId = 0;
    let startTime: number | null = null;
    let cachedLength = 0;

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now + INITIAL_DELAY_MS;
      }

      const elapsed = now - startTime;
      if (elapsed < 0) {
        if (desktopDotRef.current) desktopDotRef.current.style.opacity = '0';
        if (mobileDotRef.current) mobileDotRef.current.style.opacity = '0';
        rafId = requestAnimationFrame(tick);
        return;
      }

      const cyclePos = elapsed % CYCLE_MS;
      const inTravel = cyclePos < TRAVEL_MS;
      const rawT = inTravel ? cyclePos / TRAVEL_MS : 1;

      // Gentle steady glide with soft acceleration at start and arrival
      const easedT =
        0.72 * rawT + 0.28 * (0.5 - 0.5 * Math.cos(Math.PI * rawT));

      let opacity = 0;
      if (inTravel) {
        if (rawT < 0.08) {
          opacity = rawT / 0.08;
        } else if (rawT > 0.9) {
          opacity = (1 - rawT) / 0.1;
        } else {
          opacity = 1;
        }
      }

      // Desktop curved SVG route dot
      const mapEl = desktopMapRef.current;
      const pathEl = routePathRef.current;
      const dotEl = desktopDotRef.current;
      if (mapEl && pathEl && dotEl && mapEl.offsetWidth > 0) {
        if (!cachedLength) {
          cachedLength = pathEl.getTotalLength();
        }
        const pt = pathEl.getPointAtLength(easedT * cachedLength);
        const px = (pt.x / 1000) * mapEl.clientWidth;
        const py = (pt.y / 480) * mapEl.clientHeight;
        dotEl.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
        dotEl.style.opacity = String(opacity);
      }

      // Mobile vertical route spine dot
      const spineEl = mobileSpineRef.current;
      const mDotEl = mobileDotRef.current;
      if (spineEl && mDotEl && spineEl.offsetHeight > 0) {
        const py = easedT * spineEl.clientHeight;
        mDotEl.style.transform = `translate3d(-50%, ${py}px, 0) translateY(-50%)`;
        mDotEl.style.opacity = String(opacity);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <motion.section
      initial={FADE_UP_INITIAL}
      animate={FADE_UP_ANIMATE}
      transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT_EXPO }}
      aria-label={title}
      className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden shadow-sm shadow-black/[0.03] dark:shadow-none"
    >
      {/* Map Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 bg-white/82 dark:bg-[#111114]/82 backdrop-blur-sm px-5 sm:px-7 py-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <Compass
              className="h-4 w-4 shrink-0 text-[#DC2626] dark:text-[#EF4444]"
              aria-hidden="true"
            />
            <h2 className="font-display text-base sm:text-lg font-semibold text-[#0A0A0B] dark:text-white">
              {title}
            </h2>
            <span
              className="hidden sm:inline text-xs text-black/25 dark:text-white/25 select-none"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
              44.7664° N, 17.1870° E
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
            {subtitle}
          </p>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DC2626] dark:text-[#EF4444] hover:text-[#B91C1C] dark:hover:text-[#F87171] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
        >
          <span>{openMapsLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Desktop / Tablet Stylized Cartographic Map */}
      <div
        ref={desktopMapRef}
        className="hidden md:block relative w-full h-[460px] lg:h-[490px] overflow-hidden bg-[#F4F4F6]/68 dark:bg-[#0B0B0E]/68 backdrop-blur-[2px]"
      >
        {/* Uniform Connected Equal-Sized Square Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,11,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,11,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:32px_32px]"
        />

        {/* SVG Layer: Vrbas River & Clean Red Route Path */}
        <svg
          viewBox="0 0 1000 480"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none select-none"
        >
          {/* Stylized Vrbas River Meander */}
          <path
            d="M 744 -14 C 712 104, 792 184, 756 300 C 730 384, 766 436, 738 498"
            fill="none"
            className="stroke-sky-600/[0.11] dark:stroke-sky-400/[0.09]"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M 744 -14 C 712 104, 792 184, 756 300 C 730 384, 766 436, 738 498"
            fill="none"
            className="stroke-sky-600/[0.24] dark:stroke-sky-400/[0.18]"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />

          {/* Clean Animated Crimson Dashed Route Path */}
          <motion.path
            ref={routePathRef}
            d={ROUTE_PATH_D}
            fill="none"
            className="stroke-[#DC2626] dark:stroke-[#EF4444]"
            strokeWidth="3"
            strokeDasharray="8 7"
            strokeLinecap="round"
            initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1.05,
              delay: 0.15,
              ease: EASE_OUT_EXPO,
            }}
          />
        </svg>

        {/* Gentle Looping Glowing Dot Along the Route */}
        {!prefersReducedMotion && (
          <span
            ref={desktopDotRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-0 top-0 z-[15] h-2.5 w-2.5 rounded-full bg-white ring-2 ring-[#EF4444]/85 shadow-[0_0_12px_3px_rgba(239,68,68,0.85),0_0_24px_6px_rgba(220,38,38,0.45)] will-change-transform"
          />
        )}

        {/* Subtle River Labels at Both Ends (Latin & Cyrillic) */}
        <span
          aria-hidden="true"
          style={{ left: '75.8%', top: '4.8%' }}
          className="pointer-events-none select-none absolute text-[11px] font-medium tracking-wide text-sky-700/65 dark:text-sky-300/55"
        >
          Vrbas
        </span>
        <span
          aria-hidden="true"
          style={{ left: '76.2%', top: '91.5%' }}
          className="pointer-events-none select-none absolute text-[11px] font-medium tracking-wide text-sky-700/65 dark:text-sky-300/55"
        >
          Врбас
        </span>

        {/* Subtle Map Edge Compass Marker */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-5 bottom-4 flex items-center gap-2 text-[10px] font-display font-semibold tracking-[0.2em] uppercase text-black/35 dark:text-white/30"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-black/15 dark:border-white/15">
            N
          </span>
          <span>Banja Luka</span>
        </div>

        {/* START NODE: Home / Starting Location at (110, 345) -> 11%, 71.88% */}
        <div
          style={{ left: '11%', top: '71.88%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <div className="relative flex items-center justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/15 dark:border-white/20 bg-white dark:bg-[#17171C] text-[#0A0A0B] dark:text-white shadow-sm">
              <Home className="h-4 w-4" aria-hidden="true" />
            </div>

            {/* Start Label Card */}
            <div className="absolute left-0 top-full mt-2.5 rounded-lg border border-black/10 dark:border-white/12 bg-white/95 dark:bg-[#16161B]/95 px-3 py-2 shadow-sm whitespace-nowrap">
              <p className="text-[10px] font-medium uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                {startLabel}
              </p>
              <p className="mt-0.5 font-display text-xs font-semibold text-[#0A0A0B] dark:text-white">
                {startName}
              </p>
            </div>
          </div>
        </div>

        {/* SCATTERED SOCIAL MEDIA WAYPOINTS ALONG THE ROUTE */}
        {SOCIAL_LINKS.map((social, index) => {
          const placement = WAYPOINT_PLACEMENTS[social.id];
          const isAbove = placement.cardPosition === 'above';

          return (
            <motion.div
              key={social.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: isAbove ? 8 : -8 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: prefersReducedMotion ? 0 : 0.25 + index * 0.12,
                ease: EASE_OUT_EXPO,
              }}
              style={{
                left: `${placement.leftPercent}%`,
                top: `${placement.topPercent}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center focus-visible:outline-none"
              >
                {/* Road Junction Dot */}
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 rounded-full border-[2.5px] border-[#DC2626] dark:border-[#EF4444] bg-white dark:bg-[#0B0B0E] shadow-sm transition-transform duration-200 group-hover:scale-125"
                />

                {/* Vertical Connector Stem */}
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -translate-x-1/2 w-px h-3.5 bg-[#DC2626]/45 dark:bg-[#EF4444]/50 ${
                    isAbove ? 'bottom-full' : 'top-full'
                  }`}
                />

                {/* Waypoint Card */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 ${
                    isAbove ? 'bottom-full mb-3.5' : 'top-full mt-3.5'
                  } flex items-center gap-2.5 rounded-lg border border-black/12 dark:border-white/12 bg-white/95 dark:bg-[#16161B]/95 px-3 py-2.5 shadow-sm transition-all duration-200 group-hover:border-[#DC2626]/60 dark:group-hover:border-[#EF4444]/65 group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-[#DC2626] ${
                    isAbove
                      ? 'group-hover:-translate-y-0.5'
                      : 'group-hover:translate-y-0.5'
                  }`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-black/8 dark:border-white/10 bg-[#DC2626]/[0.06] dark:bg-[#EF4444]/[0.1]">
                    <SocialIcon
                      platform={social.id}
                      className="text-[#DC2626] dark:text-[#EF4444]"
                    />
                  </span>

                  <div className="min-w-0 text-left">
                    <p className="font-display text-xs font-semibold text-[#0A0A0B] dark:text-white group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444] transition-colors whitespace-nowrap">
                      {social.label}
                    </p>
                    <p className="text-[11px] text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap">
                      {social.handle}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#71717A] group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            </motion.div>
          );
        })}

        {/* DESTINATION NODE: EESTEC LC Banja Luka at (880, 235) -> 88%, 48.96% */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.4,
            delay: prefersReducedMotion ? 0 : 0.55,
            ease: EASE_OUT_EXPO,
          }}
          style={{ left: '88%', top: '48.96%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
        >
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center focus-visible:outline-none"
          >
            {/* Destination Pin */}
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#DC2626] dark:bg-[#EF4444] text-white shadow-md shadow-[#DC2626]/25 ring-4 ring-[#DC2626]/15 dark:ring-[#EF4444]/20 transition-transform duration-200 group-hover:scale-105">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>

            {/* Stem to Destination Card */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 top-full w-px h-3.5 bg-[#DC2626]/55 dark:bg-[#EF4444]/60"
            />

            {/* Destination Info Card (right-anchored so it stays well inside the map frame) */}
            <div className="absolute right-[-16px] top-full mt-3.5 w-[236px] lg:w-[258px] rounded-lg border border-[#DC2626]/35 dark:border-[#EF4444]/40 bg-white/98 dark:bg-[#171519]/98 p-3.5 text-left shadow-md transition-all duration-200 group-hover:border-[#DC2626] dark:group-hover:border-[#EF4444] group-hover:translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-[#DC2626]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DC2626] dark:text-[#EF4444]">
                {destinationLabel}
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-[#0A0A0B] dark:text-white">
                {destinationName}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {address}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#DC2626] dark:text-[#EF4444]">
                <span>{openMapsLabel}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </a>
        </motion.div>
      </div>

      {/* Mobile Stylized Vertical Route Map */}
      <div className="md:hidden relative overflow-hidden bg-[#F4F4F6]/68 dark:bg-[#0B0B0E]/68 backdrop-blur-[2px] px-4 py-6">
        {/* Uniform Connected Equal-Sized Square Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,11,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,11,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:32px_32px]"
        />

        <div ref={mobileListRef} className="relative pl-14 space-y-4">
          {/* Vertical Dashed Route Spine: starts at House center, ends exactly at Destination pin center */}
          <div
            ref={mobileSpineRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[18px] top-6 bottom-16 border-l-2 border-dashed border-[#DC2626]/65 dark:border-[#EF4444]/65"
          >
            {!prefersReducedMotion && (
              <span
                ref={mobileDotRef}
                style={{ opacity: 0 }}
                className="pointer-events-none absolute -left-px top-0 z-10 h-2.5 w-2.5 rounded-full bg-white ring-2 ring-[#EF4444]/85 shadow-[0_0_12px_3px_rgba(239,68,68,0.85),0_0_20px_5px_rgba(220,38,38,0.45)] will-change-transform"
              />
            )}
          </div>

          {/* Start Node */}
          <div ref={mobileStartRef} className="relative flex items-center">
            <div className="absolute -left-[55px] top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-black/15 dark:border-white/20 bg-white dark:bg-[#17171C] text-[#0A0A0B] dark:text-white shadow-sm">
              <Home className="h-4 w-4" aria-hidden="true" />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[19px] top-1/2 -translate-y-1/2 w-[19px] h-px bg-black/15 dark:bg-white/20"
            />
            <div className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#16161B]/95 px-3.5 py-2.5 shadow-sm">
              <p className="text-[10px] font-medium uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                {startLabel}
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold text-[#0A0A0B] dark:text-white">
                {startName}
              </p>
            </div>
          </div>

          {/* Social Stops along Mobile Route (uniform distance from spine) */}
          {SOCIAL_LINKS.map((social) => (
            <div key={social.id} className="relative flex items-center">
              <span
                aria-hidden="true"
                className="absolute -left-[44px] top-1/2 -translate-y-1/2 z-10 h-3.5 w-3.5 rounded-full border-[2.5px] border-[#DC2626] dark:border-[#EF4444] bg-white dark:bg-[#0B0B0E]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[30px] top-1/2 -translate-y-1/2 w-[30px] h-px bg-[#DC2626]/45 dark:bg-[#EF4444]/50"
              />
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full group flex items-center justify-between gap-3 rounded-lg border border-black/12 dark:border-white/12 bg-white/95 dark:bg-[#16161B]/95 px-3.5 py-3 shadow-sm transition-colors hover:border-[#DC2626]/60 dark:hover:border-[#EF4444]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-black/8 dark:border-white/10 bg-[#DC2626]/[0.06] dark:bg-[#EF4444]/[0.1]">
                    <SocialIcon
                      platform={social.id}
                      className="text-[#DC2626] dark:text-[#EF4444]"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-[#0A0A0B] dark:text-white group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444] transition-colors">
                      {social.label}
                    </p>
                    <p className="truncate text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {social.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#71717A] group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444] transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          ))}

          {/* Destination Node */}
          <div ref={mobileEndRef} className="relative flex items-center">
            <div className="absolute -left-[55px] top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-[#DC2626] dark:bg-[#EF4444] text-white shadow-md shadow-[#DC2626]/25 ring-4 ring-[#DC2626]/15 dark:ring-[#EF4444]/20">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[19px] top-1/2 -translate-y-1/2 w-[19px] h-px bg-[#DC2626]/55 dark:bg-[#EF4444]/60"
            />
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-full rounded-lg border border-[#DC2626]/35 dark:border-[#EF4444]/40 bg-white/98 dark:bg-[#171519]/98 p-4 shadow-md transition-colors hover:border-[#DC2626] dark:hover:border-[#EF4444] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DC2626] dark:text-[#EF4444]">
                {destinationLabel}
              </p>
              <p className="mt-0.5 font-display text-base font-bold text-[#0A0A0B] dark:text-white">
                {destinationName}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {address}
              </p>
              <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] dark:text-[#EF4444]">
                <span>{openMapsLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
