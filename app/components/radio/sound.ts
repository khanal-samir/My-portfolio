// All audio is synthesised here, so there is nothing to download. Nothing is
// created until the visitor presses the sound switch.
export type RadioSound = ReturnType<typeof createSound>;

export function createSound() {
  const ctx = new AudioContext();
  void ctx.resume();

  const master = ctx.createGain();
  master.gain.value = 0.6;
  master.connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    // Mostly hiss with the odd crackle, like an empty band
    data[i] = (Math.random() * 2 - 1) * (Math.random() < 0.002 ? 1 : 0.4);
  }

  const hiss = ctx.createBufferSource();
  hiss.buffer = noise;
  hiss.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 2200;
  band.Q.value = 0.6;
  const hissGain = ctx.createGain();
  hissGain.gain.value = 0;
  hiss.connect(band).connect(hissGain).connect(master);
  hiss.start();

  function tone(freq: number, at: number, length: number, level: number) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(level, at + 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, at + length);
    osc.connect(env).connect(master);
    osc.start(at);
    osc.stop(at + length + 0.02);
  }

  return {
    /** 0 when locked on a station, 1 when halfway between two */
    tuning(off: number) {
      const t = ctx.currentTime;
      hissGain.gain.setTargetAtTime(off * off * 0.22, t, 0.03);
      band.frequency.setTargetAtTime(1400 + off * 1800, t, 0.05);
    },
    click() {
      tone(1900, ctx.currentTime, 0.025, 0.12);
    },
    ident(notes: readonly number[]) {
      notes.forEach((freq, i) =>
        tone(freq, ctx.currentTime + 0.06 + i * 0.11, 0.32, 0.16),
      );
    },
    off() {
      void ctx.close();
    },
  };
}
