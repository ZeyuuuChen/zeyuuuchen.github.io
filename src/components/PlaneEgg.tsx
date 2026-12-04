import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { sfx } from "../lib/sfx";

/**
 * An easter egg on the cover: click the blue full stop after the name and a
 * paper plane folds itself out of it, flies a looping route across the page
 * leaving a dotted blue line behind, and glides back into the dot.
 *
 * Home dispatches "egg:plane" with the dot's rectangle; everything else lives
 * here. Drawn in the same hand-made blue as the stickers.
 */

type Pt = [number, number];
type Rect = { left: number; top: number; width: number; height: number };

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** A Catmull-Rom spline through the points, as a cubic Bézier path. */
function spline(pts: Pt[]) {
  const p = [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const c = [
      p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6,
    ];
    d += `C${c[0].toFixed(1)} ${c[1].toFixed(1)} ${c[2].toFixed(1)} ${c[3].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** Out of the dot, across the page with one loop-the-loop, round the top, and home. */
function route(x0: number, y0: number): Pt[] {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const m = Math.min(W, H);
  const pts: Pt[] = [
    [x0, y0],
    [x0 - W * rand(0.03, 0.08), y0 - H * rand(0.14, 0.22)],
    [W * rand(0.68, 0.76), H * rand(0.56, 0.64)],
    [W * rand(0.52, 0.58), H * rand(0.44, 0.5)],
  ];
  // the loop: a full turn to the left, starting and ending at A
  const A = pts[pts.length - 1];
  const r = m * rand(0.07, 0.095);
  const h: Pt = [-0.86, -0.5];
  const n: Pt = [h[1], -h[0]];
  const c: Pt = [A[0] + n[0] * r, A[1] + n[1] * r];
  const th0 = Math.atan2(A[1] - c[1], A[0] - c[0]);
  const N = 7;
  for (let k = 1; k <= N; k++) {
    const th = th0 - (k * 2 * Math.PI) / N;
    pts.push([c[0] + Math.cos(th) * r, c[1] + Math.sin(th) * r]);
  }
  pts.push(
    [A[0] + h[0] * m * 0.28, A[1] + h[1] * m * 0.28],
    [W * rand(0.26, 0.34), H * rand(0.18, 0.26)],
    [W * rand(0.45, 0.5), H * rand(0.07, 0.11)],
    [W * rand(0.72, 0.8), H * rand(0.15, 0.22)],
    [W * rand(0.9, 0.95), H * rand(0.42, 0.5)],
    [x0 + W * 0.012, y0 - H * 0.2],
    [x0, y0],
  );
  return pts.map(([x, y]) => [clamp(x, 14, W - 14), clamp(y, 14, H + 40)] as Pt);
}

export function PlaneEgg() {
  const [flight, setFlight] = useState<{ x: number; y: number; id: number } | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    const on = (e: Event) => {
      if (busy.current) return;
      const r = (e as CustomEvent<Rect>).detail;
      busy.current = true;
      // the dot's ink sits low in its box
      setFlight({ x: r.left + r.width * 0.5, y: r.top + r.height * 0.87, id: Date.now() });
    };
    window.addEventListener("egg:plane", on);
    return () => window.removeEventListener("egg:plane", on);
  }, []);

  if (!flight) return null;
  return createPortal(
    <Flight
      key={flight.id}
      x={flight.x}
      y={flight.y}
      onDone={() => {
        busy.current = false;
        setFlight(null);
      }}
    />,
    document.body,
  );
}

function Flight({ x, y, onDone }: { x: number; y: number; onDone: () => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const ruler = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const trail = useRef<SVGGElement>(null);
  const plane = useRef<SVGGElement>(null);
  const d = useRef(spline(route(x, y))).current;
  const size = window.innerWidth < 640 ? 0.95 : 1.2;

  useEffect(() => {
    const root = svg.current;
    const path = ruler.current;
    if (!root || !path) return;

    const ring = (cx: number, cy: number, big = 5) => {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", String(cx));
      c.setAttribute("cy", String(cy));
      c.setAttribute("r", "10");
      c.setAttribute("fill", "none");
      c.setAttribute("stroke", "var(--blue)");
      c.setAttribute("stroke-width", "1.2");
      c.style.transformBox = "fill-box";
      c.style.transformOrigin = "center";
      root.appendChild(c);
      const a = c.animate(
        [{ transform: "scale(0.3)", opacity: 0.7 }, { transform: `scale(${big})`, opacity: 0 }],
        { duration: 1200, easing: "cubic-bezier(.22,1,.36,1)" },
      );
      a.onfinish = () => c.remove();
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      ring(x, y);
      sfx.land();
      const id = window.setTimeout(onDone, 1300);
      return () => window.clearTimeout(id);
    }

    const len = path.getTotalLength();
    const dur = clamp(len / 430, 4.6, 8);
    if (reveal.current) {
      reveal.current.style.strokeDasharray = String(len);
      reveal.current.style.strokeDashoffset = String(len);
    }
    const heads = [0.22, 0.45, 0.7];
    let heard = 0;
    let angle = 0;
    let started = false;
    let t0 = 0;
    let raf = 0;
    let end = 0;

    ring(x, y);
    sfx.launch();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!t0) t0 = now;
      const t = clamp((now - t0) / 1000 / dur, 0, 1);
      const p = 0.5 * t + 0.5 * smooth(t); // gentle at both ends
      const L = len * p;
      const pt = path.getPointAtLength(L);
      const a = path.getPointAtLength(Math.max(0, L - 5));
      const b = path.getPointAtLength(Math.min(len, L + 5));
      const want = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      if (!started) {
        angle = want;
        started = true;
      }
      const dlt = ((((want - angle) % 360) + 540) % 360) - 180;
      angle += dlt * 0.3;
      const s = (0.18 + 0.82 * smooth(clamp(p / 0.07, 0, 1))) * (0.18 + 0.82 * smooth(clamp((1 - p) / 0.07, 0, 1)));
      // a lazy bank as it banks through turns
      const roll = clamp(dlt * 2.4, -50, 50);
      plane.current?.setAttribute(
        "transform",
        `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${(s * size).toFixed(3)} ${(s * size * (1 - Math.min(0.45, Math.abs(roll) / 110))).toFixed(3)})`,
      );
      if (reveal.current) reveal.current.style.strokeDashoffset = String(len * (1 - p));
      if (heard < heads.length && p > heads[heard]) sfx.glide(heard++);

      if (t >= 1 && !end) {
        end = 1;
        cancelAnimationFrame(raf);
        ring(x, y, 4);
        sfx.land();
        plane.current?.setAttribute("opacity", "0");
        if (trail.current) trail.current.style.opacity = "0";
        window.setTimeout(onDone, 2000);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[44]">
      <svg ref={svg} width="100%" height="100%" className="absolute inset-0 overflow-visible text-blue">
        <defs>
          <mask id="egg-trail" maskUnits="userSpaceOnUse" x="-50" y="-50" width="4000" height="4000">
            <path ref={reveal} d={d} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" style={{ strokeDasharray: 99999, strokeDashoffset: 99999 }} />
          </mask>
          <filter id="egg-haze" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>

        <path ref={ruler} d={d} fill="none" stroke="none" />
        <g ref={trail} style={{ transition: "opacity 1.8s ease" }} mask="url(#egg-trail)">
          <path d={d} fill="none" stroke="var(--blue)" strokeWidth={6} strokeOpacity={0.1} filter="url(#egg-haze)" />
          <path d={d} fill="none" stroke="var(--blue)" strokeWidth={1.5} strokeOpacity={0.6} strokeLinecap="round" strokeDasharray="0.1 7" />
        </g>

        <g ref={plane} transform={`translate(${x} ${y}) scale(0)`}>
          <g filter="url(#egg-haze)" opacity={0.5} transform="translate(-3 1)">
            <path d="M17 0 L-13 -9 L-4 0 L-10 8 Z" fill="var(--blue)" />
          </g>
          <path d="M17 0 L-13 -9 L-4 0 Z" fill="var(--bg)" stroke="var(--blue)" strokeWidth={1.2} strokeLinejoin="round" />
          <path d="M17 0 L-4 0 L-10 8 Z" fill="var(--bg)" stroke="var(--blue)" strokeWidth={1.2} strokeLinejoin="round" />
          <path d="M17 0 L-4 0 L-10 8 Z" fill="var(--blue)" fillOpacity={0.2} />
          <path d="M-4 0 L-7.5 3.4" fill="none" stroke="var(--blue)" strokeWidth={1} strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
