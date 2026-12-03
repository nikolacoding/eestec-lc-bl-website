import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../config';

interface AcronymPart {
  id: string;
  prefix: string;
  highlight: string;
  suffix: string;
}

const ACRONYM_PARTS: AcronymPart[] = [
  { id: 'electrical', prefix: '', highlight: 'E', suffix: 'lectrical' },
  { id: 'engineering', prefix: '', highlight: 'E', suffix: 'ngineering' },
  { id: 'students', prefix: '', highlight: 'ST', suffix: "udents'" },
  { id: 'european', prefix: '', highlight: 'E', suffix: 'uropean' },
  { id: 'association', prefix: 'Asso', highlight: 'C', suffix: 'iation' },
];

interface EestecAcronymProps {
  label: string;
  fullName: string;
}

function DecodedWords() {
  return (
    <motion.span
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: 0.05,
          },
        },
      }}
      className="relative z-10 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-sans text-xs sm:text-sm font-medium tracking-normal leading-snug text-[#27272A] dark:text-[#E4E4E7]"
    >
      {ACRONYM_PARTS.map((part, index) => (
        <motion.span
          key={part.id}
          variants={{
            hidden: { opacity: 0, x: -8, filter: 'blur(4px)' },
            visible: {
              opacity: 1,
              x: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.28, ease: EASE_OUT_EXPO },
            },
          }}
          className="inline-flex items-baseline whitespace-nowrap"
        >
          <motion.span
            animate={{
              y: [0, -2.5, 0, 2, 0],
              rotate: [0, -0.9, 0, 0.8, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.18 + index * 0.16,
            }}
            className="inline-flex items-baseline"
          >
            {part.prefix && <span>{part.prefix}</span>}
            <span className="font-display font-bold text-[#DC2626]">
              {part.highlight}
            </span>
            {part.suffix && <span>{part.suffix}</span>}
          </motion.span>
        </motion.span>
      ))}
    </motion.span>
  );
}

function WavingBanner({ className = '' }: { className?: string }) {
  return (
    <span className="block [perspective:700px]">
      <span
        className={`relative block overflow-hidden rounded-md border border-black/15 dark:border-white/15 border-l-2 border-l-[#DC2626] bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md shadow-lg animate-flag-wave ${className}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#DC2626]/12 dark:via-white/10 to-transparent animate-flag-sheen"
        />
        <DecodedWords />
      </span>
    </span>
  );
}

export function EestecAcronym({ label, fullName }: EestecAcronymProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  const isExpanded = isHovered || isPinned;
  const letters = label.split('');

  const handleTogglePin = () => {
    setIsPinned((prev) => !prev);
  };

  return (
    <span className="block my-0.5">
      <span className="relative inline-flex items-center align-middle">
        <span
          role="button"
          tabIndex={0}
          aria-expanded={isExpanded}
          aria-label={`${label} — ${fullName}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => {
            setIsHovered(false);
            setIsPinned(false);
          }}
          onClick={handleTogglePin}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              handleTogglePin();
            }
          }}
          className="group relative inline-flex items-baseline text-5xl sm:text-6xl lg:text-7xl text-[#DC2626] leading-[1.04] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded-sm"
        >
          {letters.map((char, index) => (
            <motion.span
              key={`${char}-${index}`}
              animate={{
                y: isExpanded ? -3 : 0,
                scale: isExpanded ? 1.04 : 1,
              }}
              transition={{
                type: 'spring',
                stiffness: 420,
                damping: 22,
                delay: isExpanded ? index * 0.028 : 0,
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}

          {/* Subtle interactive bottom track that illuminates on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[2px] overflow-hidden rounded-full bg-[#DC2626]/25"
          >
            <motion.span
              initial={false}
              animate={{
                scaleX: isExpanded ? 1 : 0.28,
                opacity: isExpanded ? 1 : 0.65,
              }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className="block h-full w-full origin-left bg-[#DC2626]"
            />
          </span>
        </span>

        {/* Desktop floating flag-waving reveal beside EESTEC (zero vertical layout shift) */}
        <AnimatePresence>
          {isExpanded && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-none hidden md:flex items-center absolute left-full top-1/2 -translate-y-1/2 ml-3 z-20"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="h-[2px] w-6 shrink-0 origin-left bg-[#DC2626]"
              />
              <motion.span
                initial={{ opacity: 0, x: -10, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -8, scale: 0.97 }}
                transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
              >
                <WavingBanner className="w-max max-w-[340px] lg:max-w-[440px] px-3.5 py-2" />
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      {/* Mobile / small screen flag-waving reveal directly beneath EESTEC */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.span
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            className="block md:hidden overflow-hidden py-1"
          >
            <span className="inline-block">
              <WavingBanner className="px-3 py-2 shadow-md" />
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
