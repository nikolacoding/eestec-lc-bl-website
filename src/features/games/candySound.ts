let candyAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) return null;

  if (!candyAudioCtx) {
    candyAudioCtx = new AudioCtx();
  }

  if (candyAudioCtx.state === 'suspended') {
    candyAudioCtx.resume().catch(() => {});
  }

  return candyAudioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  volume: number,
  type: OscillatorType = 'sine',
  delaySec = 0,
  endFrequency?: number,
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (endFrequency !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        endFrequency,
        now + durationSec,
      );
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Gracefully ignore audio errors if autoplay is blocked
  }
}

export function playDropCandySound(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0.09, 0.045, 'sine', 0, 290);
}

export function playCatchCandySound(enabled: boolean, streak: number) {
  if (!enabled) return;
  const boost = Math.min(streak, 8) * 24;
  playTone(560 + boost, 0.09, 0.055, 'triangle', 0, 740 + boost);
  playTone(780 + boost, 0.14, 0.05, 'triangle', 0.06, 980 + boost);
}

export function playMissCandySound(enabled: boolean) {
  if (!enabled) return;
  playTone(190, 0.08, 0.035, 'triangle', 0, 130);
}

export function playEmptyPassPenaltySound(enabled: boolean) {
  if (!enabled) return;
  playTone(250, 0.12, 0.05, 'sawtooth', 0, 175);
}

export function playGameOverSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [392, 349.23, 311.13, 261.63];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.18, 0.045, 'triangle', idx * 0.1);
  });
}
