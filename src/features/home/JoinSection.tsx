import { motion } from 'motion/react';
import { JoinSurveyCard } from '../../components/ui';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';

interface JoinSectionProps {
  kicker: string;
  title: string;
  description: string;
  expandCta: string;
  collapseCta: string;
  embedNote: string;
  openExternalLabel: string;
  loadingLabel: string;
  iframeTitle: string;
}

export function JoinSection(props: JoinSectionProps) {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-16 sm:pt-8 sm:pb-24">
      <motion.div
        initial={FADE_UP_INITIAL}
        whileInView={FADE_UP_ANIMATE}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      >
        <JoinSurveyCard panelId="home-membership-survey" {...props} />
      </motion.div>
    </section>
  );
}
