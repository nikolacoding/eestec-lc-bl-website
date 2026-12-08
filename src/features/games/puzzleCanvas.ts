import { MEDIA_ASSETS } from '../../config';
import { Theme } from '../../types';

export type PuzzleGridSize = 2 | 3 | 4;

export interface SlicedPuzzleAssets {
  previewUrl: string;
  tileUrls: string[];
}

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 720;

const imageCache = new Map<string, Promise<HTMLImageElement>>();
const sliceCache = new Map<string, SlicedPuzzleAssets>();

function loadLogoImage(src: string): Promise<HTMLImageElement> {
  const cached = imageCache.get(src);
  if (cached) return cached;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load logo asset: ${src}`));
    img.src = src;
  });

  imageCache.set(src, promise);
  return promise;
}

function drawPosterBackdrop(
  ctx: CanvasRenderingContext2D,
  isDark: boolean,
) {
  // Base canvas fill
  const bgGradient = ctx.createRadialGradient(
    CANVAS_WIDTH * 0.5,
    CANVAS_HEIGHT * 0.48,
    40,
    CANVAS_WIDTH * 0.5,
    CANVAS_HEIGHT * 0.5,
    CANVAS_WIDTH * 0.68,
  );

  if (isDark) {
    bgGradient.addColorStop(0, '#1B1417');
    bgGradient.addColorStop(0.55, '#121216');
    bgGradient.addColorStop(1, '#0B0B0E');
  } else {
    bgGradient.addColorStop(0, '#FFFFFF');
    bgGradient.addColorStop(0.65, '#FAFAFB');
    bgGradient.addColorStop(1, '#F1F1F4');
  }

  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle architectural grid so edges and transitions align crisply
  ctx.strokeStyle = isDark
    ? 'rgba(255, 255, 255, 0.045)'
    : 'rgba(10, 10, 11, 0.045)';
  ctx.lineWidth = 1;
  const gridStep = 60;

  ctx.beginPath();
  for (let x = gridStep; x < CANVAS_WIDTH; x += gridStep) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, CANVAS_HEIGHT);
  }
  for (let y = gridStep; y < CANVAS_HEIGHT; y += gridStep) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(CANVAS_WIDTH, y + 0.5);
  }
  ctx.stroke();

  // Subtle inner poster frame (gives unique perimeter orientation cues per edge)
  const inset = 28;
  ctx.strokeStyle = isDark
    ? 'rgba(255, 255, 255, 0.11)'
    : 'rgba(10, 10, 11, 0.11)';
  ctx.lineWidth = 2;
  ctx.strokeRect(
    inset,
    inset,
    CANVAS_WIDTH - inset * 2,
    CANVAS_HEIGHT - inset * 2,
  );

  // Distinct crimson registration corner accents (top-left & bottom-right)
  const cornerLen = 44;
  ctx.strokeStyle = isDark
    ? 'rgba(239, 68, 68, 0.72)'
    : 'rgba(220, 38, 38, 0.78)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'square';

  // Top-left L-bracket
  ctx.beginPath();
  ctx.moveTo(inset, inset + cornerLen);
  ctx.lineTo(inset, inset);
  ctx.lineTo(inset + cornerLen, inset);
  ctx.stroke();

  // Bottom-right L-bracket
  ctx.beginPath();
  ctx.moveTo(CANVAS_WIDTH - inset - cornerLen, CANVAS_HEIGHT - inset);
  ctx.lineTo(CANVAS_WIDTH - inset, CANVAS_HEIGHT - inset);
  ctx.lineTo(CANVAS_WIDTH - inset, CANVAS_HEIGHT - inset - cornerLen);
  ctx.stroke();

  // Subtle neutral registration brackets in the opposite two corners
  ctx.strokeStyle = isDark
    ? 'rgba(255, 255, 255, 0.28)'
    : 'rgba(10, 10, 11, 0.24)';
  ctx.lineWidth = 3;

  // Top-right bracket
  ctx.beginPath();
  ctx.moveTo(CANVAS_WIDTH - inset - 30, inset);
  ctx.lineTo(CANVAS_WIDTH - inset, inset);
  ctx.lineTo(CANVAS_WIDTH - inset, inset + 30);
  ctx.stroke();

  // Bottom-left bracket
  ctx.beginPath();
  ctx.moveTo(inset, CANVAS_HEIGHT - inset - 30);
  ctx.lineTo(inset, CANVAS_HEIGHT - inset);
  ctx.lineTo(inset + 30, CANVAS_HEIGHT - inset);
  ctx.stroke();
}

export async function generateSlicedLogoPuzzle(
  gridSize: PuzzleGridSize,
  theme: Theme,
): Promise<SlicedPuzzleAssets> {
  const cacheKey = `${theme}-${gridSize}`;
  const cached = sliceCache.get(cacheKey);
  if (cached) return cached;

  const isDark = theme === 'dark';
  const logoSrc = isDark ? MEDIA_ASSETS.logoWhite : MEDIA_ASSETS.logoRed;
  const img = await loadLogoImage(logoSrc);

  const masterCanvas = document.createElement('canvas');
  masterCanvas.width = CANVAS_WIDTH;
  masterCanvas.height = CANVAS_HEIGHT;
  const ctx = masterCanvas.getContext('2d');

  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context');
  }

  drawPosterBackdrop(ctx, isDark);

  // Scale EESTEC LC Banja Luka logo crisply to fill ~82% of poster area
  const maxLogoW = CANVAS_WIDTH * 0.82;
  const maxLogoH = CANVAS_HEIGHT * 0.8;
  const scale = Math.min(maxLogoW / img.naturalWidth, maxLogoH / img.naturalHeight);
  const drawW = Math.round(img.naturalWidth * scale);
  const drawH = Math.round(img.naturalHeight * scale);
  const drawX = Math.round((CANVAS_WIDTH - drawW) / 2);
  const drawY = Math.round((CANVAS_HEIGHT - drawH) / 2);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, drawX, drawY, drawW, drawH);

  const previewUrl = masterCanvas.toDataURL('image/png');

  const tileW = CANVAS_WIDTH / gridSize;
  const tileH = CANVAS_HEIGHT / gridSize;
  const tileCanvas = document.createElement('canvas');
  tileCanvas.width = tileW;
  tileCanvas.height = tileH;
  const tileCtx = tileCanvas.getContext('2d');

  if (!tileCtx) {
    throw new Error('Could not initialize tile 2D canvas context');
  }

  const tileUrls: string[] = [];
  for (let row = 0; row < gridSize; row += 1) {
    for (let col = 0; col < gridSize; col += 1) {
      tileCtx.clearRect(0, 0, tileW, tileH);
      tileCtx.drawImage(
        masterCanvas,
        col * tileW,
        row * tileH,
        tileW,
        tileH,
        0,
        0,
        tileW,
        tileH,
      );
      tileUrls.push(tileCanvas.toDataURL('image/png'));
    }
  }

  const result: SlicedPuzzleAssets = { previewUrl, tileUrls };
  sliceCache.set(cacheKey, result);
  return result;
}

export function createShuffledOrder(tileCount: number): number[] {
  const order = Array.from({ length: tileCount }, (_, i) => i);
  const maxFixedAllowed = tileCount <= 4 ? 0 : Math.floor(tileCount * 0.15);

  for (let attempt = 0; attempt < 25; attempt += 1) {
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }

    let fixedCount = 0;
    for (let i = 0; i < order.length; i += 1) {
      if (order[i] === i) fixedCount += 1;
    }

    if (fixedCount <= maxFixedAllowed && fixedCount < tileCount) {
      return [...order];
    }
  }

  // Deterministic fallback derangement (cyclic shift by 1)
  return order.map((_, i) => (i + 1) % tileCount);
}
