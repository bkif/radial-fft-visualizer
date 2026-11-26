import { AudioAnalyser } from "./audio/analyser";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="padding:20px;display:flex;flex-direction:column;align-items:center;gap:12px;">
      <h1 style="margin:0;font-size:18px;">Radial FFT Visualizer</h1>
      <button id="demo-btn" type="button">Start Demo Synth</button>
      <canvas id="fft-canvas" width="460" height="460" style="border:1px solid #1e293b;border-radius:12px;"></canvas>
    </div>
  `;

  const canvas = root.querySelector<HTMLCanvasElement>("#fft-canvas")!;
  const ctx = canvas.getContext("2d")!;
  let analyser: AudioAnalyser | null = null;

  root.querySelector<HTMLButtonElement>("#demo-btn")!.onclick = () => {
    if (!analyser) {
      analyser = new AudioAnalyser();
      analyser.startDemoTone();
    }
  };

  const loop = (t: number) => {
    ctx.clearRect(0, 0, 460, 460);
    const bins = analyser?.sample();
    const count = 48;
    for (let i = 0; i < count; i++) {
      const val = bins ? bins[i] : Math.floor((Math.sin(t * 0.004 + i * 0.3) * 0.5 + 0.5) * 120);
      const angle = (i / count) * Math.PI * 2;
      const r1 = 80;
      const r2 = r1 + val * 0.6;
      ctx.strokeStyle = `hsl(${190 + i * 3}, 85%, 60%)`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(230 + Math.cos(angle) * r1, 230 + Math.sin(angle) * r1);
      ctx.lineTo(230 + Math.cos(angle) * r2, 230 + Math.sin(angle) * r2);
      ctx.stroke();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
