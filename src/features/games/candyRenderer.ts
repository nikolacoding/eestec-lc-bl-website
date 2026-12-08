import { MEDIA_ASSETS } from '../../config';
import { Theme } from '../../types';

export const WORLD_W = 900;
export const WORLD_H = 520;
export const GROUND_Y = 434;
export const PLANE_BASE_Y = 80;

export type CandyVariant = 'wrapper' | 'mint' | 'drop';
export type ChildGender = 'male' | 'female';
export type ShirtVariant = 'red' | 'white' | 'black';
export type ShirtPrint = 'none' | 'eestec' | 'BL_CYR' | 'BL_LAT';

export interface FallingCandy {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  color: string;
  accent: string;
  variant: CandyVariant;
}

export interface WaitingChild {
  id: number;
  x: number;
  scale: number;
  spawnProgress: number;
  gender: ChildGender;
  skinTone: string;
  shirtVariant: ShirtVariant;
  shirtPrint: ShirtPrint;
  hasHeart: boolean;
  hairColor: string;
  phase: number;
  state: 'WAITING' | 'CAUGHT';
  caughtTimer: number;
}

const SHIRT_HEX: Record<ShirtVariant, string> = {
  red: '#DC2626',
  white: '#FFFFFF',
  black: '#18181B',
};

const shirtLogoImages: Partial<Record<'red' | 'white', HTMLImageElement>> = {};

function getShirtLogoImage(variant: 'red' | 'white'): HTMLImageElement | null {
  if (typeof window === 'undefined') return null;
  let img = shirtLogoImages[variant];
  if (!img) {
    img = new Image();
    img.src = variant === 'red' ? MEDIA_ASSETS.logoRed : MEDIA_ASSETS.logoWhite;
    shirtLogoImages[variant] = img;
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

if (typeof window !== 'undefined') {
  getShirtLogoImage('red');
  getShirtLogoImage('white');
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  gravity: number;
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

export interface Cloud {
  x: number;
  y: number;
  scale: number;
  speed: number;
}

export interface PlaneEntity {
  x: number;
  y: number;
  dir: 1 | -1;
  speed: number;
  propAngle: number;
  hatchTimer: number;
  bobPhase: number;
}

export interface MouthTarget {
  x: number;
  y: number;
  rx: number;
  ry: number;
}

export function getChildMouthTarget(child: WaitingChild): MouthTarget {
  const s = child.scale * Math.min(1, child.spawnProgress);
  const footY = GROUND_Y + 10;
  return {
    x: child.x,
    y: footY - 65 * s,
    rx: 19 * s + 6,
    ry: 16 * s + 6,
  };
}

export interface SceneRenderState {
  plane: PlaneEntity;
  children: WaitingChild[];
  candies: FallingCandy[];
  particles: Particle[];
  floatingTexts: FloatingText[];
  clouds: Cloud[];
  elapsed: number;
  candiesCount: number;
  candyPulse: number;
  isPlaying: boolean;
}

export function renderCandyScene(
  ctx: CanvasRenderingContext2D,
  state: SceneRenderState,
  theme: Theme,
) {
  const isDark = theme === 'dark';

  drawSkyAndBackdrop(ctx, state.clouds, state.elapsed, isDark);
  drawHillsAndGround(ctx, isDark);

  // Draw children on the ground
  for (let i = 0; i < state.children.length; i += 1) {
    drawChild(ctx, state.children[i], state.plane.x, state.elapsed, isDark);
  }

  // Draw bold '(count) × [candy icon]' counter directly below the children
  drawCandyCounterBadge(
    ctx,
    state.candiesCount,
    state.candyPulse,
    state.isPlaying,
    isDark,
  );

  // Draw falling candies
  for (let i = 0; i < state.candies.length; i += 1) {
    drawCandy(ctx, state.candies[i]);
  }

  // Draw airplane
  drawPlane(ctx, state.plane, isDark);

  // Draw particles
  for (let i = 0; i < state.particles.length; i += 1) {
    const p = state.particles[i];
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw floating score / penalty popups
  for (let i = 0; i < state.floatingTexts.length; i += 1) {
    const ft = state.floatingTexts[i];
    const progress = 1 - ft.life / ft.maxLife;
    const alpha = progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `700 ${Math.round(18 * ft.scale)}px ui-sans-serif, system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = isDark ? 'rgba(9, 9, 11, 0.85)' : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }
}

function drawSkyAndBackdrop(
  ctx: CanvasRenderingContext2D,
  clouds: Cloud[],
  elapsed: number,
  isDark: boolean,
) {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  if (isDark) {
    skyGrad.addColorStop(0, '#0C1222');
    skyGrad.addColorStop(0.55, '#162038');
    skyGrad.addColorStop(1, '#1E293B');
  } else {
    skyGrad.addColorStop(0, '#BAE6FD');
    skyGrad.addColorStop(0.62, '#E0F2FE');
    skyGrad.addColorStop(1, '#F8FAFC');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // Sun or Moon + subtle stars
  if (isDark) {
    // Twinkling stars
    const stars = [
      [85, 42, 1.5],
      [175, 76, 1.2],
      [285, 34, 1.7],
      [410, 58, 1.3],
      [535, 38, 1.6],
      [645, 68, 1.2],
      [755, 44, 1.5],
      [838, 86, 1.3],
      [130, 128, 1.1],
      [690, 122, 1.2],
    ];
    for (let i = 0; i < stars.length; i += 1) {
      const [sx, sy, sr] = stars[i];
      const twinkle = 0.4 + 0.45 * Math.sin(elapsed * 2.1 + i * 1.7);
      ctx.fillStyle = `rgba(226, 232, 240, ${twinkle})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft glowing crescent moon
    ctx.save();
    ctx.fillStyle = 'rgba(254, 243, 199, 0.12)';
    ctx.beginPath();
    ctx.arc(792, 68, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.arc(792, 68, 19, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0F182C';
    ctx.beginPath();
    ctx.arc(800, 63, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Warm soft sun
    ctx.save();
    ctx.fillStyle = 'rgba(253, 224, 71, 0.24)';
    ctx.beginPath();
    ctx.arc(792, 68, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(792, 68, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Drifting clouds
  for (let i = 0; i < clouds.length; i += 1) {
    const c = clouds[i];
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.fillStyle = isDark
      ? 'rgba(148, 163, 184, 0.14)'
      : 'rgba(255, 255, 255, 0.82)';
    ctx.beginPath();
    ctx.arc(-22, 4, 15, 0, Math.PI * 2);
    ctx.arc(0, -4, 20, 0, Math.PI * 2);
    ctx.arc(24, 3, 16, 0, Math.PI * 2);
    ctx.arc(4, 10, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawHillsAndGround(ctx: CanvasRenderingContext2D, isDark: boolean) {
  // Distant rolling hills (subtle Banja Luka valley feel)
  ctx.fillStyle = isDark ? '#14292B' : '#BBF7D0';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  ctx.quadraticCurveTo(165, GROUND_Y - 76, 355, GROUND_Y - 22);
  ctx.quadraticCurveTo(560, GROUND_Y - 90, 765, GROUND_Y - 28);
  ctx.quadraticCurveTo(845, GROUND_Y - 52, WORLD_W, GROUND_Y - 14);
  ctx.lineTo(WORLD_W, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Midground hills
  ctx.fillStyle = isDark ? '#183733' : '#86EFAC';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  ctx.quadraticCurveTo(220, GROUND_Y - 40, 445, GROUND_Y - 10);
  ctx.quadraticCurveTo(680, GROUND_Y - 46, WORLD_W, GROUND_Y - 8);
  ctx.lineTo(WORLD_W, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Foreground grassy meadow
  const grassGrad = ctx.createLinearGradient(0, GROUND_Y, 0, WORLD_H);
  if (isDark) {
    grassGrad.addColorStop(0, '#166534');
    grassGrad.addColorStop(0.28, '#14532D');
    grassGrad.addColorStop(1, '#0D3B20');
  } else {
    grassGrad.addColorStop(0, '#4ADE80');
    grassGrad.addColorStop(0.26, '#22C55E');
    grassGrad.addColorStop(1, '#15803D');
  }
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, GROUND_Y, WORLD_W, WORLD_H - GROUND_Y);

  // Subtle top grass rim highlight
  ctx.fillStyle = isDark
    ? 'rgba(74, 222, 128, 0.28)'
    : 'rgba(255, 255, 255, 0.35)';
  ctx.fillRect(0, GROUND_Y, WORLD_W, 3);
}

function drawPlane(
  ctx: CanvasRenderingContext2D,
  plane: PlaneEntity,
  isDark: boolean,
) {
  ctx.save();
  ctx.translate(plane.x, plane.y);
  ctx.scale(plane.dir, 1);

  // Slight nose-up cruise pitch
  const pitch = Math.sin(plane.bobPhase * 1.4) * 0.035;
  ctx.rotate(pitch);

  // Subtle headlight cone in dark mode for crisp readability
  if (isDark) {
    const beam = ctx.createLinearGradient(40, 0, 120, 14);
    beam.addColorStop(0, 'rgba(254, 240, 138, 0.24)');
    beam.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(42, -2);
    ctx.lineTo(118, -14);
    ctx.lineTo(118, 22);
    ctx.lineTo(42, 6);
    ctx.closePath();
    ctx.fill();
  }

  // Belly candy hatch (opens briefly on drop)
  const hatchOpen = plane.hatchTimer > 0;
  ctx.fillStyle = hatchOpen ? '#DC2626' : '#94A3B8';
  ctx.beginPath();
  ctx.roundRect(-8, 11, 16, hatchOpen ? 6 : 3, 2);
  ctx.fill();

  // Rear stabilizer / tail fin (EESTEC red)
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(-44, 2);
  ctx.lineTo(-54, -20);
  ctx.lineTo(-37, -20);
  ctx.lineTo(-27, -2);
  ctx.closePath();
  ctx.fill();

  // Fuselage main body (clean white/pearl with crisp outline)
  ctx.fillStyle = isDark ? '#F8FAFC' : '#FFFFFF';
  ctx.strokeStyle = isDark ? 'rgba(15, 23, 42, 0.7)' : 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-45, 2);
  ctx.quadraticCurveTo(-24, -14, 18, -12);
  ctx.quadraticCurveTo(42, -10, 45, 1);
  ctx.quadraticCurveTo(42, 12, 14, 13);
  ctx.quadraticCurveTo(-22, 13, -45, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // EESTEC red racing stripe along fuselage
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(-40, 2);
  ctx.lineTo(39, -1);
  ctx.lineTo(39, 4);
  ctx.lineTo(-40, 5);
  ctx.closePath();
  ctx.fill();

  // Cockpit canopy glass
  ctx.fillStyle = isDark ? '#38BDF8' : '#0EA5E9';
  ctx.beginPath();
  ctx.moveTo(4, -10);
  ctx.quadraticCurveTo(18, -19, 27, -9);
  ctx.closePath();
  ctx.fill();

  // Cockpit highlight glint
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.beginPath();
  ctx.ellipse(15, -12, 5, 1.8, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Wing (crimson with subtle depth)
  ctx.fillStyle = '#B91C1C';
  ctx.beginPath();
  ctx.roundRect(-14, 2, 28, 7, 3.5);
  ctx.fill();

  // Nose spinner cone
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.arc(45, 1, 5.2, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.fill();

  // Spinning propeller blades
  const bladeH = 11 + Math.abs(Math.sin(plane.propAngle)) * 8;
  ctx.fillStyle = isDark ? 'rgba(226, 232, 240, 0.85)' : 'rgba(39, 39, 42, 0.78)';
  ctx.beginPath();
  ctx.ellipse(49.5, 1, 2.2, bladeH, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawCandy(ctx: CanvasRenderingContext2D, candy: FallingCandy) {
  ctx.save();
  ctx.translate(candy.x, candy.y);
  ctx.rotate(candy.rotation);

  if (candy.variant === 'wrapper') {
    // Twisted wrapper ends
    ctx.fillStyle = candy.accent;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(-17, -6);
    ctx.lineTo(-16, 6);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.lineTo(17, -6);
    ctx.lineTo(16, 6);
    ctx.closePath();
    ctx.fill();

    // Candy oval body
    ctx.fillStyle = candy.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 10.5, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Diagonal stripe
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-4, -6);
    ctx.lineTo(4, 6);
    ctx.stroke();

    // Glossy highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-2.5, -2.5, 4, 1.8, -0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (candy.variant === 'mint') {
    // Classic swirled round peppermint
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = candy.color;
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.arc(0, 0, 6.5, a, a + 0.85);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(0,0,0,0.12)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Bright fruit gumdrop / bonbon
    ctx.fillStyle = candy.color;
    ctx.beginPath();
    ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, -Math.PI * 0.85, -Math.PI * 0.25);
    ctx.stroke();
  }

  ctx.restore();
}

function drawTinyHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  const topCurveH = size * 0.32;
  ctx.moveTo(0, size * 0.45);
  ctx.bezierCurveTo(
    -size * 0.58,
    size * 0.08,
    -size * 0.58,
    -size * 0.44,
    -size * 0.24,
    -size * 0.44,
  );
  ctx.bezierCurveTo(
    -size * 0.06,
    -size * 0.44,
    0,
    -size * 0.22,
    0,
    -topCurveH * 0.35,
  );
  ctx.bezierCurveTo(
    0,
    -size * 0.22,
    size * 0.06,
    -size * 0.44,
    size * 0.24,
    -size * 0.44,
  );
  ctx.bezierCurveTo(
    size * 0.58,
    -size * 0.44,
    size * 0.58,
    size * 0.08,
    0,
    size * 0.45,
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawShirtGraphic(
  ctx: CanvasRenderingContext2D,
  child: WaitingChild,
) {
  if (child.shirtPrint === 'none') return;

  const isWhiteShirt = child.shirtVariant === 'white';
  const inkColor = isWhiteShirt ? '#DC2626' : '#FFFFFF';
  const chestCenterY = -31.5;

  ctx.save();

  if (child.shirtPrint === 'eestec') {
    const logoImg = getShirtLogoImage(isWhiteShirt ? 'red' : 'white');
    if (logoImg) {
      const maxW = 28;
      const maxH = 17;
      const ratio = Math.min(
        maxW / logoImg.naturalWidth,
        maxH / logoImg.naturalHeight,
      );
      const drawW = logoImg.naturalWidth * ratio;
      const drawH = logoImg.naturalHeight * ratio;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        logoImg,
        -drawW / 2,
        chestCenterY - drawH / 2,
        drawW,
        drawH,
      );
    } else {
      ctx.fillStyle = inkColor;
      ctx.font =
        '800 7.5px ui-sans-serif, system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('eestec', 0, chestCenterY);
    }
    ctx.restore();
    return;
  }

  const label = child.shirtPrint === 'BL_CYR' ? 'БЛ' : 'BL';
  ctx.fillStyle = inkColor;
  ctx.textBaseline = 'middle';

  if (child.hasHeart) {
    ctx.font =
      '800 10.5px ui-sans-serif, system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    const textW = ctx.measureText(label).width;
    const gap = 2.4;
    const heartSize = 7.6;
    const totalW = textW + gap + heartSize;
    const startX = -totalW / 2;

    ctx.fillText(label, startX, chestCenterY + 0.5);
    drawTinyHeart(
      ctx,
      startX + textW + gap + heartSize / 2,
      chestCenterY,
      heartSize,
      inkColor,
    );
  } else {
    ctx.font =
      '800 12.5px ui-sans-serif, system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, 0, chestCenterY + 0.5);
  }

  ctx.restore();
}

function drawChild(
  ctx: CanvasRenderingContext2D,
  child: WaitingChild,
  planeX: number,
  elapsed: number,
  isDark: boolean,
) {
  const easePop = Math.min(1, child.spawnProgress);
  const s = child.scale * easePop;
  if (s <= 0.05) return;

  const isCaught = child.state === 'CAUGHT';
  const jumpOffset = isCaught
    ? Math.sin((1 - child.caughtTimer / 0.62) * Math.PI) * 18 * s
    : Math.abs(Math.sin(elapsed * 3.1 + child.phase)) * 2.5 * s;

  const footY = GROUND_Y + 10;
  const headY = -67;
  const shirtHex = SHIRT_HEX[child.shirtVariant];
  const isWhiteShirt = child.shirtVariant === 'white';

  ctx.save();
  ctx.translate(child.x, footY);

  // Soft ground contact shadow
  ctx.fillStyle = isDark ? 'rgba(0, 0, 0, 0.35)' : 'rgba(15, 23, 42, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 20 * s, 5 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -jumpOffset);
  ctx.scale(s, s);

  // Female long back hair layer (drawn behind shoulders and torso so shirt stays clear)
  if (child.gender === 'female') {
    ctx.fillStyle = child.hairColor;
    ctx.beginPath();
    ctx.moveTo(-21, headY - 8);
    ctx.quadraticCurveTo(-26, headY + 12, -22, -35);
    ctx.quadraticCurveTo(-18, -30, -12, -33);
    ctx.lineTo(12, -33);
    ctx.quadraticCurveTo(18, -30, 22, -35);
    ctx.quadraticCurveTo(26, headY + 12, 21, headY - 6);
    ctx.arc(0, headY - 2, 22, 0, Math.PI, true);
    ctx.closePath();
    ctx.fill();
  }

  // Legs (uniform build for all children)
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, -22);
  ctx.lineTo(-9, -4);
  ctx.moveTo(8, -22);
  ctx.lineTo(9, -4);
  ctx.stroke();

  // Shoes
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.ellipse(-10, -2, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.ellipse(10, -2, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eager raised waving arms (same build & proportions)
  const wave = Math.sin(elapsed * (isCaught ? 14 : 5.2) + child.phase) * 0.22;
  ctx.lineCap = 'round';

  // Left arm raised up
  ctx.save();
  ctx.translate(-15.5, -40);
  ctx.rotate(-0.65 + wave);
  if (isWhiteShirt) {
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.lineWidth = 8.0;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-11, -15);
    ctx.stroke();
  }
  ctx.strokeStyle = shirtHex;
  ctx.lineWidth = 6.2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-11, -15);
  ctx.stroke();
  ctx.fillStyle = child.skinTone;
  ctx.beginPath();
  ctx.arc(-12, -17, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right arm raised up
  ctx.save();
  ctx.translate(15.5, -40);
  ctx.rotate(0.65 - wave);
  if (isWhiteShirt) {
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.lineWidth = 8.0;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(11, -15);
    ctx.stroke();
  }
  ctx.strokeStyle = shirtHex;
  ctx.lineWidth = 6.2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(11, -15);
  ctx.stroke();
  ctx.fillStyle = child.skinTone;
  ctx.beginPath();
  ctx.arc(12, -17, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Torso / T-shirt (uniform build for all children)
  ctx.fillStyle = shirtHex;
  ctx.beginPath();
  ctx.roundRect(-17, -48, 34, 30, 9);
  ctx.fill();

  if (isWhiteShirt) {
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
  } else if (child.shirtVariant === 'black') {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Subtle neckline collar accent
  ctx.fillStyle = isWhiteShirt
    ? 'rgba(220, 38, 38, 0.18)'
    : 'rgba(255, 255, 255, 0.24)';
  ctx.beginPath();
  ctx.arc(0, -47.5, 5.2, 0, Math.PI);
  ctx.fill();

  // Shirt chest graphic (none, EESTEC logo, БЛ, BL + optional heart)
  drawShirtGraphic(ctx, child);

  // Head (tilted upward waiting for candy)
  ctx.fillStyle = child.skinTone;
  ctx.beginPath();
  ctx.arc(0, headY, 21, 0, Math.PI * 2);
  ctx.fill();

  // Subtle cheek blush
  ctx.fillStyle = 'rgba(244, 63, 94, 0.2)';
  ctx.beginPath();
  ctx.arc(-12.5, headY + 3, 3.8, 0, Math.PI * 2);
  ctx.arc(12.5, headY + 3, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Hair: strictly one consistent style for male and one consistent style for female
  ctx.fillStyle = child.hairColor;
  if (child.gender === 'male') {
    // Consistent short neat male haircut
    ctx.beginPath();
    ctx.arc(0, headY - 2, 21.6, Math.PI * 1.07, Math.PI * 1.93);
    ctx.quadraticCurveTo(13, headY - 14.5, 4, headY - 15.5);
    ctx.quadraticCurveTo(-5, headY - 18.5, -13, headY - 14.5);
    ctx.quadraticCurveTo(-18, headY - 13, -21, headY - 6.5);
    ctx.closePath();
    ctx.fill();

    // Subtle neat short side-swept top tuft
    ctx.beginPath();
    ctx.ellipse(-3, headY - 21.5, 7.5, 3.4, -0.18, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Consistent female top crown + soft center-parted framing bangs
    ctx.beginPath();
    ctx.arc(0, headY - 2, 22, Math.PI * 1.02, Math.PI * 1.98);
    ctx.quadraticCurveTo(18, headY - 12, 11, headY - 14.5);
    ctx.quadraticCurveTo(3, headY - 16.5, 0, headY - 19.5);
    ctx.quadraticCurveTo(-3, headY - 16.5, -11, headY - 14.5);
    ctx.quadraticCurveTo(-18, headY - 12, -21.8, headY - 3.5);
    ctx.closePath();
    ctx.fill();
  }

  // Eyes looking UP toward the plane (or happy squinting arcs when caught)
  if (isCaught) {
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-7.5, headY - 7, 4, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7.5, headY - 7, 4, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    // Big joyful grin!
    ctx.fillStyle = '#9F1239';
    ctx.beginPath();
    ctx.arc(0, headY + 2, 10, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-7, headY + 2, 14, 3);
  } else {
    const lookDx = Math.max(-2.2, Math.min(2.2, (planeX - child.x) / 140));
    // White sclera
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-8.5, headY - 9, 4.3, 0, Math.PI * 2);
    ctx.arc(8.5, headY - 9, 4.3, 0, Math.PI * 2);
    ctx.fill();

    // Pupils tracking the plane overhead
    ctx.fillStyle = '#09090B';
    ctx.beginPath();
    ctx.arc(-8.5 + lookDx, headY - 10.6, 2.2, 0, Math.PI * 2);
    ctx.arc(8.5 + lookDx, headY - 10.6, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // WIDE OPEN MOUTH TARGET (super clear and readable!)
    const mouthY = headY + 3.5;
    // Outer lip rim for strong contrast
    ctx.fillStyle = '#7F1D1D';
    ctx.beginPath();
    ctx.ellipse(0, mouthY, 12.2, 10.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Deep mouth interior
    ctx.fillStyle = '#450A0A';
    ctx.beginPath();
    ctx.ellipse(0, mouthY + 0.5, 10.2, 8.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cute pink tongue at bottom of open mouth
    ctx.fillStyle = '#FB7185';
    ctx.beginPath();
    ctx.ellipse(0, mouthY + 5.2, 6.4, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tiny top tooth gleam
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.roundRect(-4.5, mouthY - 7.8, 9, 2.6, 1.2);
    ctx.fill();
  }

  ctx.restore();
}

function drawCandyCounterBadge(
  ctx: CanvasRenderingContext2D,
  candiesCount: number,
  candyPulse: number,
  isPlaying: boolean,
  isDark: boolean,
) {
  const cx = WORLD_W / 2;
  const cy = 486;
  const isLow = isPlaying && candiesCount <= 2;
  const scalePop = 1 + Math.max(0, candyPulse) * 0.12;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scalePop, scalePop);

  const countText = String(candiesCount);
  ctx.font =
    '800 26px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
  const countWidth = ctx.measureText(countText).width;

  ctx.font = '700 20px ui-sans-serif, system-ui, -apple-system, sans-serif';
  const timesWidth = ctx.measureText('×').width;

  const candyIconWidth = 34;
  const gap = 8;
  const padX = 20;
  const contentWidth = countWidth + gap + timesWidth + gap + candyIconWidth;
  const boxW = Math.max(120, contentWidth + padX * 2);
  const boxH = 44;

  // High-contrast grounded container right on the grass directly beneath the children
  ctx.fillStyle = isDark
    ? 'rgba(9, 9, 11, 0.8)'
    : 'rgba(15, 23, 42, 0.78)';
  ctx.strokeStyle = isLow
    ? 'rgba(239, 68, 68, 0.95)'
    : isDark
      ? 'rgba(255, 255, 255, 0.22)'
      : 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = isLow ? 2.4 : 1.6;

  ctx.beginPath();
  ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, 12);
  ctx.fill();
  ctx.stroke();

  const startX = -contentWidth / 2;

  // Number
  ctx.font =
    '800 26px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isLow ? '#FCA5A5' : '#FFFFFF';
  ctx.fillText(countText, startX, 1);

  // Multiplication sign
  ctx.font = '700 20px ui-sans-serif, system-ui, -apple-system, sans-serif';
  ctx.fillStyle = isLow
    ? 'rgba(252, 165, 165, 0.85)'
    : 'rgba(255, 255, 255, 0.75)';
  ctx.fillText('×', startX + countWidth + gap, 1);

  // Crisp wrapped candy icon right beside ×
  const iconCenterX =
    startX + countWidth + gap + timesWidth + gap + candyIconWidth / 2;
  ctx.save();
  ctx.translate(iconCenterX, 0);
  ctx.rotate(-0.22);

  // Twisted wrapper ends
  ctx.fillStyle = '#FCA5A5';
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.lineTo(-17, -6);
  ctx.lineTo(-16, 6);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(17, -6);
  ctx.lineTo(16, 6);
  ctx.closePath();
  ctx.fill();

  // Candy body (EESTEC crimson)
  ctx.fillStyle = '#EF4444';
  ctx.beginPath();
  ctx.ellipse(0, 0, 10.5, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // White stripe
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-4, -6);
  ctx.lineTo(4, 6);
  ctx.stroke();

  // Glossy highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-2.5, -2.5, 4, 1.8, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

