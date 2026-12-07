import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  minYRatio: number;
  radius: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

function createStar(width: number, height: number): Star {
  // Keep top hero sparser while filling the entire lower void evenly
  const heroBandRatio = Math.min(0.45, 680 / Math.max(1, height));
  const inHeroBand = Math.random() < heroBandRatio * 0.55;
  const depthSample = inHeroBand
    ? Math.random() * heroBandRatio
    : heroBandRatio + Math.random() * (1 - heroBandRatio);
  const minYRatio = inHeroBand ? 0 : Math.max(0, heroBandRatio * 0.6);
  const speedScale = 0.2 + Math.random() * 0.72;

  return {
    x: Math.random() * width,
    y: depthSample * height,
    minYRatio,
    radius: 0.45 + Math.random() * 1.4,
    vx: (Math.random() - 0.4) * 3.5 * speedScale,
    vy: (2 + Math.random() * 6.5) * speedScale,
    baseAlpha: 0.38 + Math.random() * 0.62,
    twinkleSpeed: 0.8 + Math.random() * 2.4,
    twinklePhase: Math.random() * Math.PI * 2,
  };
}

function createShootingStar(width: number, height: number): ShootingStar {
  const startFromLeft = Math.random() < 0.82;
  const x = startFromLeft
    ? Math.random() * width * 0.78
    : width * (0.28 + Math.random() * 0.72);
  const skyMaxY = Math.min(height * 0.46, 620);
  const y = Math.random() * skyMaxY;
  const speed = 350 + Math.random() * 250;
  const angle = startFromLeft
    ? Math.PI * (0.12 + Math.random() * 0.14)
    : Math.PI * (0.74 + Math.random() * 0.14);

  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: 85 + Math.random() * 105,
    life: 0,
    maxLife: 0.65 + Math.random() * 0.5,
  };
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    let isDark = document.documentElement.classList.contains('dark');
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let nextMeteorDelay = 0.35;
    let animationFrameId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = nextWidth;
      height = nextHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(
        420,
        Math.max(140, Math.floor((width * height) / 6200)),
      );

      if (stars.length === 0) {
        stars = Array.from({ length: targetCount }, () =>
          createStar(width, height),
        );
      } else if (stars.length < targetCount) {
        while (stars.length < targetCount) {
          stars.push(createStar(width, height));
        }
      } else if (stars.length > targetCount) {
        stars.length = targetCount;
      }
    };

    const drawFrame = (timeSec: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];

        if (dt > 0) {
          star.x += star.vx * dt;
          star.y += star.vy * dt;

          if (star.y > height + 8) {
            star.y = star.minYRatio * height - 4;
            star.x = Math.random() * width;
          }
          if (star.x > width + 8) {
            star.x = -8;
          } else if (star.x < -8) {
            star.x = width + 8;
          }
        }

        const voidRampHeight = Math.min(Math.max(1, height), 1050);
        const yRatio = Math.max(0, Math.min(1, star.y / voidRampHeight));
        // Subtle and faint in the upper hero, growing progressively brighter into the lower void
        const depthIntensity = 0.16 + 0.84 * Math.pow(yRatio, 1.35);

        const twinkle =
          0.58 +
          0.42 * Math.sin(timeSec * star.twinkleSpeed + star.twinklePhase);
        const alpha =
          star.baseAlpha * twinkle * depthIntensity * (isDark ? 1 : 0.36);

        if (alpha <= 0.01) continue;

        const effectiveRadius = star.radius * (0.78 + 0.32 * yRatio);
        const color = isDark
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(24, 24, 27, ${alpha * 0.85})`;

        if (effectiveRadius > 1.3 && yRatio > 0.45) {
          const glow = ctx.createRadialGradient(
            star.x,
            star.y,
            0,
            star.x,
            star.y,
            effectiveRadius * 3.4,
          );
          glow.addColorStop(0, color);
          glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(star.x, star.y, effectiveRadius * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, effectiveRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (dt > 0) {
        nextMeteorDelay -= dt;
        if (nextMeteorDelay <= 0 && shootingStars.length < 5) {
          shootingStars.push(createShootingStar(width, height));
          nextMeteorDelay = 0.65 + Math.random() * 0.95;
        }
      }

      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const meteor = shootingStars[i];
        meteor.life += dt;
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;

        const progress = meteor.life / meteor.maxLife;
        if (progress >= 1) {
          shootingStars.splice(i, 1);
          continue;
        }

        const fade = Math.sin(progress * Math.PI);
        const speed = Math.hypot(meteor.vx, meteor.vy) || 1;
        const tailX = meteor.x - (meteor.vx / speed) * meteor.length;
        const tailY = meteor.y - (meteor.vy / speed) * meteor.length;

        const headAlpha = fade * (isDark ? 0.94 : 0.5);
        const grad = ctx.createLinearGradient(
          meteor.x,
          meteor.y,
          tailX,
          tailY,
        );
        grad.addColorStop(
          0,
          isDark
            ? `rgba(255, 255, 255, ${headAlpha})`
            : `rgba(24, 24, 27, ${headAlpha})`,
        );
        grad.addColorStop(
          1,
          isDark ? 'rgba(255, 255, 255, 0)' : 'rgba(24, 24, 27, 0)',
        );

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${headAlpha})`
          : `rgba(24, 24, 27, ${headAlpha})`;
        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, 1.45, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      drawFrame(now / 1000, dt);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const startOrStatic = () => {
      window.cancelAnimationFrame(animationFrameId);
      if (reducedMotionQuery.matches) {
        shootingStars = [];
        drawFrame(0, 0);
      } else {
        lastTime = performance.now();
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    startOrStatic();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotionQuery.matches) {
        drawFrame(0, 0);
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (reducedMotionQuery.matches) {
        drawFrame(0, 0);
      }
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    reducedMotionQuery.addEventListener('change', startOrStatic);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      reducedMotionQuery.removeEventListener('change', startOrStatic);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full select-none"
    />
  );
}
