import { useEffect, useRef } from 'react';

interface FireworksProps {
  active?: boolean;
  showAmbientParticles?: boolean;
  showFireworks?: boolean;
  showConfetti?: boolean;
  burstTrigger?: number;
  className?: string;
}

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  width: number;
  height: number;
  color: string;
  alpha: number;
}

const GOLD_PALETTE = [
  '#F9E8B2',
  '#E6C770',
  '#D4AF37',
  '#FFF6DC',
  '#C4962A',
  '#F2D27A',
];

export function Fireworks({
  active = true,
  showAmbientParticles = true,
  showFireworks = false,
  showConfetti = false,
  burstTrigger = 0,
  className = '',
}: FireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const lastBurstRef = useRef<number>(burstTrigger);

  useEffect(() => {
    if (burstTrigger !== lastBurstRef.current) {
      lastBurstRef.current = burstTrigger;
      const canvas = canvasRef.current;
      if (canvas) {
        const w = canvas.width;
        const h = canvas.height;
        // Launch 3 golden firework bursts
        for (let b = 0; b < 3; b++) {
          const cx = w * (0.25 + Math.random() * 0.5);
          const cy = h * (0.2 + Math.random() * 0.35);
          for (let i = 0; i < 42; i++) {
            const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.15;
            const speed = 1.6 + Math.random() * 4.2;
            sparksRef.current.push({
              x: cx,
              y: cy,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              alpha: 1,
              decay: 0.014 + Math.random() * 0.012,
              color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
              size: 1.5 + Math.random() * 2.2,
            });
          }
        }
        // Launch celebratory golden confetti
        for (let c = 0; c < 48; c++) {
          confettiRef.current.push({
            x: w * (0.2 + Math.random() * 0.6),
            y: h * 0.35,
            vx: (Math.random() - 0.5) * 7,
            vy: -3 - Math.random() * 5,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.18,
            width: 5 + Math.random() * 5,
            height: 3 + Math.random() * 4,
            color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
            alpha: 1,
          });
        }
      }
    }
  }, [burstTrigger]);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = width < 640 ? 28 : 48;
    const ambient: AmbientParticle[] = showAmbientParticles
      ? Array.from({ length: particleCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.15 - Math.random() * 0.35,
          size: 0.8 + Math.random() * 2,
          alpha: 0.2 + Math.random() * 0.6,
          twinkleSpeed: 0.015 + Math.random() * 0.025,
          phase: Math.random() * Math.PI * 2,
        }))
      : [];

    let frame = 0;

    const spawnFirework = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.14 + Math.random() * 0.38);
      const count = width < 640 ? 26 : 38;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = 1.3 + Math.random() * 3.4;
        sparksRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.012,
          color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
          size: 1.4 + Math.random() * 2,
        });
      }
    };

    const spawnConfetti = () => {
      confettiRef.current.push({
        x: Math.random() * width,
        y: -12,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 1.2 + Math.random() * 1.8,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        width: 5 + Math.random() * 4,
        height: 3 + Math.random() * 3,
        color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
        alpha: 0.85,
      });
    };

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Ambient floating golden dust
      for (const p of ambient) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const opacity = p.alpha * (0.5 + 0.5 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 199, 112, ${opacity.toFixed(3)})`;
        ctx.fill();
      }

      // Periodic fireworks
      if (showFireworks && frame % 75 === 20 && sparksRef.current.length < 220) {
        spawnFirework();
      }

      // Periodic confetti
      if (showConfetti && frame % 12 === 0 && confettiRef.current.length < 75) {
        spawnConfetti();
      }

      // Update & draw firework sparks
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04; // subtle gravity
        s.vx *= 0.985;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & draw confetti
      for (let i = confettiRef.current.length - 1; i >= 0; i--) {
        const c = confettiRef.current[i];
        c.x += c.vx + Math.sin(frame * 0.03 + i) * 0.3;
        c.y += c.vy;
        c.vy = Math.min(c.vy + 0.04, 3.2);
        c.rotation += c.rotationSpeed;

        if (c.y > height + 20) {
          confettiRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active, showAmbientParticles, showFireworks, showConfetti]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 h-full w-full ${className}`}
    />
  );
}
