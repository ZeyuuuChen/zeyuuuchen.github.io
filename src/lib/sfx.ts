/**
 * Interaction sounds, synthesised with Web Audio (no files). They share the
 * score's key (A minor pentatonic) and its soft, felt-and-glass character, so
 * they sit inside the music instead of on top of it.
 *
 * They are independent of the score: they play whether or not the music is
 * on (browsers only allow sound after the first click or key press, so they
 * start from then). Everything is quiet by design.
 */

// A minor pentatonic, A4 up to E6: hovers and ticks choose from here.
const HIGH = [69, 72, 74, 76, 79, 81, 84, 86, 88];
// low chord tones for presses
const LOW = [57, 60, 64, 67];

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const rand = (a: number, b: number) => a + Math.random() * (b - a);

let ctx: AudioContext | null = null;
let bus: GainNode;
let verb: GainNode;
let lastAt = -1;
let walk = 4; // hover melody wanders along HIGH
let unlocked = false; // the browser allows sound only after a user gesture

if (typeof window !== "undefined") {
  const unlock = () => {
    unlocked = true;
    for (const t of ["pointerdown", "keydown", "touchend"]) window.removeEventListener(t, unlock, true);
    audio(); // create and resume inside the gesture
  };
  for (const t of ["pointerdown", "keydown", "touchend"]) window.addEventListener(t, unlock, { capture: true, passive: true });
}

function audio() {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: "interactive" });
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.ratio.value = 3;
    bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(comp).connect(ctx.destination);

    // a small bright room
    const conv = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    conv.buffer = buf;
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 3600;
    verb = ctx.createGain();
    verb.gain.value = 0.55;
    verb.connect(conv).connect(tone).connect(bus);
  }
  if (ctx.state !== "running") ctx.resume().catch(() => {});
  return ctx;
}

/** Only sound once the browser allows it; keep a little air between sounds. */
function ready(gap = 0.05) {
  if (!unlocked) return null;
  const c = audio();
  if (c.state !== "running" || c.currentTime - lastAt < gap) return null;
  lastAt = c.currentTime;
  return c;
}

function send(c: AudioContext, node: AudioNode, pan: number, wet = 0.5) {
  const p = c.createStereoPanner();
  p.pan.value = pan;
  node.connect(p);
  p.connect(bus);
  const w = c.createGain();
  w.gain.value = wet;
  p.connect(w).connect(verb);
}

/** A glassy little tick: a sine with a faint octave, gone quickly. */
function tick(c: AudioContext, m: number, vol: number, pan: number, len = 0.28) {
  const t = c.currentTime;
  const env = c.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(vol, t + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, t + len);
  const a = c.createOscillator();
  a.frequency.value = hz(m);
  const b = c.createOscillator();
  b.frequency.value = hz(m) * 2;
  const bg = c.createGain();
  bg.gain.value = 0.18;
  a.connect(env);
  b.connect(bg).connect(env);
  send(c, env, pan, 0.6);
  for (const o of [a, b]) {
    o.start(t);
    o.stop(t + len + 0.05);
  }
}

/** A soft felt pluck: triangle through a closing low-pass. */
function pluck(c: AudioContext, m: number, vol: number, pan: number, len = 0.8, at = 0) {
  const t = c.currentTime + at;
  const env = c.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(vol, t + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, t + len);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(2200, t);
  lp.frequency.exponentialRampToValueAtTime(500, t + len * 0.7);
  lp.connect(env);
  const a = c.createOscillator();
  a.type = "triangle";
  a.frequency.value = hz(m);
  const b = c.createOscillator();
  b.type = "sine";
  b.frequency.value = hz(m) / 2;
  const bg = c.createGain();
  bg.gain.value = 0.5;
  a.connect(lp);
  b.connect(bg).connect(lp);
  send(c, env, pan, 0.5);
  for (const o of [a, b]) {
    o.start(t);
    o.stop(t + len + 0.05);
  }
}

export const sfx = {
  /** Pointer slides onto a link or button: one soft tick, a step along the scale. */
  hover() {
    const c = ready(0.07);
    if (!c) return;
    walk = Math.max(0, Math.min(HIGH.length - 1, walk + Math.round(rand(-2, 2))));
    tick(c, HIGH[walk], rand(0.022, 0.032), rand(-0.4, 0.4));
  },

  /** Hover on something you can pick up or open: a slightly warmer, lower tick. */
  hoverTagged() {
    const c = ready(0.07);
    if (!c) return;
    tick(c, 62 + [0, 2, 5, 7][Math.floor(Math.random() * 4)] + 12, 0.034, rand(-0.3, 0.3), 0.4);
  },

  /** A press: a low felt pluck and a bright tick on top. */
  click() {
    const c = ready(0.04);
    if (!c) return;
    pluck(c, LOW[Math.floor(Math.random() * LOW.length)], 0.07, rand(-0.2, 0.2), 0.7);
    tick(c, 81, 0.025, rand(-0.3, 0.3), 0.2);
  },

  /** Grabbing a draggable: a low, soft thud. */
  grab() {
    const c = ready(0.08);
    if (!c) return;
    const t = c.currentTime;
    const env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.14, t + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    const o = c.createOscillator();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(58, t + 0.28);
    o.connect(env);
    send(c, env, 0, 0.25);
    o.start(t);
    o.stop(t + 0.4);
  },

  /** Letting go: a small rising pair of ticks. */
  release() {
    const c = ready(0.08);
    if (!c) return;
    tick(c, 76, 0.03, -0.2, 0.3);
    setTimeout(() => ctx && ctx.state === "running" && tick(ctx, 81, 0.028, 0.2, 0.34), 70);
  },

  /** The paper plane lets go: a crisp fold, then a short rising breath and a bright pluck. */
  launch() {
    const c = ready(0.1);
    if (!c) return;
    const t = c.currentTime;
    tick(c, 93, 0.028, 0.1, 0.12);
    const len = Math.floor(c.sampleRate * 0.7);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(500, t);
    bp.frequency.exponentialRampToValueAtTime(3200, t + 0.55);
    const env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.035, t + 0.18);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
    src.connect(bp).connect(env);
    send(c, env, 0.3, 0.6);
    src.start(t);
    pluck(c, 76, 0.045, 0.2, 1.1, 0.04);
  },

  /** A glassy note along the flight; `i` climbs the pentatonic. */
  glide(i: number) {
    const c = ready(0.2);
    if (!c) return;
    tick(c, [81, 84, 88, 91][i % 4], 0.03, [-0.4, 0.3, -0.2, 0.4][i % 4], 0.7);
  },

  /** Touching down: two soft chimes, a fifth apart. */
  land() {
    const c = ready(0.2);
    if (!c) return;
    tick(c, 81, 0.045, -0.15, 0.9);
    setTimeout(() => ctx && ctx.state === "running" && tick(ctx, 88, 0.04, 0.15, 1.1), 130);
    pluck(c, 57, 0.05, 0, 1.4, 0.02);
  },

  /** Changing page: a breath of filtered air and a soft open fifth. */
  page() {
    const c = ready(0.3);
    if (!c) return;
    const t = c.currentTime;
    // the breath: noise through a band that sweeps upward
    const len = Math.floor(c.sampleRate * 0.9);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(350, t);
    bp.frequency.exponentialRampToValueAtTime(2200, t + 0.7);
    const env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.045, t + 0.28);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
    src.connect(bp).connect(env);
    send(c, env, 0, 0.7);
    src.start(t);
    // the fifth: A3 and E4, felt
    pluck(c, 57, 0.06, -0.15, 1.3, 0.1);
    pluck(c, 64, 0.05, 0.15, 1.3, 0.2);
  },
};

/** The nearest thing under the pointer that deserves a sound. */
export const INTERACTIVE = "a, button, [role='button'], [role='link'], label, select, summary";
