/** A match scraping and catching, synthesised. Only ever called from a click. */
let ctx: AudioContext | undefined;

export function strikeSound() {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const length = 0.75;
    const rate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.floor(rate * length), rate);
    const data = buffer.getChannelData(0);
    let seed = 7;
    for (let i = 0; i < data.length; i++) {
      seed = (seed * 16807) % 2147483647;
      const noise = seed / 1073741823 - 1;
      const t = i / rate;
      // A gritty scrape, then a soft whoosh with a few crackles
      const scrape = t < 0.13 ? (noise > 0.2 || noise < -0.5 ? 1 : 0.25) : 0;
      const flare = t >= 0.12 ? Math.exp(-(t - 0.12) * 7) * 0.55 : 0;
      const crackle = t >= 0.14 && seed % 900 === 0 ? 1.6 : 0;
      data[i] = noise * (scrape + flare + crackle);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(3600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.35);
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = 0.18;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
  } catch {
    // No audio is fine; the light still changes
  }
}
