'use client';

import { useEffect, useRef } from 'react';

interface Node {
  x: number; // 0..1, relative to the canvas
  y: number;
  phase: number;
  speed: number;
}

interface Pulse {
  from: number;
  to: number;
  t: number; // 0..1 along the edge
}

const DRIFT = 14; // px each node wanders around its position
const LINK_DISTANCE = 165; // px
const POINTER_RADIUS = 170; // px

/** Fixed seed: the network has the same shape on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Nodes on a jittered grid, so they spread evenly without clumping. */
function createNodes(width: number, height: number): Node[] {
  const random = seeded(7);
  const cols = Math.max(4, Math.round(width / 120));
  const rows = Math.max(3, Math.round(height / 120));
  const nodes: Node[] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      nodes.push({
        x: (col + 0.15 + random() * 0.7) / cols,
        y: (row + 0.15 + random() * 0.7) / rows,
        phase: random() * Math.PI * 2,
        speed: 0.25 + random() * 0.35,
      });
    }
  }
  return nodes;
}

/** Decorative background: connected nodes with pulses travelling between them. */
export function NodeNetwork({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const color = getComputedStyle(canvas).getPropertyValue('--color-accent').trim() || '#3157c8';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: -9999, y: -9999 };

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let frame = 0;
    let last = 0;
    let time = 0;
    let visible = true;

    const draw = (delta: number) => {
      time += delta;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      const points = nodes.map((n) => {
        let x = n.x * width + Math.cos(time * n.speed + n.phase) * DRIFT;
        let y = n.y * height + Math.sin(time * n.speed * 0.8 + n.phase) * DRIFT;
        // 0 far from the pointer, 1 right under it.
        const near = Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - y) / POINTER_RADIUS);
        x += (pointer.x - x) * near * 0.12;
        y += (pointer.y - y) * near * 0.12;
        return { x, y, near };
      });

      const edges: [number, number][] = [];
      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK_DISTANCE) continue;
          edges.push([i, j]);
          ctx.globalAlpha = (1 - distance / LINK_DISTANCE) * (0.6 + Math.max(a.near, b.near) * 0.4);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const p of points) {
        ctx.globalAlpha = 0.7 + p.near * 0.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5 + p.near * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (delta === 0) return; // static frame: no pulses

      const maxPulses = width < 640 ? 3 : 7;
      if (pulses.length < maxPulses && edges.length > 0 && Math.random() < delta * 4) {
        const [from, to] = edges[Math.floor(Math.random() * edges.length)];
        pulses.push({ from, to, t: 0 });
      }

      pulses = pulses.filter((pulse) => {
        pulse.t += delta * 0.9;
        const a = points[pulse.from];
        const b = points[pulse.to];
        if (!a || !b || pulse.t >= 1) return false;
        const x = a.x + (b.x - a.x) * pulse.t;
        const y = a.y + (b.y - a.y) * pulse.t;
        const fade = Math.sin(pulse.t * Math.PI);
        ctx.globalAlpha = fade * 0.2;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = fade;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });
    };

    const tick = (now: number) => {
      // Capped so the animation does not jump after the tab was in the background.
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => cancelAnimationFrame(frame);

    const start = () => {
      stop();
      if (reducedMotion.matches) {
        pulses = [];
        draw(0);
      } else if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes = createNodes(width, height);
      pulses = [];
      draw(0);
      start();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    // Stops drawing while the hero is off screen.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    visibilityObserver.observe(canvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    reducedMotion.addEventListener('change', start);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      reducedMotion.removeEventListener('change', start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
