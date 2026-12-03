import { useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';

interface UseHideOnScrollOptions {
  disabled?: boolean;
  thresholdY?: number;
  hideDelta?: number;
  showDelta?: number;
}

export function useHideOnScroll({
  disabled = false,
  thresholdY = 80,
  hideDelta = 6,
  showDelta = -4,
}: UseHideOnScrollOptions = {}) {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const delta = latest - previous;

    if (disabled) {
      setHidden(false);
      return;
    }

    if (delta > hideDelta && latest > thresholdY) {
      setHidden(true);
    } else if (delta < showDelta || latest <= thresholdY) {
      setHidden(false);
    }
  });

  return { hidden, setHidden };
}
