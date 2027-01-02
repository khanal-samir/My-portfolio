// The musical air horn: a short run of two-tone blasts, synthesised so there
// is no audio file to load. Only ever called from a click.
const MELODY = [
  [392, 0.13],
  [523, 0.13],
  [659, 0.13],
  [523, 0.13],
  [659, 0.42],
] as const;

let ctx: AudioContext | undefined;
let playing: GainNode | undefined;

export function honk() {
  if (typeof AudioContext === "undefined") return;
  ctx ??= new AudioContext();
  void ctx.resume();

  // Pressing again cuts the previous run short instead of piling up
  const now = ctx.currentTime;
  playing?.gain.cancelScheduledValues(now);
  playing?.gain.setTargetAtTime(0, now, 0.01);

  const out = ctx.createGain();
  out.gain.value = 0.09;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2400;
  filter.connect(out).connect(ctx.destination);
  playing = out;

  let t = now + 0.02;
  for (const [freq, length] of MELODY) {
    for (const ratio of [1, 1.26]) {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = freq * ratio;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(1, t + 0.015);
      env.gain.setValueAtTime(1, t + length - 0.03);
      env.gain.linearRampToValueAtTime(0, t + length);
      osc.connect(env).connect(filter);
      osc.start(t);
      osc.stop(t + length + 0.02);
    }
    t += length + 0.025;
  }
}
