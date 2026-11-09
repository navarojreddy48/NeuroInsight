import {useEffect,useRef} from 'react';

export default function BrainVisual(){
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 560;
    let height = 480;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Anatomical Brain Point Cloud
    const points: Array<{
      origX: number; origY: number; origZ: number;
      x: number; y: number; z: number;
      projX?: number; projY?: number; projZ?: number;
      scale?: number; alpha?: number;
      color: string; isAlzheimerZone: boolean;
      size: number; pulse: number;
    }> = [];
    const numPoints = 650;

    for (let i = 0; i < numPoints; i++) {
      const side = Math.random() > 0.5 ? 1 : -1;
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);

      let rx = 110 + 15 * Math.sin(3 * phi) * Math.cos(2 * theta);
      let ry = 85 + 20 * Math.cos(phi) - 10 * Math.sin(theta);
      let rz = 135 + 20 * Math.sin(phi) * Math.sin(theta);

      // Longitudinal fissure
      if (Math.abs(Math.sin(theta)) > 0.7 && phi < Math.PI * 0.6) {
        rx *= 0.82;
      }
      // Temporal lobe
      if (phi > Math.PI * 0.45 && phi < Math.PI * 0.75 && Math.sin(theta) > 0.2) {
        rx *= 1.15;
        ry *= 1.08;
      }
      // Cerebellum
      if (phi > Math.PI * 0.7 && Math.cos(theta) < -0.2) {
        ry *= 0.95;
        rz *= 1.05;
      }

      const rad = Math.cbrt(Math.random()) * 0.25 + 0.75;
      const x = side * (rx * Math.sin(phi) * Math.cos(theta) * rad * 0.75 + 14 * side);
      const y = -ry * Math.cos(phi) * rad * 0.85;
      const z = rz * Math.sin(phi) * Math.sin(theta) * rad * 0.8;

      const isAlzheimerZone = (y > -20 && y < 45 && z > -30 && z < 60 && Math.abs(x) > 40);
      const color = isAlzheimerZone 
        ? (Math.random() > 0.5 ? '#A855F7' : '#EC4899') 
        : (Math.random() > 0.35 ? '#08D9F2' : '#078BFF');

      points.push({
        origX: x, origY: y, origZ: z,
        x, y, z,
        color, isAlzheimerZone,
        size: Math.random() * 2.2 + 1.2,
        pulse: Math.random() * Math.PI * 2
      });
    }

    // Synapses
    const connections: Array<{ a: number; b: number; dist: number }> = [];
    const maxDistance = 34;
    for (let i = 0; i < points.length; i++) {
      let count = 0;
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].origX - points[j].origX;
        const dy = points[i].origY - points[j].origY;
        const dz = points[i].origZ - points[j].origZ;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDistance && count < 3) {
          connections.push({ a: i, b: j, dist });
          count++;
        }
      }
    }

    const pulses: Array<{ connectionIdx: number; progress: number; speed: number }> = [];
    for (let i = 0; i < 28; i++) {
      pulses.push({
        connectionIdx: Math.floor(Math.random() * connections.length),
        progress: Math.random(),
        speed: 0.006 + Math.random() * 0.012
      });
    }

    let angleY = -0.35;
    let angleX = 0.22;
    let targetAngleY = -0.35;
    let targetAngleX = 0.22;
    let animId: number;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left - width / 2;
        const my = e.clientY - rect.top - height / 2;
        if (Math.abs(mx) < width / 2 && Math.abs(my) < height / 2) {
          targetAngleY = -0.35 + (mx / (width / 2)) * 0.45;
          targetAngleX = 0.22 + (my / (height / 2)) * 0.35;
        }
        return;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      angleY += dx * 0.008;
      angleX += dy * 0.008;
      targetAngleY = angleY;
      targetAngleX = angleX;
    };
    const onMouseUp = () => { isDragging = false; };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    function loop() {
      if (!isDragging) {
        targetAngleY += 0.0025;
        angleY += (targetAngleY - angleY) * 0.05;
        angleX += (targetAngleX - angleX) * 0.05;
      }

      ctx!.clearRect(0, 0, width, height);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const centerX = width / 2;
      const centerY = height / 2 - 10;
      const fov = 380;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const x1 = p.origX * cosY + p.origZ * sinY;
        const z1 = -p.origX * sinY + p.origZ * cosY;
        const y2 = p.origY * cosX - z1 * sinX;
        const z2 = p.origY * sinX + z1 * cosX;
        p.projZ = z2;
        const scale = fov / (fov + z2 + 180);
        p.projX = centerX + x1 * scale * 1.5;
        p.projY = centerY + y2 * scale * 1.5;
        p.scale = scale;
        p.alpha = Math.max(0.12, Math.min(1.0, (z2 + 160) / 280));
        p.pulse += 0.04;
      }

      // Draw connections
      for (let i = 0; i < connections.length; i++) {
        const c = connections[i];
        const p1 = points[c.a];
        const p2 = points[c.b];
        const avgAlpha = (p1.alpha! + p2.alpha!) * 0.5;
        if (avgAlpha < 0.2) continue;

        ctx!.beginPath();
        ctx!.moveTo(p1.projX!, p1.projY!);
        ctx!.lineTo(p2.projX!, p2.projY!);
        if (p1.isAlzheimerZone && p2.isAlzheimerZone) {
          ctx!.strokeStyle = `rgba(168, 85, 247, ${avgAlpha * 0.35})`;
        } else {
          ctx!.strokeStyle = `rgba(7, 139, 255, ${avgAlpha * 0.28})`;
        }
        ctx!.lineWidth = 0.8 * ((p1.scale! + p2.scale!) * 0.5);
        ctx!.stroke();
      }

      // Draw pulses
      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        pulse.progress += pulse.speed;
        if (pulse.progress >= 1.0) {
          pulse.progress = 0;
          pulse.connectionIdx = Math.floor(Math.random() * connections.length);
        }
        const c = connections[pulse.connectionIdx];
        const p1 = points[c.a];
        const p2 = points[c.b];
        const px = p1.projX! + (p2.projX! - p1.projX!) * pulse.progress;
        const py = p1.projY! + (p2.projY! - p1.projY!) * pulse.progress;
        const alpha = (p1.alpha! + p2.alpha!) * 0.5;

        ctx!.beginPath();
        ctx!.arc(px, py, 1.8 * p1.scale!, 0, Math.PI * 2);
        ctx!.fillStyle = p1.isAlzheimerZone ? `rgba(236, 72, 153, ${alpha})` : `rgba(8, 217, 242, ${alpha})`;
        ctx!.shadowColor = p1.isAlzheimerZone ? '#EC4899' : '#08D9F2';
        ctx!.shadowBlur = 8;
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }

      // Draw points sorted by Z
      const sorted = [...points].sort((a, b) => a.projZ! - b.projZ!);
      for (let i = 0; i < sorted.length; i++) {
        const p = sorted[i];
        const pulseFactor = 0.8 + 0.3 * Math.sin(p.pulse);
        const r = p.size * p.scale! * pulseFactor;

        ctx!.beginPath();
        ctx!.arc(p.projX!, p.projY!, Math.max(0.6, r), 0, Math.PI * 2);
        if (p.color === '#08D9F2') {
          ctx!.fillStyle = `rgba(8, 217, 242, ${p.alpha})`;
          if (p.alpha! > 0.6) {
            ctx!.shadowColor = '#08D9F2';
            ctx!.shadowBlur = 6 * p.scale!;
          }
        } else if (p.color === '#078BFF') {
          ctx!.fillStyle = `rgba(7, 139, 255, ${p.alpha})`;
          ctx!.shadowBlur = 0;
        } else if (p.color === '#A855F7') {
          ctx!.fillStyle = `rgba(168, 85, 247, ${p.alpha})`;
          ctx!.shadowColor = '#A855F7';
          ctx!.shadowBlur = 8 * p.scale!;
        } else {
          ctx!.fillStyle = `rgba(236, 72, 153, ${p.alpha})`;
          ctx!.shadowColor = '#EC4899';
          ctx!.shadowBlur = 10 * p.scale!;
        }
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }

      animId = requestAnimationFrame(loop);
    }

    loop();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[560px] h-[480px] flex items-center justify-center">
      {/* Background illumination */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#078BFF]/20 via-[#9333ea]/15 to-[#08D9F2]/25 blur-3xl pointer-events-none" />

      {/* 3D Brain Canvas */}
      <canvas
        ref={canvasRef}
        width={560}
        height={480}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating Glass Card 1: AI Prediction (Top Right) */}
      <div className="absolute -top-4 right-0 sm:right-2 z-20 rounded-2xl p-4 w-64 text-white bg-[#0B2B55]/70 backdrop-blur-md border border-[#08D9F2]/30 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#08D9F2] shadow-sm shadow-[#08D9F2]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">AI Prediction</span>
          </div>
          <span className="text-[10px] bg-red-500/20 text-red-300 font-semibold px-2 py-0.5 rounded border border-red-500/30">Target: AD</span>
        </div>

        <div className="space-y-2.5 text-xs">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-slate-300 font-medium">CN (Normal)</span>
              <span className="font-bold text-emerald-400">7.2%</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full rounded-full" style={{width:'7.2%'}} />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-slate-300 font-medium">MCI</span>
              <span className="font-bold text-amber-400">18.6%</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{width:'18.6%'}} />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-slate-100 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#08D9F2]" />
                AD (Alzheimer's)
              </span>
              <span className="font-extrabold text-[#08D9F2] text-sm">74.2%</span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden shadow-inner">
              <div className="bg-gradient-to-r from-[#078BFF] to-[#08D9F2] h-full rounded-full" style={{width:'74.2%'}} />
            </div>
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-medium">
          <span>Confidence: High</span>
          <span>14.7M Parameters</span>
        </div>
      </div>

      {/* Floating Glass Card 2: Brain Imaging (Bottom Left) */}
      <div className="absolute -bottom-6 left-0 sm:left-2 z-20 rounded-2xl p-4 w-72 text-white bg-[#0B2B55]/70 backdrop-blur-md border border-[#08D9F2]/30 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Brain Imaging</span>
          </div>
          <span className="text-[10px] text-[#08D9F2] font-semibold bg-[#08D9F2]/10 px-2 py-0.5 rounded border border-[#08D9F2]/20">Co-registered</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* MRI */}
          <div className="bg-[#06152F]/90 rounded-xl p-2 border border-white/10">
            <div className="w-full h-16 rounded-lg bg-black overflow-hidden relative flex items-center justify-center border border-white/5">
              <svg viewBox="0 0 100 100" className="w-full h-full object-contain">
                <rect width="100" height="100" fill="#050811" />
                <ellipse cx="50" cy="50" rx="38" ry="44" fill="#151b26" stroke="#475569" strokeWidth="1.5" />
                <path d="M50 12 C30 12, 18 28, 18 50 C18 72, 30 86, 50 86 C70 86, 82 72, 82 50 C82 28, 70 12, 50 12 Z" fill="#2d3748" />
                <path d="M50 20 C36 20, 26 34, 26 50 C26 66, 36 78, 50 78 C64 78, 74 66, 74 50 C74 34, 64 20, 50 20 Z" fill="#4a5568" />
                <path d="M46 36 C42 42, 42 54, 45 60 C46 54, 48 44, 46 36 Z" fill="#0d1117" />
                <path d="M54 36 C58 42, 58 54, 55 60 C54 54, 52 44, 54 36 Z" fill="#0d1117" />
                <path d="M26 44 L32 46 M74 44 L68 46" stroke="#1a202c" strokeWidth="1.2" />
              </svg>
              <span className="absolute bottom-1 left-1 text-[9px] font-mono text-slate-300 bg-black/70 px-1 rounded">T1</span>
            </div>
            <div className="mt-1.5 flex justify-between items-center text-[10px]">
              <span className="font-semibold text-slate-200">MRI (T1)</span>
              <span className="text-slate-400">128³</span>
            </div>
          </div>

          {/* PET */}
          <div className="bg-[#06152F]/90 rounded-xl p-2 border border-white/10">
            <div className="w-full h-16 rounded-lg bg-black overflow-hidden relative flex items-center justify-center border border-white/5">
              <svg viewBox="0 0 100 100" className="w-full h-full object-contain">
                <rect width="100" height="100" fill="#020408" />
                <defs>
                  <radialGradient id="petGradReact" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95" />
                    <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.85" />
                    <stop offset="70%" stopColor="#10b981" stopOpacity="0.6" />
                    <stop offset="90%" stopColor="#0284c7" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#020408" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="50" cy="50" rx="36" ry="42" fill="#082f49" opacity="0.6" />
                <path d="M50 16 C34 16, 24 30, 24 50 C24 70, 34 82, 50 82 C66 82, 76 70, 76 50 C76 30, 66 16, 50 16 Z" fill="url(#petGradReact)" />
                <circle cx="50" cy="30" r="10" fill="#dc2626" opacity="0.9" />
                <circle cx="36" cy="48" r="8" fill="#f97316" opacity="0.85" />
                <circle cx="64" cy="48" r="8" fill="#f97316" opacity="0.85" />
              </svg>
              <span className="absolute bottom-1 left-1 text-[9px] font-mono text-[#08D9F2] bg-black/70 px-1 rounded">AV45</span>
            </div>
            <div className="mt-1.5 flex justify-between items-center text-[10px]">
              <span className="font-semibold text-slate-200">PET (AV45)</span>
              <span className="text-[#08D9F2]">Ratio</span>
            </div>
          </div>
        </div>

        <div className="mt-2.5 text-[10px] text-slate-400 flex items-center justify-between">
          <span>Standardized 2.0 mm Grid</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Verified
          </span>
        </div>
      </div>
    </div>
  );
}
