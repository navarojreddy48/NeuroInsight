interface Props {
  title: string;
  classes: string[];
  counts: number[][];
}

export default function ConfusionMatrix({title, classes, counts}: Props) {
  return (
    <table className="w-full max-w-md border-separate border-spacing-1 text-sm table-fixed">
      <caption className="text-left text-sm font-semibold pb-3">{title}</caption>
      <thead>
        <tr>
          <th scope="col" className="w-16 text-left text-[0.8125rem] font-semibold text-ink-2">Actual</th>
          {classes.map((c) => (
            <th key={c} scope="col" className="pb-1 text-[0.8125rem] font-semibold text-ink-2"><span className="sr-only">Predicted </span>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {counts.map((row, i) => {
          const sum = row.reduce((a, b) => a + b, 0);
          return (
            <tr key={classes[i]}>
              <th scope="row" className="text-left font-semibold">{classes[i]}</th>
              {row.map((v, j) => {
                const share = v / sum;
                return (
                  <td
                    key={classes[j]}
                    className="h-16 rounded-lg text-center tabular-nums"
                    style={{backgroundColor: `color-mix(in srgb, #0B4F94 ${Math.round(share * 100)}%, #EEF4FB)`, color: share > 0.6 ? '#FFFFFF' : '#142B4E'}}
                  >
                    <span className="block font-semibold text-lg">{v}</span>
                    <span className="block text-[0.8125rem]">{Math.round(share * 100)}%</span>
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
