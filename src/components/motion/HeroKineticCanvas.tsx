import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tier: number;
}

interface DataPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

export function HeroKineticCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = resolvedTheme === 'dark';

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: NodePoint[] = [];
    let pulses: DataPulse[] = [];

    const initNodes = () => {
      const count = width < 640 ? 22 : width < 1024 ? 38 : 54;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: i % 5 === 0 ? 3.2 : 1.9,
        tier: i % 3,
      }));
      pulses = [];
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const maxDist = width < 640 ? 125 : 175;
    let tick = 0;

    const drawFrame = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(drawFrame);
        return;
      }

      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Subtle moving ambient radial glow fields
      const driftX1 = width * (0.25 + Math.sin(tick * 0.004) * 0.08);
      const driftY1 = height * (0.3 + Math.cos(tick * 0.0035) * 0.08);
      const grad1 = ctx.createRadialGradient(driftX1, driftY1, 0, driftX1, driftY1, width * 0.45);
      grad1.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.16)' : 'rgba(29, 78, 216, 0.09)');
      grad1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const driftX2 = width * (0.78 + Math.cos(tick * 0.003) * 0.07);
      const driftY2 = height * (0.68 + Math.sin(tick * 0.0042) * 0.08);
      const grad2 = ctx.createRadialGradient(driftX2, driftY2, 0, driftX2, driftY2, width * 0.42);
      grad2.addColorStop(0, isDark ? 'rgba(45, 212, 191, 0.12)' : 'rgba(15, 118, 110, 0.07)');
      grad2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Interactive pointer light aura
      if (pointer.active && !prefersReducedMotion) {
        const pGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
        pGrad.addColorStop(0, isDark ? 'rgba(96, 165, 250, 0.14)' : 'rgba(29, 78, 216, 0.08)');
        pGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Update nodes
      if (!prefersReducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 180 && dist > 20) {
              n.x += (dx / dist) * 0.45;
              n.y += (dy / dist) * 0.45;
            }
          }
        }
      }

      // Draw network connections & spawn occasional glowing data packets
      const pairs: Array<[number, number, number]> = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.28 : 0.2);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
              : `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            if (pairs.length < 40 && dist > 60) {
              pairs.push([i, j, dist]);
            }
          }
        }
      }

      // Spawn glowing data pulses along active edges
      if (!prefersReducedMotion && tick % 26 === 0 && pulses.length < 14 && pairs.length > 0) {
        const pick = pairs[Math.floor(Math.random() * pairs.length)];
        pulses.push({
          fromIdx: pick[0],
          toIdx: pick[1],
          progress: 0,
          speed: 0.012 + Math.random() * 0.012,
        });
      }

      // Draw & advance data pulses
      pulses = pulses.filter((p) => {
        p.progress += p.speed;
        if (p.progress >= 1) return false;
        const a = nodes[p.fromIdx];
        const b = nodes[p.toIdx];
        if (!a || !b) return false;
        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;

        const glow = ctx.createRadialGradient(px, py, 0, px, py, 10);
        glow.addColorStop(0, isDark ? 'rgba(45, 212, 191, 0.95)' : 'rgba(15, 118, 110, 0.85)');
        glow.addColorStop(1, 'rgba(45, 212, 191, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#F0FDFA' : '#0F766E';
        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      // Draw geometric nodes
      for (const n of nodes) {
        const nearPointer = pointer.active && Math.hypot(pointer.x - n.x, pointer.y - n.y) < 150;
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearPointer ? n.radius * 1.45 : n.radius, 0, Math.PI * 2);
        if (n.tier === 0) {
          ctx.fillStyle = isDark ? 'rgba(45, 212, 191, 0.78)' : 'rgba(15, 118, 110, 0.65)';
        } else {
          ctx.fillStyle = isDark ? 'rgba(96, 165, 250, 0.72)' : 'rgba(29, 78, 216, 0.55)';
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
