import {useEffect, useRef, useState, type PointerEvent} from 'react';
import mri from '../assets/brain-mri.webp';
import regions from '../assets/brain-regions.webp';
import map from '../assets/brainRegions.json';

// A real MRI slice of the public Colin 27 reference brain (see THIRD_PARTY_NOTICES.md), not a study participant.
// The glass lens shows its segmented regions in colour; it drifts on its own until someone moves it.
const CX = 260, CY = 270;
const LENS = 82, ZOOM = 1.16;
const NAMES: Record<string, string> = map.names;

const regionAt = (x: number, y: number): string | null =>
  NAMES[map.rows[Math.floor(y / map.cell)]?.[Math.floor(x / map.cell)] ?? ''] ?? null;

export default function BrainIllustration() {
  const svg = useRef<SVGSVGElement>(null);
  const held = useRef(false);
  const place = useRef<(x: number, y: number) => void>(() => {});
  const [region, setRegion] = useState('Cerebral cortex');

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
          aria-label="MRI slice of a human brain. A glass lens shows its regions in colour.">
          <defs>
            <clipPath id="lens-clip"><circle data-clip r={LENS} cx="178" cy="158" /></clipPath>
            <filter id="lens-shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
            <radialGradient id="lens-edge"><stop offset=".78" stopColor="#fff" stopOpacity="0" /><stop offset=".95" stopColor="#fff" stopOpacity=".4" /><stop offset="1" stopColor="#fff" stopOpacity=".12" /></radialGradient>
            <linearGradient id="lens-rim" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".45" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity=".8" /></linearGradient>
            <linearGradient id="lens-shine" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          </defs>
          <image href={mri} width="520" height="540" />
          <g clipPath="url(#lens-clip)">
            <rect width="520" height="540" fill="#0e1116" />
            <g data-zoom=""><image href={regions} width="520" height="540" /></g>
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
        <span className="font-semibold text-ink whitespace-nowrap">{region}</span>
        <span className="text-ink-3 text-right">Real MRI: Colin 27, McGill University</span>
      </figcaption>
    </figure>
  );
}
