import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  radius: number;
  hueType: 0 | 1 | 2;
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

interface FloatingPolyhedron {
  xFrac: number;
  yFrac: number;
  size: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vx: number;
  vy: number;
  vz: number;
  shape: 'cube' | 'octahedron';
  scrollSpeed: number;
  colorType: 0 | 1;
}

interface CodeDrop {
  x: number;
  y: number;
  speed: number;
  token: string;
  alpha: number;
}

const CODE_TOKENS = [
  'const',
  'async',
  'await',
  'SELECT',
  '{ }',
  '</>',
  '=>',
  'API',
  'SQL',
  'ERP',
  'POS',
  'JWT',
  '0x1F',
  'sync()',
  'type',
];

const CUBE_VERTS: Array<[number, number, number]> = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];

const CUBE_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const OCTA_VERTS: Array<[number, number, number]> = [
  [0, -1.35, 0],
  [1.1, 0, 0],
  [0, 0, 1.1],
  [-1.1, 0, 0],
  [0, 0, -1.1],
  [0, 1.35, 0],
];

const OCTA_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

/**
 * Full-viewport fixed interactive engineering canvas active across every page.
 * Renders:
 * 1. Vivid Light/Dark calibrated multi-orb luminous aura mesh
 * 2. Scroll-linked architectural grid with pointer-lit intersections
 * 3. Real 3D-projected rotating wireframe cubes & octahedra with parallax scroll
 * 4. Ambient vertical code-syntax tokens drifting gently across edges
 * 5. Multi-depth neural/circuit topology with fast glowing data packets
 * 6. Click-triggered geometric sonar ripples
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
    let codeDrops: CodeDrop[] = [];

    const polyhedra: FloatingPolyhedron[] = [
      {
        xFrac: 0.1,
        yFrac: 0.24,
        size: 46,
        rotX: 0.4,
        rotY: 0.8,
        rotZ: 0.2,
        vx: 0.0055,
        vy: 0.0075,
        vz: 0.003,
        shape: 'octahedron',
        scrollSpeed: 0.09,
        colorType: 0,
      },
      {
        xFrac: 0.9,
        yFrac: 0.19,
        size: 42,
        rotX: 0.9,
        rotY: 0.2,
        rotZ: 0.5,
        vx: 0.0045,
        vy: -0.0065,
        vz: 0.0035,
        shape: 'cube',
        scrollSpeed: 0.12,
        colorType: 1,
      },
      {
        xFrac: 0.87,
        yFrac: 0.74,
        size: 52,
        rotX: 0.2,
        rotY: 1.1,
        rotZ: 0.7,
        vx: -0.004,
        vy: 0.006,
        vz: -0.0025,
        shape: 'octahedron',
        scrollSpeed: 0.07,
        colorType: 0,
      },
      {
        xFrac: 0.13,
        yFrac: 0.78,
        size: 38,
        rotX: 1.2,
        rotY: 0.4,
        rotZ: 0.1,
        vx: 0.006,
        vy: 0.005,
        vz: 0.004,
        shape: 'cube',
        scrollSpeed: 0.11,
        colorType: 1,
      },
    ];

    const initScene = () => {
      const count = width < 640 ? 32 : width < 1100 ? 54 : 74;
      nodes = Array.from({ length: count }, (_, i) => {
        const depth = 0.42 + (i % 5) * 0.14;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5 * depth,
          vy: (Math.random() - 0.5) * 0.44 * depth,
          depth,
          radius: i % 6 === 0 ? 3.5 * depth : 2.0 * depth,
          hueType: (i % 3) as 0 | 1 | 2,
        };
      });

      const dropCount = width < 640 ? 10 : 22;
      codeDrops = Array.from({ length: dropCount }, (_, i) => ({
        x: ((i + 0.5) / dropCount) * width + (Math.random() - 0.5) * 35,
        y: Math.random() * height,
        speed: 0.35 + Math.random() * 0.55,
        token: CODE_TOKENS[i % CODE_TOKENS.length],
        alpha: 0.16 + Math.random() * 0.22,
      }));

      packets = [];
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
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
        radius: 8,
        maxRadius: Math.min(width, height) * 0.36,
        alpha: isDark ? 0.58 : 0.42,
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

    const projectAndDrawPolyhedron = (p: FloatingPolyhedron, scrollOffset: number) => {
      if (!prefersReducedMotion) {
        p.rotX += p.vx;
        p.rotY += p.vy;
        p.rotZ += p.vz;
      }

      const cx =
        p.xFrac * width +
        (pointer.active ? ((pointer.x - width * 0.5) / width) * -28 : 0);
      const rawY = (p.yFrac * height - scrollOffset * p.scrollSpeed) % (height + 180);
      const cy = rawY < -90 ? rawY + height + 180 : rawY;

      const verts = p.shape === 'cube' ? CUBE_VERTS : OCTA_VERTS;
      const edges = p.shape === 'cube' ? CUBE_EDGES : OCTA_EDGES;
      const scale = width < 640 ? p.size * 0.65 : p.size;

      const cosX = Math.cos(p.rotX);
      const sinX = Math.sin(p.rotX);
      const cosY = Math.cos(p.rotY);
      const sinY = Math.sin(p.rotY);
      const cosZ = Math.cos(p.rotZ);
      const sinZ = Math.sin(p.rotZ);

      const projected: Array<[number, number]> = verts.map(([x0, y0, z0]) => {
        // Rotate X
        const y1 = y0 * cosX - z0 * sinX;
        const z1 = y0 * sinX + z0 * cosX;
        // Rotate Y
        const x2 = x0 * cosY + z1 * sinY;
        const z2 = -x0 * sinY + z1 * cosY;
        // Rotate Z
        const x3 = x2 * cosZ - y1 * sinZ;
        const y3 = x2 * sinZ + y1 * cosZ;

        const fov = 3.8;
        const persp = fov / (fov + z2 * 0.55);
        return [cx + x3 * scale * persp, cy + y3 * scale * persp];
      });

      ctx.save();
      ctx.strokeStyle =
        p.colorType === 0
          ? isDark
            ? 'rgba(59, 130, 246, 0.38)'
            : 'rgba(29, 78, 216, 0.44)'
          : isDark
            ? 'rgba(45, 212, 191, 0.36)'
            : 'rgba(13, 148, 136, 0.42)';
      ctx.lineWidth = isDark ? 1.25 : 1.45;

      for (const [i, j] of edges) {
        const [x1, y1] = projected[i];
        const [x2, y2] = projected[j];
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Glowing vertices
      ctx.fillStyle =
        p.colorType === 0
          ? isDark
            ? 'rgba(96, 165, 250, 0.78)'
            : 'rgba(29, 78, 216, 0.76)'
          : isDark
            ? 'rgba(45, 212, 191, 0.78)'
            : 'rgba(13, 148, 136, 0.76)';
      for (const [px, py] of projected) {
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawPerspectiveGrid = (scrollOffset: number) => {
      const gridSpacing = width < 640 ? 52 : 64;
      const offsetY = (scrollOffset * 0.22) % gridSpacing;

      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark ? 'rgba(59, 130, 246, 0.085)' : 'rgba(37, 99, 235, 0.11)';

      for (let x = 0; x <= width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = -offsetY; y <= height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      if (pointer.active && !prefersReducedMotion) {
        const startX = Math.max(0, Math.floor((pointer.x - 190) / gridSpacing) * gridSpacing);
        const endX = Math.min(width, pointer.x + 190);
        const baseOffset = -offsetY;
        for (let x = startX; x <= endX; x += gridSpacing) {
          for (let y = baseOffset; y <= height; y += gridSpacing) {
            const dist = Math.hypot(x - pointer.x, y - pointer.y);
            if (dist < 185) {
              const strength = 1 - dist / 185;
              ctx.fillStyle = isDark
                ? `rgba(45, 212, 191, ${(strength * 0.65).toFixed(3)})`
                : `rgba(29, 78, 216, ${(strength * 0.65).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(x, y, 2.4, 0, Math.PI * 2);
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

      // 1. Multi-Orb Luminous Mesh Background (rich sapphire/aqua prism in Light Mode, electric nebula in Dark Mode)
      const orb1X = width * (0.18 + Math.sin(tick * 0.0045) * 0.12);
      const orb1Y = height * (0.22 + Math.cos(tick * 0.0038) * 0.1);
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, Math.max(width, height) * 0.54);
      grad1.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.25)' : 'rgba(59, 130, 246, 0.28)');
      grad1.addColorStop(0.5, isDark ? 'rgba(79, 70, 229, 0.09)' : 'rgba(99, 102, 241, 0.14)');
      grad1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * (0.82 + Math.cos(tick * 0.0035) * 0.11);
      const orb2Y = height * (0.68 + Math.sin(tick * 0.0048) * 0.12);
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, Math.max(width, height) * 0.5);
      grad2.addColorStop(0, isDark ? 'rgba(45, 212, 191, 0.20)' : 'rgba(20, 184, 166, 0.24)');
      grad2.addColorStop(0.5, isDark ? 'rgba(6, 182, 212, 0.08)' : 'rgba(56, 189, 248, 0.13)');
      grad2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      if (!isDark) {
        const orb3X = width * (0.52 + Math.sin(tick * 0.003 + 1.4) * 0.18);
        const orb3Y = height * (0.48 + Math.cos(tick * 0.0028) * 0.14);
        const grad3 = ctx.createRadialGradient(orb3X, orb3Y, 0, orb3X, orb3Y, width * 0.44);
        grad3.addColorStop(0, 'rgba(129, 140, 248, 0.17)');
        grad3.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad3;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Scroll-linked Architectural Grid
      drawPerspectiveGrid(smoothScrollY);

      // 3. Ambient Drifting Code Syntax Streams
      ctx.save();
      ctx.font = '600 11px "IBM Plex Mono", ui-monospace, monospace';
      for (const drop of codeDrops) {
        if (!prefersReducedMotion) {
          drop.y += drop.speed;
          if (drop.y > height + 30) {
            drop.y = -20;
            drop.token = CODE_TOKENS[Math.floor(Math.random() * CODE_TOKENS.length)];
          }
        }
        const nearCursor = pointer.active && Math.hypot(drop.x - pointer.x, drop.y - pointer.y) < 175;
        const alpha = nearCursor ? Math.min(drop.alpha * 2.5, 0.85) : drop.alpha;
        ctx.fillStyle = nearCursor
          ? isDark
            ? `rgba(45, 212, 191, ${alpha.toFixed(3)})`
            : `rgba(29, 78, 216, ${alpha.toFixed(3)})`
          : isDark
            ? `rgba(148, 163, 184, ${alpha.toFixed(3)})`
            : `rgba(29, 78, 216, ${(alpha * 1.15).toFixed(3)})`;
        ctx.fillText(drop.token, drop.x, drop.y);
      }
      ctx.restore();

      // 4. Real 3D-Projected Rotating Wireframe Cubes & Octahedra
      for (const poly of polyhedra) {
        projectAndDrawPolyhedron(poly, smoothScrollY);
      }

      // 5. Pointer Interactive Aura
      if (pointer.active && !prefersReducedMotion) {
        const pGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 280);
        pGrad.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.19)' : 'rgba(37, 99, 235, 0.20)');
        pGrad.addColorStop(0.5, isDark ? 'rgba(45, 212, 191, 0.08)' : 'rgba(13, 148, 136, 0.10)');
        pGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 6. Click Sonar Ripples
      ripples = ripples.filter((r) => {
        r.radius += 5.4;
        r.alpha *= 0.945;
        if (r.radius >= r.maxRadius || r.alpha < 0.015) return false;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(45, 212, 191, ${r.alpha.toFixed(3)})`
          : `rgba(29, 78, 216, ${(r.alpha * 1.15).toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        return true;
      });

      // 7. Neural Circuit Topology & High-Speed Energy Packets
      const maxDist = width < 640 ? 130 : 185;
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

      const activePairs: Array<[number, number]> = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const nearCursor =
              pointer.active &&
              (Math.hypot(a.x - pointer.x, a.y - pointer.y) < 195 ||
                Math.hypot(b.x - pointer.x, b.y - pointer.y) < 195);

            const baseAlpha = (1 - dist / maxDist) * (isDark ? 0.38 : 0.38);
            const alpha = nearCursor ? Math.min(baseAlpha * 1.8, 0.82) : baseAlpha;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = nearCursor
              ? isDark
                ? `rgba(45, 212, 191, ${alpha.toFixed(3)})`
                : `rgba(13, 148, 136, ${alpha.toFixed(3)})`
              : isDark
                ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
                : `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
            ctx.lineWidth = nearCursor ? 1.5 : 1.1;
            ctx.stroke();

            if (activePairs.length < 55 && dist > 55) {
              activePairs.push([i, j]);
            }
          }
        }
      }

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

        const tailGrad = ctx.createLinearGradient(tx, ty, px, py);
        if (p.colorType === 0) {
          tailGrad.addColorStop(0, 'rgba(13, 148, 136, 0)');
          tailGrad.addColorStop(1, isDark ? 'rgba(45, 212, 191, 0.95)' : 'rgba(13, 148, 136, 0.95)');
        } else {
          tailGrad.addColorStop(0, 'rgba(29, 78, 216, 0)');
          tailGrad.addColorStop(1, isDark ? 'rgba(96, 165, 250, 0.95)' : 'rgba(29, 78, 216, 0.95)');
        }
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        const halo = ctx.createRadialGradient(px, py, 0, px, py, 11);
        halo.addColorStop(
          0,
          p.colorType === 0
            ? isDark
              ? 'rgba(45, 212, 191, 0.95)'
              : 'rgba(13, 148, 136, 0.90)'
            : isDark
              ? 'rgba(96, 165, 250, 0.95)'
              : 'rgba(29, 78, 216, 0.90)'
        );
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#FFFFFF' : '#FFFFFF';
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      for (const n of nodes) {
        const nearPointer = pointer.active && Math.hypot(pointer.x - n.x, pointer.y - n.y) < 165;
        const r = nearPointer ? n.radius * 1.55 : n.radius;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        if (n.hueType === 0) {
          ctx.fillStyle = isDark ? 'rgba(45, 212, 191, 0.86)' : 'rgba(13, 148, 136, 0.84)';
        } else if (n.hueType === 1) {
          ctx.fillStyle = isDark ? 'rgba(96, 165, 250, 0.84)' : 'rgba(29, 78, 216, 0.82)';
        } else {
          ctx.fillStyle = isDark ? 'rgba(129, 140, 248, 0.8)' : 'rgba(79, 70, 229, 0.78)';
        }
        ctx.fill();

        if (n.radius > 2.6 || nearPointer) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 4, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(96, 165, 250, 0.28)' : 'rgba(29, 78, 216, 0.32)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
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
