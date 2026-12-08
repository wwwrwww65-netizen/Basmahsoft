import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number; // 0.35 (far) to 1.0 (near)
  radius: number;
  hueType: 0 | 1 | 2;
  glyph?: string;
}

interface EnergyPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  colorType: 0 | 1;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const ENGINEERING_GLYPHS = ['{ }', '</>', 'API', 'SQL', 'ERP', 'POS', '01', 'SYS'];

/**
 * Full-viewport fixed interactive engineering backdrop active across the entire website.
 * Renders:
 * 1. Drifting Light/Dark calibrated luminous aura fields
 * 2. Scroll-reactive 3D architectural perspective grid
 * 3. Multi-depth pointer-reactive neural/circuit topology with live glowing data packets
 * 4. Subtle drifting software architecture glyphs
 * 5. Click-triggered geometric sonar ripples
 * Respects prefers-reduced-motion and pauses when tab is hidden.
 */
export function GlobalEngineeringCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = resolvedTheme === 'dark';

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;
    let scrollY = window.scrollY;
    let smoothScrollY = scrollY;

    const pointer = { x: width * 0.5, y: height * 0.4, active: false };
    let nodes: StarNode[] = [];
    let packets: EnergyPacket[] = [];
    let ripples: ClickRipple[] = [];

    const initNodes = () => {
      const count = width < 640 ? 34 : width < 1100 ? 58 : 78;
      nodes = Array.from({ length: count }, (_, i) => {
        const depth = 0.4 + (i % 5) * 0.15;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.52 * depth,
          vy: (Math.random() - 0.5) * 0.45 * depth,
          depth,
          radius: i % 6 === 0 ? 3.5 * depth : 2.1 * depth,
          hueType: (i % 3) as 0 | 1 | 2,
          glyph: i % 10 === 0 ? ENGINEERING_GLYPHS[(i / 10) % ENGINEERING_GLYPHS.length] : undefined,
        };
      });
      packets = [];
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: Math.min(width, height) * 0.34,
        alpha: isDark ? 0.55 : 0.38,
      });
      if (ripples.length > 5) ripples.shift();
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let tick = 0;

    const drawPerspectiveGrid = (scrollOffset: number) => {
      const gridSpacing = width < 640 ? 52 : 64;
      const offsetY = (scrollOffset * 0.22) % gridSpacing;

      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark ? 'rgba(59, 130, 246, 0.085)' : 'rgba(29, 78, 216, 0.065)';

      // Vertical architectural lines
      for (let x = 0; x <= width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal scrolling architectural lines
      for (let y = -offsetY; y <= height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Subtle glowing intersections near pointer
      if (pointer.active && !prefersReducedMotion) {
        const startX = Math.max(0, Math.floor((pointer.x - 190) / gridSpacing) * gridSpacing);
        const endX = Math.min(width, pointer.x + 190);
        const baseOffset = -offsetY;
        for (let x = startX; x <= endX; x += gridSpacing) {
          for (let y = baseOffset; y <= height; y += gridSpacing) {
            const dist = Math.hypot(x - pointer.x, y - pointer.y);
            if (dist < 180) {
              const strength = 1 - dist / 180;
              ctx.fillStyle = isDark
                ? `rgba(45, 212, 191, ${(strength * 0.65).toFixed(3)})`
                : `rgba(29, 78, 216, ${(strength * 0.45).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(x, y, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      ctx.restore();
    };

    const drawFrame = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(drawFrame);
        return;
      }

      tick += 1;
      smoothScrollY += (scrollY - smoothScrollY) * 0.08;
      ctx.clearRect(0, 0, width, height);

      // 1. Living Multi-Orb Luminous Mesh Background (vivid in both Light & Dark modes)
      const orb1X = width * (0.18 + Math.sin(tick * 0.0045) * 0.12);
      const orb1Y = height * (0.22 + Math.cos(tick * 0.0038) * 0.1);
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, Math.max(width, height) * 0.52);
      grad1.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.25)' : 'rgba(29, 78, 216, 0.14)');
      grad1.addColorStop(0.5, isDark ? 'rgba(79, 70, 229, 0.09)' : 'rgba(79, 70, 229, 0.05)');
      grad1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * (0.82 + Math.cos(tick * 0.0035) * 0.11);
      const orb2Y = height * (0.68 + Math.sin(tick * 0.0048) * 0.12);
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, Math.max(width, height) * 0.48);
      grad2.addColorStop(0, isDark ? 'rgba(45, 212, 191, 0.20)' : 'rgba(13, 148, 136, 0.13)');
      grad2.addColorStop(0.5, isDark ? 'rgba(6, 182, 212, 0.08)' : 'rgba(14, 165, 233, 0.05)');
      grad2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      const orb3X = width * (0.5 + Math.sin(tick * 0.0028 + 1.5) * 0.2);
      const orb3Y = height * (0.85 - ((smoothScrollY * 0.00025) % 0.65));
      const grad3 = ctx.createRadialGradient(orb3X, orb3Y, 0, orb3X, orb3Y, width * 0.42);
      grad3.addColorStop(0, isDark ? 'rgba(129, 140, 248, 0.14)' : 'rgba(79, 70, 229, 0.09)');
      grad3.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad3;
      ctx.fillRect(0, 0, width, height);

      // 2. Scroll-linked Architectural Grid
      drawPerspectiveGrid(smoothScrollY);

      // 3. Pointer Interactive Energy Field
      if (pointer.active && !prefersReducedMotion) {
        const pGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 290);
        pGrad.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.20)' : 'rgba(29, 78, 216, 0.12)');
        pGrad.addColorStop(0.5, isDark ? 'rgba(45, 212, 191, 0.08)' : 'rgba(13, 148, 136, 0.05)');
        pGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 4. Click Shockwave Ripples
      ripples = ripples.filter((r) => {
        r.radius += 5.2;
        r.alpha *= 0.945;
        if (r.radius >= r.maxRadius || r.alpha < 0.015) return false;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(45, 212, 191, ${r.alpha.toFixed(3)})`
          : `rgba(29, 78, 216, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        return true;
      });

      // 5. Update 3D-depth Constellation Nodes
      const maxDist = width < 640 ? 135 : 190;
      const scrollParallax = (scrollY - smoothScrollY) * 0.18;

      if (!prefersReducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy - scrollParallax * n.depth * 0.35;

          if (n.x < -30) n.x = width + 30;
          if (n.x > width + 30) n.x = -30;
          if (n.y < -30) n.y = height + 30;
          if (n.y > height + 30) n.y = -30;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 26) {
              n.x += (dx / dist) * 0.65 * n.depth;
              n.y += (dy / dist) * 0.65 * n.depth;
            }
          }
        }
      }

      // 6. Draw Dynamic Circuit Connections & Collect Active Pairs for Energy Packets
      const activePairs: Array<[number, number]> = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const nearCursor =
              pointer.active &&
              (Math.hypot(a.x - pointer.x, a.y - pointer.y) < 200 ||
                Math.hypot(b.x - pointer.x, b.y - pointer.y) < 200);

            const baseAlpha = (1 - dist / maxDist) * (isDark ? 0.42 : 0.28);
            const alpha = nearCursor ? Math.min(baseAlpha * 1.8, 0.8) : baseAlpha;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = nearCursor
              ? isDark
                ? `rgba(45, 212, 191, ${alpha.toFixed(3)})`
                : `rgba(29, 78, 216, ${alpha.toFixed(3)})`
              : isDark
                ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
                : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
            ctx.lineWidth = nearCursor ? 1.45 : 1;
            ctx.stroke();

            if (activePairs.length < 55 && dist > 55) {
              activePairs.push([i, j]);
            }
          }
        }
      }

      // 7. Spawn & Animate High-Speed Glowing Data Packets along Circuit Edges
      if (!prefersReducedMotion && tick % 14 === 0 && packets.length < 24 && activePairs.length > 0) {
        const [fromIdx, toIdx] = activePairs[Math.floor(Math.random() * activePairs.length)];
        packets.push({
          fromIdx,
          toIdx,
          progress: 0,
          speed: 0.015 + Math.random() * 0.016,
          colorType: Math.random() > 0.45 ? 0 : 1,
        });
      }

      packets = packets.filter((p) => {
        p.progress += p.speed;
        if (p.progress >= 1) return false;
        const a = nodes[p.fromIdx];
        const b = nodes[p.toIdx];
        if (!a || !b) return false;

        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;
        const tailP = Math.max(0, p.progress - 0.14);
        const tx = a.x + (b.x - a.x) * tailP;
        const ty = a.y + (b.y - a.y) * tailP;

        // Luminous trailing streak
        const tailGrad = ctx.createLinearGradient(tx, ty, px, py);
        if (p.colorType === 0) {
          tailGrad.addColorStop(0, 'rgba(45, 212, 191, 0)');
          tailGrad.addColorStop(1, isDark ? 'rgba(45, 212, 191, 0.95)' : 'rgba(13, 148, 136, 0.9)');
        } else {
          tailGrad.addColorStop(0, 'rgba(59, 130, 246, 0)');
          tailGrad.addColorStop(1, isDark ? 'rgba(96, 165, 250, 0.95)' : 'rgba(29, 78, 216, 0.9)');
        }
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Glowing packet head
        const halo = ctx.createRadialGradient(px, py, 0, px, py, 11);
        halo.addColorStop(
          0,
          p.colorType === 0
            ? isDark
              ? 'rgba(45, 212, 191, 0.95)'
              : 'rgba(13, 148, 136, 0.85)'
            : isDark
              ? 'rgba(96, 165, 250, 0.95)'
              : 'rgba(29, 78, 216, 0.85)'
        );
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#FFFFFF' : '#0F172A';
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      // 8. Draw Nodes & Floating Engineering Glyphs
      ctx.font = '600 10px "IBM Plex Mono", ui-monospace, monospace';
      for (const n of nodes) {
        const nearPointer = pointer.active && Math.hypot(pointer.x - n.x, pointer.y - n.y) < 170;
        const r = nearPointer ? n.radius * 1.55 : n.radius;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        if (n.hueType === 0) {
          ctx.fillStyle = isDark ? 'rgba(45, 212, 191, 0.88)' : 'rgba(13, 148, 136, 0.72)';
        } else if (n.hueType === 1) {
          ctx.fillStyle = isDark ? 'rgba(96, 165, 250, 0.85)' : 'rgba(29, 78, 216, 0.68)';
        } else {
          ctx.fillStyle = isDark ? 'rgba(129, 140, 248, 0.82)' : 'rgba(79, 70, 229, 0.64)';
        }
        ctx.fill();

        // Outer ring on hero-tier nodes
        if (n.radius > 2.6 || nearPointer) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 4, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(96, 165, 250, 0.28)' : 'rgba(29, 78, 216, 0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        if (n.glyph) {
          ctx.fillStyle = nearPointer
            ? isDark
              ? 'rgba(45, 212, 191, 0.85)'
              : 'rgba(29, 78, 216, 0.75)'
            : isDark
              ? 'rgba(148, 163, 184, 0.34)'
              : 'rgba(30, 58, 138, 0.28)';
          ctx.fillText(n.glyph, n.x + 8, n.y + 3);
        }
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
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}
