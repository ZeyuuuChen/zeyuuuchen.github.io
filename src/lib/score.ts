/**
 * "Haze": the site's score, composed live in the browser with Web Audio.
 *
 * Nothing is recorded. A slow chord walk in D (Lydian colours) is held by a
 * soft, round pad and a sine bass; over it a soft felt-piano voice wanders
 * the pentatonic in loose phrases, with the odd high bell. Everything runs
 * through a long generated reverb and a quiet dotted-eighth echo, so it never
 * plays the same way twice.
 *
 * API: score.toggle() / play() / pause(), score.playing. State changes are
 * broadcast as a "score:state" CustomEvent<boolean>; a "score:toggle" event
 * on window also toggles (the Life page uses it).
 */

const BEAT = 60 / 58; // seconds per beat: slow, unhurried
const EIGHTH = BEAT / 2;
const CHORD_STEPS = 24; // eighths per chord: three slow bars
const LOOKAHEAD = 1.6; // seconds scheduled ahead (survives background-tab throttling)

type Chord = { name: string; bass: number; pad: number[]; tones: number[]; next: number[] };

// MIDI numbers. tones = pitch classes the melody leans on over this chord.
const CHORDS: Chord[] = [
  { name: "Dmaj9", bass: 38, pad: [50, 57, 61, 64, 66], tones: [2, 6, 9, 1, 4], next: [2, 2, 3, 4] },
  { name: "Bm11", bass: 35, pad: [47, 54, 57, 62, 64], tones: [11, 2, 6, 9, 4], next: [2, 3] },
  { name: "Gmaj7#11", bass: 31, pad: [43, 50, 54, 59, 61], tones: [7, 11, 2, 6, 1], next: [0, 0, 3, 1] },
  { name: "Asus2", bass: 33, pad: [45, 52, 59, 61, 64], tones: [9, 11, 4, 1], next: [0, 2] },
  { name: "Em9", bass: 28, pad: [40, 47, 54, 55, 62], tones: [4, 7, 11, 2, 6], next: [3, 2] },
];

// D major pentatonic plus G and C#, from F#4 to D6: a mid, warm register.
const SCALE = [66, 69, 71, 73, 74, 76, 78, 79, 81, 83, 85, 86];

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
  chord = 0;
  note = 4; // index into SCALE
  phrase = true;

  constructor() {
    const ctx = new AudioContext({ latencyHint: "playback" });
    this.ctx = ctx;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    comp.attack.value = 0.02;
    comp.release.value = 0.4;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(comp).connect(ctx.destination);

    this.dry = ctx.createGain();
    this.dry.gain.value = 0.62;
    this.dry.connect(this.master);

    // reverb: a long stereo tail of decaying noise, darkened
    const conv = ctx.createConvolver();
    conv.buffer = this.impulse(5.5, 2.6);
    const verbTone = ctx.createBiquadFilter();
    verbTone.type = "lowpass";
    verbTone.frequency.value = 3000;
    this.verb = ctx.createGain();
    this.verb.gain.value = 0.62;
    this.verb.connect(conv).connect(verbTone).connect(this.master);

    // echo: dotted eighth, soft and filtered, feeding the reverb too
    const delay = ctx.createDelay(2);
    delay.delayTime.value = EIGHTH * 1.5;
    const fb = ctx.createGain();
    fb.gain.value = 0.28;
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 1600;
    this.echo = ctx.createGain();
    this.echo.gain.value = 0.12;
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
  piano(m: number, at: number, vel: number, pan = rand(-0.35, 0.35)) {
    const { ctx } = this;
    const f = hz(m);
    const len = 2.4 + (96 - m) * 0.07; // low notes ring longer
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(vel * 0.2, at + 0.014);
    env.gain.exponentialRampToValueAtTime(vel * 0.09, at + 0.5);
    env.gain.exponentialRampToValueAtTime(0.0001, at + len);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.4;
    lp.frequency.setValueAtTime(850 + vel * 1700, at);
    lp.frequency.exponentialRampToValueAtTime(520, at + len * 0.6);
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

    this.out(env, pan, 1, 0.6);
    for (const o of [a, b, h]) {
      o.start(at);
      o.stop(at + len + 0.05);
    }
  }

  /** A high glassy bell, very quiet, for sparkle. */
  bell(m: number, at: number, vel: number) {
    const { ctx } = this;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(vel * 0.035, at + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 3.2);
    const car = ctx.createOscillator();
    car.frequency.value = hz(m);
    const mod = ctx.createOscillator();
    mod.frequency.value = hz(m) * 3.5;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(hz(m) * 0.6, at);
    depth.gain.exponentialRampToValueAtTime(1, at + 1.5);
    mod.connect(depth).connect(car.frequency);
    car.connect(env);
    this.out(env, rand(-0.7, 0.7), 1.4, 1);
    for (const o of [car, mod]) {
      o.start(at);
      o.stop(at + 3.3);
    }
  }

  /** The held chord: soft detuned triangles through a slowly breathing low-pass. */
  pad(c: Chord, at: number, dur: number) {
    const { ctx } = this;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.06, at + 4);
    env.gain.setValueAtTime(0.06, at + dur);
    env.gain.linearRampToValueAtTime(0, at + dur + 6);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(380, at);
    lp.frequency.linearRampToValueAtTime(rand(650, 850), at + dur * 0.6);
    lp.frequency.linearRampToValueAtTime(400, at + dur + 6);
    lp.connect(env);
    this.out(env, 0, 1.1);

    const end = at + dur + 6.1;
    for (const m of c.pad) {
      for (const cents of [-7, 6]) {
        const o = ctx.createOscillator();
        o.type = "triangle";
        o.frequency.value = hz(m);
        o.detune.value = cents + rand(-2, 2);
        const g = ctx.createGain();
        g.gain.value = 0.3;
        o.connect(g).connect(lp);
        o.start(at);
        o.stop(end);
      }
    }

    // bass: a round sine under it all
    const b = ctx.createOscillator();
    b.frequency.value = hz(c.bass);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0, at);
    bg.gain.linearRampToValueAtTime(0.075, at + 2);
    bg.gain.setValueAtTime(0.075, at + dur);
    bg.gain.linearRampToValueAtTime(0, at + dur + 4);
    b.connect(bg);
    this.out(bg, 0, 0.3);
    b.start(at);
    b.stop(at + dur + 4.1);
  }

  /** Walk the melody one step: mostly small moves, leaning on chord tones on strong beats. */
  nextNote(strong: boolean) {
    const tones = CHORDS[this.chord].tones;
    const options: number[] = [];
    for (let d = -2; d <= 2; d++) {
      const i = this.note + d;
      if (i < 0 || i >= SCALE.length) continue;
      const w = (d === 0 ? 0.4 : 1 / Math.abs(d)) * (strong && tones.includes(SCALE[i] % 12) ? 3 : 1);
      for (let k = 0; k < Math.round(w * 4); k++) options.push(i);
    }
    // drift back toward the middle of the range
    if (this.note > 9) options.push(this.note - 1, this.note - 2);
    if (this.note < 2) options.push(this.note + 1, this.note + 2);
    this.note = pick(options);
    return SCALE[this.note];
  }

  tick = () => {
    const { ctx } = this;
    while (this.t < ctx.currentTime + LOOKAHEAD) {
      const s = this.step % CHORD_STEPS;
      const at = this.t;

      if (s === 0) {
        if (this.step > 0) this.chord = pick(CHORDS[this.chord].next);
        const c = CHORDS[this.chord];
        this.pad(c, at, CHORD_STEPS * EIGHTH);
        this.phrase = Math.random() < 0.6;
        // a low chord-tone on the downbeat, now and then
        if (Math.random() < 0.6) this.piano(c.pad[1], at + 0.02, rand(0.25, 0.38), -0.2);
        if (Math.random() < 0.1) {
          const base = pick([81, 83, 85, 86]);
          [0, 1, 2].forEach((k) => this.bell(base + [0, 5, 9][k], at + EIGHTH * (4 + k), 0.7));
        }
      }

      const onBeat = s % 2 === 0;
      const strong = s % 8 === 0;
      const p = this.phrase ? (strong ? 0.6 : onBeat ? 0.26 : 0.05) : strong ? 0.18 : 0.03;
      if (Math.random() < p) {
        const m = this.nextNote(onBeat);
        const when = at + rand(-0.012, 0.018) + (onBeat ? 0 : EIGHTH * 0.08); // a touch of swing
        const vel = (strong ? rand(0.45, 0.65) : rand(0.3, 0.5)) * (this.phrase ? 1 : 0.8);
        this.piano(m, when, vel);
        // sometimes a third or sixth below, like a second hand
        if (strong && Math.random() < 0.2 && this.note > 2) this.piano(SCALE[this.note - 2], when + 0.01, vel * 0.6);
      }

      this.step++;
      this.t += EIGHTH;
    }
  };

  async start() {
    const { ctx } = this;
    if (ctx.state !== "running") await ctx.resume();
    this.step = 0;
    this.t = ctx.currentTime + 0.12;
    this.tick();
    clearInterval(this.timer);
    this.timer = window.setInterval(this.tick, 200);
    const g = this.master.gain;
    g.cancelScheduledValues(ctx.currentTime);
    g.setValueAtTime(g.value, ctx.currentTime);
    g.linearRampToValueAtTime(1.4, ctx.currentTime + 4);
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
