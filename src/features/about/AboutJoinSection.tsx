import { motion } from 'motion/react';
import { JoinSurveyCard } from '../../components/ui';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';

interface AboutJoinSectionProps {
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

export function AboutJoinSection(props: AboutJoinSectionProps) {
  return (
    <motion.section
      initial={FADE_UP_INITIAL}
      whileInView={FADE_UP_ANIMATE}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="mt-16 sm:mt-20 pt-14 sm:pt-16 border-t border-black/10 dark:border-white/10"
    >
      <JoinSurveyCard panelId="about-membership-survey" {...props} />
    </motion.section>
  );
}
