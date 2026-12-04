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

type Box = { l: number; t: number; r: number; b: number };

/** The things on the page the plane should stay clear of. */
function obstacles(): Box[] {
  const out: Box[] = [];
  document.querySelectorAll('[data-egg], [data-cursor="open"], [data-cursor="drag"]').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 4 && r.height > 4) out.push({ l: r.left, t: r.top, r: r.right, b: r.bottom });
  });
  return out;
}

/** Distance from a point to the nearest obstacle (0 when inside one). */
function clearance(x: number, y: number, boxes: Box[]) {
  let m = Infinity;
  for (const b of boxes) {
    const d = Math.hypot(Math.max(b.l - x, 0, x - b.r), Math.max(b.t - y, 0, y - b.b));
    if (d < m) m = d;
  }
  return m;
}

/** Points along the same spline the path is drawn with. */
function sampleSpline(pts: Pt[], per = 8): Pt[] {
  const p = [pts[0], ...pts, pts[pts.length - 1]];
  const out: Pt[] = [];
  for (let i = 1; i < p.length - 2; i++) {
    const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const u = 1 - t;
      out.push([
        u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0],
        u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1],
      ]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function lengthOf(pts: Pt[]) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return L;
}

/**
 * Out of the dot, through the empty parts of the page, and home.
 *
 * The page is turned into a grid whose cells cost more the closer they are to
 * anything. A least-cost search finds a corridor out to a far, roomy spot and
 * a different one back (cells near the outward leg are made dearer), the
 * result is smoothed into a spline, and the one loop-the-loop goes where the
 * path has the most room. Several far goals are tried; the best path wins.
 */
function route(x0: number, y0: number): Pt[] {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const boxes = obstacles();
  const G = 12;
  const cols = Math.ceil(W / G);
  const rows = Math.ceil(H / G);
  const HARD = 9; // never closer than this
  const PAD = 13; // judged against this
  const CAP = 90;
  const loopR = clamp(Math.min(W, H) * 0.032, 16, 28);

  const clr = new Float32Array(cols * rows);
  const room = new Float32Array(cols * rows); // clearance from things only, for the hard limit
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = (i + 0.5) * G;
      const y = (j + 0.5) * G;
      const c = Math.min(CAP, clearance(x, y, boxes));
      room[j * cols + i] = c;
      // the screen's edges count as obstacles for the cost, so paths prefer the interior
      clr[j * cols + i] = Math.min(c, Math.min(x, W - x, y) * 0.9 + 6);
    }
  }
  const ok = (i: number, j: number) => i >= 1 && j >= 1 && i < cols - 1 && j < rows - 2 && room[j * cols + i] >= HARD;
  const cell = (x: number, y: number): [number, number] => [clamp(Math.floor(x / G), 0, cols - 1), clamp(Math.floor(y / G), 0, rows - 1)];
  const centre = (i: number, j: number): Pt => [(i + 0.5) * G, (j + 0.5) * G];

  // start: the nearest free cell at or above the dot
  let [si, sj] = cell(x0, y0 - 40);
  for (let r = 0; r < 14 && !ok(si, sj); r++) sj = Math.max(1, sj - 1);
  const start = sj * cols + si;

  /** Least-cost search from `from`: costs and parents for every reachable cell. */
  const dijkstra = (from: number, avoid?: Uint8Array) => {
    const dist = new Float64Array(cols * rows).fill(Infinity);
    const par = new Int32Array(cols * rows).fill(-1);
    const heap: [number, number][] = [[0, from]];
    dist[from] = 0;
    const push = (e: [number, number]) => {
      heap.push(e);
      let k = heap.length - 1;
      while (k > 0) {
        const up = (k - 1) >> 1;
        if (heap[up][0] <= heap[k][0]) break;
        [heap[up], heap[k]] = [heap[k], heap[up]];
        k = up;
      }
    };
    const pop = () => {
      const top = heap[0];
      const last = heap.pop()!;
      if (heap.length) {
        heap[0] = last;
        let k = 0;
        for (;;) {
          const l = 2 * k + 1;
          const r = l + 1;
          let m = k;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === k) break;
          [heap[m], heap[k]] = [heap[k], heap[m]];
          k = m;
        }
      }
      return top;
    };
    while (heap.length) {
      const [d, u] = pop();
      if (d > dist[u]) continue;
      const ui = u % cols;
      const uj = (u / cols) | 0;
      for (let dj = -1; dj <= 1; dj++) {
        for (let di = -1; di <= 1; di++) {
          if (!di && !dj) continue;
          const vi = ui + di;
          const vj = uj + dj;
          if (!ok(vi, vj)) continue;
          const v = vj * cols + vi;
          const room = 1 - clr[v] / CAP; // 0 in the open, 1 hugging something
          const step = (di && dj ? 1.414 : 1) * (1 + 7 * room * room + (avoid && avoid[v] ? 5 : 0));
          if (d + step < dist[v]) {
            dist[v] = d + step;
            par[v] = u;
            push([d + step, v]);
          }
        }
      }
    }
    return { dist, par };
  };
  const trace = (par: Int32Array, to: number) => {
    const out: number[] = [];
    for (let c = to; c !== -1; c = par[c]) out.push(c);
    return out.reverse();
  };

  const out = dijkstra(start);
  // goals: reachable cells that are far (in path cost) from the start and not squeezed
  let maxCost = 0;
  for (let c = 0; c < out.dist.length; c++) if (out.dist[c] < Infinity && out.dist[c] > maxCost) maxCost = out.dist[c];
  const goals: number[] = [];
  for (let n = 0; n < 3000 && goals.length < 14; n++) {
    const c = Math.floor(Math.random() * out.dist.length);
    if (out.dist[c] >= maxCost * 0.55 && out.dist[c] < Infinity && clr[c] >= 36) goals.push(c);
  }
  if (!goals.length) {
    for (let c = 0; c < out.dist.length && goals.length < 14; c++) if (out.dist[c] >= maxCost * 0.4 && out.dist[c] < Infinity && Math.random() < 0.05) goals.push(c);
  }

  /** How far the path cuts into the keep-clear margins (summed over samples), and its length. */
  const evaluate = (pts: Pt[]) => {
    const s = sampleSpline(pts);
    const lo = Math.floor(s.length * 0.06);
    const hi = Math.ceil(s.length * 0.94);
    let depth = 0;
    for (let i = lo; i < hi; i++) {
      const [x, y] = s[i];
      if (x < 12 || x > W - 12 || y < 12) depth += 25;
      else depth += Math.max(0, PAD - clearance(x, y, boxes));
    }
    // total turning, so gentle curves beat jittery ones
    let turn = 0;
    for (let i = 2; i < s.length; i++) {
      const a1 = Math.atan2(s[i - 1][1] - s[i - 2][1], s[i - 1][0] - s[i - 2][0]);
      const a2 = Math.atan2(s[i][1] - s[i - 1][1], s[i][0] - s[i - 1][0]);
      turn += Math.abs(((((a2 - a1) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
    }
    return { depth, L: lengthOf(s), turn };
  };

  /** Every `every` cells, then `passes` relaxing sweeps so the grid's stair-steps and corners melt away. */
  const smoothPts = (cells: number[], every: number, passes: number): Pt[] => {
    const pts: Pt[] = [];
    cells.forEach((c, k) => {
      if (k % every === 0 || k === cells.length - 1) pts.push(centre(c % cols, (c / cols) | 0));
    });
    for (let pass = 0; pass < passes; pass++) {
      for (let k = 1; k < pts.length - 1; k++) {
        pts[k] = [(pts[k - 1][0] + 2 * pts[k][0] + pts[k + 1][0]) / 4, (pts[k - 1][1] + 2 * pts[k][1] + pts[k + 1][1]) / 4];
      }
    }
    return pts;
  };

  let best: Pt[] | null = null;
  let bestScore = Infinity;
  for (const g of goals) {
    const go = trace(out.par, g);
    const avoid = new Uint8Array(cols * rows);
    for (const c of go) {
      const ci = c % cols;
      const cj = (c / cols) | 0;
      for (let dj = -4; dj <= 4; dj++) for (let di = -4; di <= 4; di++) {
        const i = ci + di;
        const j = cj + dj;
        if (i >= 0 && j >= 0 && i < cols && j < rows) avoid[j * cols + i] = 1;
      }
    }
    const back = dijkstra(g, avoid);
    if (back.dist[start] === Infinity) continue;
    const home = trace(back.par, start); // g -> start
    const cells = [...go, ...home.slice(1)];
    for (const [every, passes] of [[3, 2], [4, 3], [5, 4]]) {
      let pts = smoothPts(cells, every, passes);
      pts = [[x0, y0], ...pts, [x0, y0]];

      // the loop: where the path has the most room, if there is enough
      const mid = pts.map((p, i) => ({ p, i, c: clearance(p[0], p[1], boxes) })).filter((e) => e.i > 2 && e.i < pts.length - 3);
      mid.sort((a, b) => b.c - a.c);
      const spot = mid[0];
      let withLoop: Pt[] = pts;
      if (spot && spot.c >= PAD + loopR + 6) {
        const prev = pts[spot.i - 1];
        const A = spot.p;
        let hx = A[0] - prev[0];
        let hy = A[1] - prev[1];
        const hl = Math.hypot(hx, hy) || 1;
        hx /= hl;
        hy /= hl;
        const left: Pt = [A[0] + hy * loopR, A[1] - hx * loopR];
        const right: Pt = [A[0] - hy * loopR, A[1] + hx * loopR];
        const sgn = clearance(left[0], left[1], boxes) >= clearance(right[0], right[1], boxes) ? 1 : -1;
        const c: Pt = sgn === 1 ? left : right;
        const th0 = Math.atan2(A[1] - c[1], A[0] - c[0]);
        const loop: Pt[] = [];
        const N = 7;
        for (let k = 1; k <= N; k++) {
          const th = th0 - sgn * ((k * 2 * Math.PI) / N);
          loop.push([c[0] + Math.cos(th) * loopR, c[1] + Math.sin(th) * loopR]);
        }
        withLoop = [...pts.slice(0, spot.i + 1), ...loop, [A[0] + hx * loopR * 1.5, A[1] + hy * loopR * 1.5], ...pts.slice(spot.i + 1)];
      }
      for (const cand of withLoop === pts ? [pts] : [withLoop, pts]) {
        const e = evaluate(cand);
        const hasLoop = cand !== pts;
        const score = e.depth * 1.5 - Math.min(e.L, W * 2.6) / 30 + (e.turn - (hasLoop ? 2 * Math.PI : 0)) * 3 + (hasLoop ? -8 : 0);
        if (score < bestScore) {
          bestScore = score;
          best = cand;
        }
      }
    }
  }

  return (best ?? [[x0, y0], [x0, y0 - 120], [W * 0.5, H * 0.3], [x0, y0 - 140], [x0, y0]]).map(
    ([x, y]) => [clamp(x, 8, W - 8), clamp(y, 8, H + 40)] as Pt,
  );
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
