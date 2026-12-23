export interface AblationRow {
  inputs: string;
  clinical: boolean;
  correct: number;
  n: number;
  accuracy: number;
  low: number;
  high: number;
  crossValidation: number;
}

export default function AblationChart({rows, chance, withData}: {rows: AblationRow[]; chance: number; withData: string}) {
  const groups = [
    {title: 'Scans only', match: (r: AblationRow) => !r.clinical},
    {title: withData, match: (r: AblationRow) => r.clinical},
  ];
  return (
    <div>
      <div className="hidden sm:flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600 mb-4" aria-hidden="true">
        <span className="inline-flex items-center gap-2"><span className="w-5 h-3 rounded-sm bg-[#0874D1]" />Held-out participants</span>
        <span className="inline-flex items-center gap-2"><span className="w-0.5 h-4 bg-[#142B4E]" />Cross-validation</span>
        <span className="inline-flex items-center gap-2"><span className="h-4 border-l border-dashed border-slate-500" />Chance ({Math.round(chance)}%)</span>
      </div>
      <table className="w-full text-sm border-collapse">
        <caption className="sr-only">Accuracy for each combination of inputs</caption>
        <thead>
          <tr className="text-xs text-slate-600 text-left">
            <th scope="col" className="font-semibold pb-2 pr-3">Inputs</th>
            <th scope="col" className="font-semibold pb-2 w-[45%] hidden sm:table-cell">Accuracy, 0–100%</th>
            <th scope="col" className="font-semibold pb-2 pl-4 text-right">Held out</th>
            <th scope="col" className="font-semibold pb-2 pl-4 text-right hidden md:table-cell">95% interval</th>
            <th scope="col" className="font-semibold pb-2 pl-4 text-right">Cross-val.</th>
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.title}>
            <tr>
              <th scope="rowgroup" colSpan={5} className="text-left text-xs font-bold pt-4 pb-1 border-b border-slate-200">{g.title}</th>
            </tr>
            {rows.filter(g.match).map((r) => (
              <tr key={r.inputs}>
                <th scope="row" className="font-medium text-left py-2 pr-3">{r.inputs}</th>
                <td className="py-2 hidden sm:table-cell" aria-hidden="true">
                  <div className="relative h-4 bg-[#EEF4FB] rounded-sm">
                    <div className="absolute inset-y-0 left-0 bg-[#0874D1] rounded-sm" style={{width: `${r.accuracy}%`}} />
                    <div className="absolute -inset-y-1 border-l border-dashed border-slate-500" style={{left: `${chance}%`}} />
                    <div className="absolute -inset-y-1 w-0.5 bg-[#142B4E]" style={{left: `${r.crossValidation}%`}} />
                  </div>
                </td>
                <td className="py-2 pl-4 text-right tabular-nums whitespace-nowrap">
                  <span className="font-bold">{r.accuracy.toFixed(1)}%</span>
                  <span className="block text-xs text-slate-600">{r.correct}/{r.n}</span>
                </td>
                <td className="py-2 pl-4 text-right tabular-nums whitespace-nowrap text-slate-600 hidden md:table-cell">{r.low.toFixed(1)}–{r.high.toFixed(1)}</td>
                <td className="py-2 pl-4 text-right tabular-nums whitespace-nowrap text-slate-600">{r.crossValidation.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
