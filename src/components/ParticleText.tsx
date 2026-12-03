import { useEffect, useRef } from "react";

/**
 * Particles that assemble into words, cycle through them, and scatter away
 * from the cursor. Words are rasterised off-screen and sampled as targets.
 */
export function ParticleText({ words, className = "" }: { words: string[]; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const style = getComputedStyle(canvas);
    const blue = style.getPropertyValue("--blue").trim() || "#3d63ff";
    const fg = style.getPropertyValue("--fg").trim() || "#f2f2f2";

    let w = 0, h = 0, dpr = 1;
    type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; blue: boolean; size: number };
    let parts: P[] = [];
    let targets: [number, number][][] = [];
    let word = 0;

    const sample = (text: string): [number, number][] => {
      const off = document.createElement("canvas");
      off.width = Math.floor(w); off.height = Math.floor(h);
      const o = off.getContext("2d")!;
      const fontSize = Math.min(w / (text.length * 0.66), h * 0.62);
      o.fillStyle = "#fff";
      o.textAlign = "center"; o.textBaseline = "middle";
      o.font = `800 ${fontSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      o.fillText(text, w / 2, h / 2);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(4, Math.round(Math.min(w, 1600) / 210));
      const pts: [number, number][] = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if ((data[(y * off.width + x) * 4 + 3] ?? 0) > 128) pts.push([x, y]);
        }
      }
      return pts;
    };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      targets = words.map(sample);
      const max = Math.max(...targets.map((t) => t.length));
      const old = parts;
      parts = Array.from({ length: max }, (_, i) => {
        const prev = old[i];
        return prev ?? { x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0, tx: 0, ty: 0, blue: Math.random() < 0.12, size: Math.random() < 0.1 ? 2.4 : 1.6 };
      });
      assign();
    };

    const assign = () => {
      const tg = targets[word]!;
      parts.forEach((p, i) => {
        if (i < tg.length) { p.tx = tg[i]![0]; p.ty = tg[i]![1]; }
        else { // spare particles drift as dust
          p.tx = Math.random() * w; p.ty = Math.random() * h;
        }
      });
    };

    // Shuffle so particles fly across rather than shifting in rows.
    const shuffle = () => {
      for (let i = parts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [parts[i], parts[j]] = [parts[j]!, parts[i]!];
      }
    };

    let mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { mouse = { x: -9999, y: -9999 }; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
    io.observe(canvas);

    let raf = 0;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      build();
      raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => { if (started) build(); });
    ro.observe(canvas);

    const cycle = window.setInterval(() => {
      if (reduce || !started) return;
      word = (word + 1) % words.length;
      shuffle();
      assign();
    }, 3200);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 120 * 120) {
          const f = (1 - Math.sqrt(d2) / 120) * 2.2;
          const d = Math.sqrt(d2) || 1;
          p.vx += (dx / d) * f; p.vy += (dy / d) * f;
        }
        p.vx += (p.tx - p.x) * 0.012; p.vy += (p.ty - p.y) * 0.012;
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = p.blue ? blue : fg;
        ctx.globalAlpha = p.blue ? 1 : 0.85;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    };

    // Wait for the display font so the shapes are right.
    (document.fonts?.ready ?? Promise.resolve()).then(start);
    const fallback = window.setTimeout(start, 1200);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(cycle);
      window.clearTimeout(fallback);
      ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [words.join("|")]);

  return <canvas ref={ref} className={`h-full w-full ${className}`} />;
}
