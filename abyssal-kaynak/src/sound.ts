export const cfg = Object.assign(
  {
    music: 0.32,
    sfx: 0.5,
    fov: 58,
    sensitivity: 1,
    muted: false,
    quality: "auto",
  },
  JSON.parse(localStorage.getItem("abyss-settings") || "{}"),
);
const music = new Audio("./harbor.mp3");
music.loop = true;
let ctx: AudioContext, wind: GainNode, lp: BiquadFilterNode;
export function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    const b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate),
      a = b.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    const n = ctx.createBufferSource();
    n.buffer = b;
    n.loop = true;
    wind = ctx.createGain();
    lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    n.connect(lp).connect(wind).connect(ctx.destination);
    n.start();
  }
  ctx.resume();
  music.volume = cfg.muted ? 0 : cfg.music;
  music.play().catch(() => {});
  localStorage.setItem("abyss-settings", JSON.stringify(cfg));
}
export function surf(t: number, under: boolean, storm: number) {
  if (!ctx) return;
  lp.frequency.value = under
    ? 125
    : 590 + 240 * Math.sin(t * 0.83) + 1200 * storm;
  wind.gain.value = cfg.muted
    ? 0
    : cfg.sfx * (0.22 + storm * 0.26 + 0.12 * Math.sin(t * 0.83));
  music.volume = cfg.muted ? 0 : cfg.music * (under ? 0.28 : 1);
}
export function beep(hz: number, end: number, len = 0.18) {
  if (!ctx || cfg.muted) return;
  const o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime;
  o.type = "triangle";
  o.frequency.value = hz;
  o.frequency.exponentialRampToValueAtTime(end, t + len);
  g.gain.setValueAtTime(0.36 * cfg.sfx, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(t + len);
}
const battle = new Audio("./storm.mp3");
battle.loop = true;
battle.preload = "none";
let intense = false;
export function theme(danger: boolean) {
  if (intense !== danger) {
    intense = danger;
    if (danger) {
      music.pause();
      battle.currentTime = 0;
      battle.play().catch(() => {});
    } else {
      battle.pause();
      music.play().catch(() => {});
    }
  }
  if (intense) {
    music.pause();
    battle.volume = cfg.muted ? 0 : cfg.music;
  }
}
