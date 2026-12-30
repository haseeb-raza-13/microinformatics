"use client";

import { useEffect, useRef } from "react";

const ORANGE = "#E06000";
const ORANGE_BACK = "#F3B68A";
const GOLD = "#E8C010";
const GOLD_BACK = "#F5E6A0";
const CELL = 26;
const ASSEMBLE_MS = 1800;

const smooth = (v: number) => {
  const t = Math.min(1, Math.max(0, v));
  return t * t * (3 - 2 * t);
};
/** Stable pseudo-random value from 0 to 1, so points do not jump between frames. */
const noise = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

/** The logo's double strand, turning into a grid of data points on the right. */
export function HelixCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let start = 0;

    const draw = (now: number) => {
      if (!start) start = now;
      const elapsed = still.matches ? ASSEMBLE_MS * 2 : now - start;
      const phase = still.matches ? 0.6 : now / 2600;
      const mid = height / 2;
      const amp = height * 0.36;
      const k = (Math.PI * 2) / Math.max(420, Math.min(width * 0.52, 760));
      const thick = Math.max(10, height * 0.052);

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      // 0 = solid strand, 1 = loose data point
      const loose = (x: number) =>
        Math.max(
          smooth((x / width - 0.56) / 0.4),
          1 - smooth((elapsed / ASSEMBLE_MS) * 1.6 - (x / width) * 0.6)
        );
      const at = (x: number, strand: number) => {
        const a = x * k + phase + strand * Math.PI;
        return { y: mid + Math.sin(a) * amp, front: Math.cos(a) > 0 };
      };

      const strands = (front: boolean) => {
        for (let strand = 0; strand < 2; strand++) {
          ctx.strokeStyle = strand ? (front ? GOLD : GOLD_BACK) : front ? ORANGE : ORANGE_BACK;
          ctx.lineWidth = front ? thick : thick * 0.78;
          ctx.beginPath();
          let open = false;
          for (let x = -20; x <= width + 20; x += 6) {
            const p = at(x, strand);
            if (p.front === front && loose(x) < 0.04) {
              if (open) ctx.lineTo(x, p.y);
              else ctx.moveTo(x, p.y);
              open = true;
            } else open = false;
          }
          ctx.stroke();
        }
      };

      strands(false);

      const gap = Math.max(26, width / 42);
      ctx.lineWidth = thick * 0.4;
      for (let x = gap / 2; x < width; x += gap) {
        if (loose(x) >= 0.04) continue;
        const a = at(x, 0).y;
        const b = at(x, 1).y;
        if (Math.abs(a - b) < thick * 1.6) continue;
        ctx.strokeStyle = ORANGE;
        ctx.beginPath(); ctx.moveTo(x, a); ctx.lineTo(x, mid); ctx.stroke();
        ctx.strokeStyle = GOLD;
        ctx.beginPath(); ctx.moveTo(x, mid); ctx.lineTo(x, b); ctx.stroke();
      }

      strands(true);

      let i = 0;
      for (let x = 0; x < width; x += 9) {
        for (let strand = 0; strand < 2; strand++) {
          i++;
          const t = loose(x);
          if (t < 0.04) continue;
          const y = at(x, strand).y;
          const gx = Math.round((x + (noise(i) - 0.5) * 60) / CELL) * CELL;
          const gy = Math.round((mid + (noise(i + 500) - 0.5) * height * 0.92) / CELL) * CELL;
          const size = thick * (1 - t) + (5 + noise(i + 900) * 9) * t;
          ctx.fillStyle = strand ? GOLD : ORANGE;
          ctx.beginPath();
          ctx.roundRect(x + (gx - x) * t - size / 2, y + (gy - y) * t - size / 2, size, size, (size / 2) * (1 - t * 0.45));
          ctx.fill();
        }
      }

      frame = visible && !still.matches ? requestAnimationFrame(draw) : 0;
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
    });

    resize.observe(canvas);
    onScreen.observe(canvas);
    still.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      still.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
