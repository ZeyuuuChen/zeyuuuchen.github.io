/**
 * The site's score, composed live in the browser with Web Audio. Original
 * material, nothing recorded.
 *
 * The mood: a patient, spacious A-minor piece. A rolling 6/8 piano arpeggio
 * circles a slowly turning chord loop; an organ-like swell breathes under it
 * and a faint clock ticks far away. Over a few minutes it builds (more notes,
 * a slow high line, a deeper low octave) and then settles back to almost
 * nothing, and begins again. Small random choices keep every pass different.
 *
 * API: score.toggle() / play() / pause(), score.playing. State changes are
 * broadcast as a "score:state" CustomEvent<boolean>; a "score:toggle" event
 * on window also toggles (the Life page uses it).
 */

const EIGHTH = 60 / 156; // 6/8 with the dotted quarter at 52: slow and rolling
const BAR = 6; // eighths per bar
const CHORD_STEPS = BAR * 2; // two bars per chord
const SWELL = 36; // chords per build-and-fall cycle
const LOOKAHEAD = 1.6; // seconds scheduled ahead (survives background-tab throttling)

type Chord = {
  bass: number; // low root
  arp: number[]; // the arpeggio's rolling pool, low to high
  high: number[]; // notes for the slow high line
  organ: number[];
};

// MIDI numbers. Loop: Am – F – C – G, with a Dm colour and a sus on the way.
const CHORDS: Record<string, Chord> = {
  Am: { bass: 33, arp: [57, 60, 64, 67, 69], high: [72, 76, 79, 81, 84], organ: [45, 52, 57, 60, 64] },
  F: { bass: 29, arp: [53, 57, 60, 64, 65], high: [72, 76, 77, 81, 84], organ: [41, 48, 53, 57, 60] },
  C: { bass: 36, arp: [55, 60, 64, 67, 72], high: [72, 76, 79, 83, 84], organ: [48, 55, 60, 64, 67] },
  G: { bass: 31, arp: [55, 59, 62, 67, 69], high: [71, 74, 79, 81, 83], organ: [43, 50, 55, 59, 62] },
  Dm: { bass: 38, arp: [57, 62, 65, 69, 72], high: [74, 77, 81, 84, 86], organ: [50, 57, 62, 65, 69] },
  Gsus: { bass: 31, arp: [55, 60, 62, 67, 69], high: [72, 74, 79, 81, 84], organ: [43, 50, 55, 60, 62] },
};
const LOOP = ["Am", "F", "C", "G"];

// Arpeggio shapes over 6 eighths: indexes into the chord's arp pool.
const SHAPES = [
  [0, 2, 3, 2, 4, 2],
  [0, 1, 2, 3, 2, 1],
  [0, 2, 1, 3, 2, 4],
  [1, 2, 3, 4, 3, 2],
];

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

class Engine {
  ctx: AudioContext;
  master: GainNode;
  dry: GainNode;
  verb: GainNode;
  echo: GainNode;
  timer = 0;
  step = 0;
  t = 0; // audio time of the next eighth
  chordNo = 0;
  chord: Chord = CHORDS.Am;
  shape = SHAPES[0];
  lvl = 0; // 0..1, where we are in the build
  highAt = -1;

  constructor() {
    const ctx = new AudioContext({ latencyHint: "playback" });
    this.ctx = ctx;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    comp.attack.value = 0.03;
    comp.release.value = 0.5;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(comp).connect(ctx.destination);

    this.dry = ctx.createGain();
    this.dry.gain.value = 0.6;
    this.dry.connect(this.master);

    // a big dark hall: long decaying noise, rolled off
    const conv = ctx.createConvolver();
    conv.buffer = this.impulse(6.5, 2.4);
    const verbTone = ctx.createBiquadFilter();
    verbTone.type = "lowpass";
    verbTone.frequency.value = 3200;
    this.verb = ctx.createGain();
    this.verb.gain.value = 0.62;
    this.verb.connect(conv).connect(verbTone).connect(this.master);

    // echo: dotted quarter, dark, feeding the hall too
    const delay = ctx.createDelay(2);
    delay.delayTime.value = EIGHTH * 3;
    const fb = ctx.createGain();
    fb.gain.value = 0.3;
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 1500;
    this.echo = ctx.createGain();
    this.echo.gain.value = 0.14;
    this.echo.connect(delay);
    delay.connect(tone).connect(fb).connect(delay);
    tone.connect(this.master);
    tone.connect(this.verb);
  }

  impulse(seconds: number, decay: number) {
    const { ctx } = this;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  out(node: AudioNode, pan: number, verb = 1, echo = 0) {
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    node.connect(p);
    p.connect(this.dry);
    const v = this.ctx.createGain();
    v.gain.value = verb;
    p.connect(v).connect(this.verb);
    if (echo) {
      const e = this.ctx.createGain();
      e.gain.value = echo;
      p.connect(e).connect(this.echo);
    }
  }

  /** A soft felt-piano note: sine body, a filtered triangle, a quick hammer partial. */
  piano(m: number, at: number, vel: number, pan = rand(-0.3, 0.3), ring = 1) {
    const { ctx } = this;
    const f = hz(m);
    const len = (2.2 + (96 - m) * 0.06) * ring; // low notes ring longer
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(vel * 0.2, at + 0.012);
    env.gain.exponentialRampToValueAtTime(vel * 0.085, at + 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, at + len);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.4;
    lp.frequency.setValueAtTime(900 + vel * 1800, at);
    lp.frequency.exponentialRampToValueAtTime(540, at + len * 0.6);
    lp.connect(env);

    const a = ctx.createOscillator();
    a.type = "sine";
    a.frequency.value = f;
    const b = ctx.createOscillator();
    b.type = "triangle";
    b.frequency.value = f;
    b.detune.value = rand(-4, 4);
    const bg = ctx.createGain();
    bg.gain.value = 0.55;
    a.connect(lp);
    b.connect(bg).connect(lp);

    // hammer: the 4th partial, gone in a breath
    const h = ctx.createOscillator();
    h.type = "sine";
    h.frequency.value = f * 4;
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(vel * 0.02, at);
    hg.gain.exponentialRampToValueAtTime(0.0001, at + 0.12);
    h.connect(hg).connect(env);

    this.out(env, pan, 1, 0.5);
    for (const o of [a, b, h]) {
      o.start(at);
      o.stop(at + len + 0.05);
    }
  }

  /**
   * The organ: sine and triangle partials (8', 4', a fifth above) breathing
   * in and out under the chord, with a slow tremolo. `amt` is the build level.
   */
  organ(c: Chord, at: number, dur: number, amt: number) {
    const { ctx } = this;
    const peak = 0.045 + amt * 0.05;
    const rise = 3.5 + (1 - amt) * 1.5;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(peak, at + rise);
    env.gain.setValueAtTime(peak, at + dur - 0.5);
    env.gain.linearRampToValueAtTime(0, at + dur + 5);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(420, at);
    lp.frequency.linearRampToValueAtTime(700 + amt * 900, at + dur * 0.7);
    lp.frequency.linearRampToValueAtTime(420, at + dur + 5);

    // slow tremolo, like air moving through pipes
    const trem = ctx.createGain();
    trem.gain.value = 0.86;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.18 + Math.random() * 0.1;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0.14;
    lfo.connect(lfoDepth).connect(trem.gain);

    lp.connect(trem).connect(env);
    this.out(env, 0, 1.3);

    const end = at + dur + 5.1;
    lfo.start(at);
    lfo.stop(end);
    for (const [ratio, level, type] of [
      [1, 0.3, "triangle"],
      [2, 0.12, "sine"],
      [3, 0.05 + amt * 0.05, "sine"],
    ] as const) {
      for (const m of c.organ) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = hz(m) * ratio;
        o.detune.value = rand(-5, 5);
        const g = ctx.createGain();
        g.gain.value = level;
        o.connect(g).connect(lp);
        o.start(at);
        o.stop(end);
      }
    }

    // the low root: a round sine, doubled an octave down when it builds
    const root = (m: number, level: number) => {
      const b = ctx.createOscillator();
      b.frequency.value = hz(m);
      const bg = ctx.createGain();
      bg.gain.setValueAtTime(0, at);
      bg.gain.linearRampToValueAtTime(level, at + 2.5);
      bg.gain.setValueAtTime(level, at + dur);
      bg.gain.linearRampToValueAtTime(0, at + dur + 4);
      b.connect(bg);
      this.out(bg, 0, 0.25);
      b.start(at);
      b.stop(at + dur + 4.1);
    };
    root(c.bass, 0.06 + amt * 0.04);
    if (amt > 0.45) root(c.bass - 12, (amt - 0.45) * 0.14);
  }

  /** A faint clock far off: a dry, filtered click on the beat. */
  tick(at: number, amt: number) {
    const { ctx } = this;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1900;
    bp.Q.value = 3;
    const g = ctx.createGain();
    g.gain.value = 0.05 + (1 - amt) * 0.03;
    src.connect(bp).connect(g);
    this.out(g, 0.5, 0.9, 0.2);
    src.start(at);
  }

  /** One slow note of the high line: long, soft, on a chord tone. */
  highNote(c: Chord, at: number, amt: number) {
    const m = pick(c.high.slice(0, amt > 0.7 ? 5 : 4));
    this.piano(m, at, rand(0.45, 0.6) * (0.7 + amt * 0.5), rand(-0.1, 0.4), 1.5);
  }

  chordAt(n: number) {
    // mostly the loop; once in a while a Dm or a suspended G for colour
    const i = n % LOOP.length;
    if (i === 1 && Math.random() < 0.16) return CHORDS.Dm;
    if (i === 3 && Math.random() < 0.28) return CHORDS.Gsus;
    return CHORDS[LOOP[i]];
  }

  schedule = () => {
    const { ctx } = this;
    while (this.t < ctx.currentTime + LOOKAHEAD) {
      const s = this.step % CHORD_STEPS;
      const at = this.t;

      if (s === 0) {
        if (this.step > 0) this.chordNo++;
        this.chord = this.chordAt(this.chordNo);
        // build and fall: a raised cosine over SWELL chords, never quite silent
        const phase = (this.chordNo % SWELL) / SWELL;
        this.lvl = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
        this.organ(this.chord, at, CHORD_STEPS * EIGHTH, this.lvl);
        this.shape = pick(SHAPES);
        this.highAt = this.lvl > 0.35 ? pick([0, 3]) : -1;
      }

      const k = s % BAR;
      const amt = this.lvl;
      const strongBeat = k === 0 || k === 3;

      // the arpeggio: each eighth sounds with a probability that rises with the build
      const p = strongBeat ? 0.55 + amt * 0.45 : 0.28 + amt * 0.62;
      if (Math.random() < p) {
        const m = this.chord.arp[this.shape[k]] + (amt > 0.8 && k === 2 && Math.random() < 0.3 ? 12 : 0);
        const vel = (strongBeat ? 0.62 : 0.42) * (0.6 + amt * 0.5) * rand(0.9, 1.1);
        this.piano(m, at + rand(-0.006, 0.01), vel);
      }
      // the low octave announces each bar once there is some build
      if (k === 0 && amt > 0.3) this.piano(this.chord.bass + 12, at, 0.35 + amt * 0.25, -0.15, 1.3);
      // the slow high line: one note a chord, two near the peak
      if (this.highAt >= 0 && s === this.highAt) this.highNote(this.chord, at, amt);
      if (this.highAt >= 0 && amt > 0.6 && s === this.highAt + 6) this.highNote(this.chord, at, amt);
      // the clock, once a dotted quarter
      if (strongBeat) this.tick(at, amt);

      this.step++;
      this.t += EIGHTH;
    }
  };

  async start() {
    const { ctx } = this;
    if (ctx.state !== "running") await ctx.resume();
    this.step = 0;
    this.chordNo = 0;
    this.t = ctx.currentTime + 0.15;
    this.schedule();
    clearInterval(this.timer);
    this.timer = window.setInterval(this.schedule, 200);
    const g = this.master.gain;
    g.cancelScheduledValues(ctx.currentTime);
    g.setValueAtTime(g.value, ctx.currentTime);
    g.linearRampToValueAtTime(0.25, ctx.currentTime + 4);
  }

  stop() {
    const { ctx } = this;
    clearInterval(this.timer);
    const g = this.master.gain;
    g.cancelScheduledValues(ctx.currentTime);
    g.setValueAtTime(g.value, ctx.currentTime);
    g.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
    return new Promise<void>((r) =>
      setTimeout(() => {
        if (!score.playing) ctx.suspend().catch(() => {});
        r();
      }, 1300),
    );
  }
}

let engine: Engine | null = null;

function announce() {
  window.dispatchEvent(new CustomEvent("score:state", { detail: score.playing }));
}

export const score = {
  playing: false,
  play() {
    if (score.playing) return;
    engine ??= new Engine();
    score.playing = true;
    announce();
    engine.start().catch(() => {
      score.playing = false;
      announce();
    });
  },
  pause() {
    if (!score.playing || !engine) return;
    score.playing = false;
    announce();
    engine.stop();
  },
  toggle() {
    if (score.playing) score.pause();
    else score.play();
  },
};

if (typeof window !== "undefined") window.addEventListener("score:toggle", () => score.toggle());
