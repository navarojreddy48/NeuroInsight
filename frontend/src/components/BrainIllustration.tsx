import {useEffect, useRef, useState, type PointerEvent} from 'react';

// A drawn brain slice (not a patient's scan) with a glass lens. The lens shows the colour-coded regions
// NeuroInsight measures; it drifts on its own until someone moves it.
const CX = 260, CY = 270;
const LENS = 82, ZOOM = 1.16;

const edge = (a: number, inset = 0): [number, number] => {
  const wob = 5 * Math.sin(a * 17) + 3 * Math.sin(a * 29 + 1) + 2 * Math.sin(a * 41);
  const front = Math.sin(a) < 0 ? 1 - 0.09 * Math.sin(a) ** 2 : 1;
  const rx = (176 + wob - inset) * front, ry = 216 + wob - inset;
  const cleft = 13 * Math.exp(-((Math.abs(Math.cos(a)) / 0.05) ** 2));
  return [CX + rx * Math.cos(a), CY + (ry - cleft) * Math.sin(a)];
};
const f = (n: number) => n.toFixed(1);
const arc = (from: number, to: number, inset: number, step = 0.02) => {
  const pts: string[] = [];
  for (let a = from; a <= to + 1e-6; a += step) pts.push(edge(a, inset).map(f).join(' '));
  return pts;
};
const ring = (inset: number) => `M${arc(0, Math.PI * 2, inset).join('L')}Z`;
const OUTER = ring(0), WHITE = ring(30);

const SULCI = Array.from({length: 46}, (_, i) => {
  const a = (i + 0.35 * Math.sin(i * 2.3)) * ((Math.PI * 2) / 46);
  const depth = 34 + 20 * Math.abs(Math.sin(i * 1.9));
  const bend = 0.055 * Math.sin(i * 3.1);
  const [x0, y0] = edge(a, 1), [x1, y1] = edge(a + bend, depth * 0.5), [x2, y2] = edge(a - bend * 0.6, depth);
  return `M${f(x0)} ${f(y0)}Q${f(x1)} ${f(y1)} ${f(x2)} ${f(y2)}`;
});

// Angles run clockwise from the right; the front of the head is at the top.
const D = Math.PI / 180;
const LOBES = [
  {name: 'Frontal cortex', color: '#5aa9f0', spans: [[205, 335]]},
  {name: 'Parietal cortex', color: '#8d7be8', spans: [[27, 62], [118, 153]]},
  {name: 'Temporal cortex', color: '#35bfa2', spans: [[-25, 27], [153, 205]]},
  {name: 'Occipital cortex', color: '#e9a457', spans: [[62, 118]]},
];
const lobePath = (s: number, e: number) => `M${arc(s * D, e * D, 0).join('L')}L${arc(s * D, e * D, 48).reverse().join('L')}Z`;

const VENT_L = 'M252 196C238 186 220 190 216 206C214 222 234 232 242 250C247 264 247 282 238 300C228 320 214 334 220 346C228 354 244 338 250 318C256 296 256 214 252 196Z';
const THAL_L = 'M246 262C230 256 214 268 214 286C215 302 236 306 246 294Z';
const BASAL_L = 'M212 214C196 216 186 238 188 262C190 288 200 306 208 300C214 290 206 262 208 244C210 232 218 224 212 214Z';
const HIPPO_L = 'M206 318C190 314 176 326 178 340C182 352 200 350 210 340C216 332 214 322 206 318Z';
const mirror = `translate(${2 * CX} 0) scale(-1 1)`;

function regionAt(x: number, y: number): string | null {
  const dx = (x - CX) / 176, dy = (y - CY) / 216, r = Math.hypot(dx, dy);
  if (r > 1.02) return null;
  const mx = Math.abs(x - CX);
  if (mx < 46 && y > 190 && y < 262) return 'Lateral ventricle';
  if (mx < 48 && y >= 256 && y < 308) return 'Thalamus';
  if (mx >= 46 && mx < 78 && y > 208 && y < 306) return 'Putamen';
  if (mx >= 44 && mx < 90 && y >= 308 && y < 356) return 'Hippocampus';
  if (r < 0.72) return 'White matter';
  let deg = Math.atan2(y - CY, x - CX) / D;
  if (deg < -25) deg += 360;
  return LOBES.find((l) => l.spans.some(([s, e]) => deg >= s && deg <= e))?.name ?? null;
}

function Slice({colour}: {colour: boolean}) {
  return (
    <>
      <path d={OUTER} fill={colour ? '#d9dee6' : '#7d838d'} />
      <path d={WHITE} fill={colour ? '#f4f6f9' : '#b9bec7'} />
      {colour && LOBES.flatMap((l) => l.spans.map(([s, e]) => <path key={`${l.name}${s}`} d={lobePath(s, e)} fill={l.color} fillOpacity=".88" />))}
      <g fill="none" stroke={colour ? '#1b2533' : '#24272d'} strokeOpacity={colour ? 0.45 : 0.85} strokeWidth={colour ? 2 : 3.4} strokeLinecap="round">{SULCI.map((d) => <path key={d} d={d} />)}</g>
      <path d={`M${CX} 66V196M${CX} 322V474`} stroke={colour ? '#1b2533' : '#1a1d22'} strokeOpacity={colour ? 0.5 : 0.95} strokeWidth="3.4" strokeLinecap="round" />
      {[undefined, mirror].map((t) => (
        <g key={t ?? 'left'} transform={t}>
          <path d={BASAL_L} fill={colour ? '#ef8f7a' : '#8f95a0'} />
          <path d={THAL_L} fill={colour ? '#f2c14e' : '#959ba6'} />
          <path d={HIPPO_L} fill={colour ? '#e0568a' : '#868c97'} />
          <path d={VENT_L} fill={colour ? '#3b6fc4' : '#15171b'} />
        </g>
      ))}
      <path d={OUTER} fill="none" stroke={colour ? '#1b2533' : '#3b4048'} strokeOpacity=".5" strokeWidth="1.5" />
    </>
  );
}

export default function BrainIllustration() {
  const svg = useRef<SVGSVGElement>(null);
  const held = useRef(false);
  const place = useRef<(x: number, y: number) => void>(() => {});
  const [region, setRegion] = useState('Frontal cortex');

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const zoom = root.querySelector('[data-zoom]')!, ringEl = root.querySelector('[data-ring]')!, clip = root.querySelector('[data-clip]')!;
    place.current = (x, y) => {
      zoom.setAttribute('transform', `translate(${x * (1 - ZOOM)} ${y * (1 - ZOOM)}) scale(${ZOOM})`);
      ringEl.setAttribute('transform', `translate(${x} ${y})`);
      clip.setAttribute('cx', String(x));
      clip.setAttribute('cy', String(y));
      const name = regionAt(x, y);
      if (name) setRegion(name);
    };
    place.current(178, 158);
    if (typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let id = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      if (held.current) return;
      const t = (now - t0) / 1000;
      place.current(CX - 92 * Math.cos(t * 0.31), CY - 128 * Math.cos(t * 0.23 + 0.5));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = svg.current!.getBoundingClientRect();
    held.current = true;
    place.current(((e.clientX - box.left) / box.width) * 520, ((e.clientY - box.top) / box.height) * 540);
  };

  return (
    <figure className="glass p-3 sm:p-4 rounded-[2.25rem]">
      <div className="film rounded-[1.6rem] relative overflow-hidden">
        <svg ref={svg} viewBox="0 0 520 540" className="block w-full touch-pan-y cursor-none select-none" onPointerMove={move} onPointerDown={move} role="img"
          aria-label="Drawing of a brain slice. A glass lens shows the regions NeuroInsight measures in colour.">
          <defs>
            <clipPath id="lens-clip"><circle data-clip r={LENS} cx="178" cy="158" /></clipPath>
            <filter id="lens-shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
            <radialGradient id="lens-edge"><stop offset=".78" stopColor="#fff" stopOpacity="0" /><stop offset=".95" stopColor="#fff" stopOpacity=".4" /><stop offset="1" stopColor="#fff" stopOpacity=".12" /></radialGradient>
            <linearGradient id="lens-rim" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".45" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity=".8" /></linearGradient>
            <linearGradient id="lens-shine" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          </defs>
          <Slice colour={false} />
          <g clipPath="url(#lens-clip)">
            <rect width="520" height="540" fill="#e8ecf2" />
            <g data-zoom=""><Slice colour /></g>
          </g>
          <g data-ring="">
            <circle r={LENS + 2} cy="7" fill="none" stroke="#000" strokeOpacity=".75" strokeWidth="9" filter="url(#lens-shadow)" />
            <circle r={LENS} fill="url(#lens-edge)" />
            <circle r={LENS} fill="none" stroke="url(#lens-rim)" strokeWidth="3.5" />
            <ellipse cx="0" cy={-LENS * 0.62} rx={LENS * 0.55} ry={LENS * 0.22} fill="url(#lens-shine)" />
          </g>
        </svg>
      </div>
      <figcaption className="flex items-center justify-between gap-4 px-3 pt-3.5 pb-1 text-sm">
        <span className="font-semibold text-ink">{region}</span>
        <span className="text-ink-3 text-right">Illustration. Move the lens to explore.</span>
      </figcaption>
    </figure>
  );
}
