import { useEffect, useRef } from "react";

/**
 * "Fig. 0": a point-sampled surface that slowly morphs between a sphere,
 * a torus and a perturbed blob (a nod to SDF-based reconstruction).
 * Drag to rotate. Pure canvas, paused when off-screen.
 */
export function SdfFigure({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const style = getComputedStyle(canvas);
    const blue = style.getPropertyValue("--blue").trim() || "#1f4bff";
    const grey = style.getPropertyValue("--mute").trim() || "#8a8a8a";

    // Sample a (u, v) grid once; shapes are functions of it.
    const N = 1600;
    const uv: [number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      uv.push([(i * golden) % (Math.PI * 2), Math.acos(y)]);
    }
    const sphere = (u: number, v: number): [number, number, number] => [Math.cos(u) * Math.sin(v), Math.cos(v), Math.sin(u) * Math.sin(v)];
    const torus = (u: number, v: number): [number, number, number] => {
      const R = 0.72, r = 0.3, w = v * 2;
      return [(R + r * Math.cos(w)) * Math.cos(u), r * Math.sin(w), (R + r * Math.cos(w)) * Math.sin(u)];
    };
    const blob = (u: number, v: number): [number, number, number] => {
      const k = 1 + 0.2 * Math.sin(3 * u) * Math.sin(4 * v);
      const s = sphere(u, v);
      return [s[0] * k, s[1] * k, s[2] * k];
    };
    const shapes = [sphere, blob, torus];

    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let yaw = 0.6, pitch = -0.35, vel = 0.004, dragging = false, lastX = 0, lastY = 0;
    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      yaw += dx * 0.008; pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.006)); vel = dx * 0.0012;
    };
    const up = () => { dragging = false; };
    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
    io.observe(canvas);

    const smooth = (x: number) => x * x * (3 - 2 * x);
    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = Math.max(0, (now - t0) / 1000);
      if (!dragging) { yaw += reduce ? 0 : vel; vel += (0.004 - vel) * 0.02; }

      const period = 5;
      const phase = t / period;
      const i = Math.floor(phase) % shapes.length;
      const j = (i + 1) % shapes.length;
      const f = reduce ? 0 : smooth(Math.min(1, Math.max(0, (phase % 1) * 2.2 - 1.2)));
      const A = shapes[i]!, B = shapes[j]!;

      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w, h) * 0.36;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      for (let k = 0; k < N; k++) {
        const [u, v] = uv[k]!;
        const a = A(u, v), b = B(u, v);
        let x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, z = a[2] + (b[2] - a[2]) * f;
        // rotate yaw then pitch
        const x1 = x * cy + z * sy; const z1 = -x * sy + z * cy;
        const y2 = y * cp - z1 * sp; const z2 = y * sp + z1 * cp;
        x = x1; y = y2; z = z2;
        const persp = 2.6 / (2.6 + z);
        const px = w / 2 + x * scale * persp;
        const py = h / 2 + y * scale * persp;
        const front = z < 0;
        ctx.globalAlpha = front ? 0.9 : 0.25;
        ctx.fillStyle = front ? blue : grey;
        const r = (front ? 1.5 : 1) * persp;
        ctx.fillRect(px - r / 2, py - r / 2, r, r);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return <canvas ref={canvasRef} className={`h-full w-full cursor-grab touch-none active:cursor-grabbing ${className}`} />;
}
