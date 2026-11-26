export class AudioAnalyser {
  readonly ctx = new AudioContext();
  readonly analyser = this.ctx.createAnalyser();
  readonly bins: Uint8Array<ArrayBuffer>;

  constructor() {
    this.analyser.fftSize = 128;
    this.analyser.smoothingTimeConstant = 0.8;
    this.bins = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
  }

  startDemoTone(): void {
    if (this.ctx.state === "suspended") void this.ctx.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = 110;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
    osc.start();
  }

  sample(): Uint8Array {
    this.analyser.getByteFrequencyData(this.bins);
    return this.bins;
  }
}
