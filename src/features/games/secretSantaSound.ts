let santaAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) return null;

  if (!santaAudioCtx) {
    santaAudioCtx = new AudioCtx();
  }

  if (santaAudioCtx.state === 'suspended') {
    santaAudioCtx.resume().catch(() => {});
  }

  return santaAudioCtx;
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
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Gracefully ignore audio errors when autoplay is blocked
  }
}

export function playGiftCorrectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(587.33, 0.1, 0.055, 'triangle', 0, 783.99);
  playTone(880, 0.16, 0.05, 'sine', 0.065);
}

export function playGiftWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(230, 0.14, 0.055, 'sawtooth', 0, 155);
}

export function playLevelClearSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.2, 0.055, 'triangle', idx * 0.075);
  });
}

export function playSantaGameOverSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [392, 349.23, 311.13, 261.63];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.18, 0.05, 'triangle', idx * 0.095);
  });
}
