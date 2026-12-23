import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';

/** The soft colour field that sits behind every glass panel. */
export function Backdrop() {
  return <div className="backdrop" aria-hidden="true"><i /><i /><i /></div>;
}

export function Logo({to = '/'}: {to?: string}) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 text-ink">
      <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="logo-gel" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4d9cf0" /><stop offset="1" stopColor="#0053b8" /></linearGradient>
          <linearGradient id="logo-shine" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect x="1" y="1" width="34" height="34" rx="10.5" fill="url(#logo-gel)" />
        <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
          <path d="M16.6 9.2c-4.7 0-7.8 3.7-7.8 8.8s3.1 8.8 7.8 8.8z M19.4 9.2c4.7 0 7.8 3.7 7.8 8.8s-3.1 8.8-7.8 8.8z" strokeLinejoin="round" />
          <path d="M9.2 17c2 .6 3.4-.3 3.9-2 M26.8 17c-2 .6-3.4-.3-3.9-2 M12.2 23.2c1-.9 2.3-.9 3.2 0 M23.8 23.2c-1-.9-2.3-.9-3.2 0" strokeWidth="1.5" />
        </g>
        <rect x="3" y="2.5" width="30" height="13" rx="8" fill="url(#logo-shine)" />
      </svg>
      <span className="font-display text-[1.0625rem] font-semibold tracking-tight">Neuro<span>Insight</span></span>
    </Link>
  );
}

export function SectionHead({title, children, center = false}: {title: ReactNode; children?: ReactNode; center?: boolean}) {
  return (
    <div className={`max-w-2xl space-y-4 ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className="display text-[2rem] sm:text-[2.75rem]">{title}</h2>
      {children && <p className="lede">{children}</p>}
    </div>
  );
}

/** One dot per person in the held-out test. */
export function PeopleDots({correct, n}: {correct: number; n: number}) {
  return (
    <div className="flex flex-wrap gap-[5px]" role="img" aria-label={`${correct} of ${n} people placed in the right group`}>
      {Array.from({length: n}, (_, i) => (
        <span key={i} className={`w-[9px] h-[9px] rounded-full ${i < correct ? 'bg-accent shadow-[inset_0_1px_1px_rgb(255_255_255/0.6)]' : 'border-[1.5px] border-ink-3/70'}`} />
      ))}
    </div>
  );
}
