export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FADE_UP_INITIAL = { opacity: 0, y: 12 } as const;
export const FADE_UP_ANIMATE = { opacity: 1, y: 0 } as const;
export const VIEWPORT_ONCE = { once: true, amount: 0.25 } as const;
