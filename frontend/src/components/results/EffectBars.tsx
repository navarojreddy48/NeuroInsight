export interface Effect {
  name: string;
  value: number;
}

interface Props {
  rows: Effect[];
  /** What a bar to the right and to the left means. */
  right: string;
  left: string;
  positive?: string;
  negative?: string;
}

/** Bars around a centre line. The number is always printed, so colour is never the only cue. */
export default function EffectBars({rows, right, left, positive = 'bg-[#B8383B]', negative = 'bg-[#2166AC]'}: Props) {
  const max = Math.max(...rows.map((r) => Math.abs(r.value)), 0.01);
  return (
    <div className="text-sm">
      <div className="grid grid-cols-[minmax(0,8.5rem)_1fr_3rem] gap-3 text-[0.8125rem] text-ink-2 pb-1.5">
        <span />
        <span className="flex justify-between gap-2"><span className="whitespace-nowrap">← {left}</span><span className="whitespace-nowrap">{right} →</span></span>
        <span />
      </div>
      <dl className="space-y-1.5">
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-[minmax(0,8.5rem)_1fr_3rem] gap-3 items-center">
            <dt className="leading-tight">{r.name}</dt>
            <div className="relative h-4 bg-white/45 rounded-sm" aria-hidden="true">
              <div
                className={`absolute inset-y-0 rounded-sm ${r.value >= 0 ? positive : negative}`}
                style={{width: `${(Math.abs(r.value) / max) * 50}%`, [r.value >= 0 ? 'left' : 'right']: '50%'}}
              />
              <div className="absolute -inset-y-0.5 left-1/2 w-px bg-slate-500" />
            </div>
            <dd className="tabular-nums text-right">{r.value >= 0 ? '+' : '−'}{Math.abs(r.value).toFixed(2)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
