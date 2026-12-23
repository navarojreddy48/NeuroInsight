import {ClipboardList, CheckCircle2} from 'lucide-react';
import type {PredictionResult} from '../../types';

interface ClinicalProfileCardProps {
  result: PredictionResult;
}

export default function ClinicalProfileCard({result}: ClinicalProfileCardProps) {
  const missingFields = new Set(result.missing_clinical_fields || []);

  // Format clinical values or mark 'Not provided'
  const clinicalMetrics: {label: string; key: string; value: string; unit?: string; code?: string}[] = [
    {
      label: 'Age',
      key: 'age',
      value: missingFields.has('age') ? 'Not provided' : 'Provided',
    },
    {
      label: 'Biological Sex',
      key: 'sex',
      value: missingFields.has('sex') ? 'Not provided' : 'Provided',
    },
    {
      label: 'Mini-Mental State Exam (MMSE)',
      key: 'mmse',
      value: missingFields.has('mmse') ? 'Not provided' : 'Provided',
    },
    {
      label: 'ADAS-Cog 13',
      key: 'adas_cog13',
      value: missingFields.has('adas_cog13') ? 'Not provided' : 'Provided',
    },
    {
      label: 'Clinical Dementia Rating (CDR)',
      key: 'cdr_global',
      value: missingFields.has('cdr_global') ? 'Not provided' : 'Provided',
    },
    {
      label: 'APOE4 Allele Status',
      key: 'apoe4',
      value: missingFields.has('apoe4') ? 'Not provided' : 'Provided',
    },
  ];

  return (
    <div className="glass p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <ClipboardList size={18} className="text-accent" />
          <div>
            <h3 className="text-lg font-semibold text-ink">
              Clinical Assessment Profile
            </h3>
            <p className="text-[0.8125rem] text-ink-3">
              Which clinical values were entered. The values themselves are not stored with the result.
            </p>
          </div>
        </div>

        <span className="text-[0.8125rem] font-semibold text-ink-3 bg-ink/6 px-2.5 py-1 rounded-full border border-line">
          Subject Case: {result.case_id}
        </span>
      </div>

      {/* Grid of Clinical Parameters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
        {clinicalMetrics.map((metric) => {
          const isMissing = metric.value === 'Not provided';

          return (
            <div
              key={metric.key}
              className={`p-3.5 rounded-2xl border transition-all ${
                isMissing
                  ? 'bg-white/45 border-line opacity-75'
                  : 'bg-white/45 border-line'
              }`}
            >
              <span className="text-[0.8125rem] font-semibold text-ink-3 block truncate">
                {metric.label}
              </span>

              <div className="mt-1 flex items-baseline gap-1.5">
                <span
                  className={`text-sm font-semibold ${
                    isMissing ? 'text-ink-3 italic font-normal' : 'text-ink'
                  }`}
                >
                  {metric.value}
                </span>

                {metric.unit && (
                  <span className="text-[0.8125rem] font-semibold text-ink-3">
                    {metric.unit}
                  </span>
                )}

                {metric.code && (
                  <span className="text-[0.8125rem] font-mono text-accent bg-accent/8 px-1.5 py-0.2 rounded border border-accent/25 ml-auto">
                    {metric.code}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 text-[0.8125rem] text-ink-3 flex items-center justify-between border-t border-line">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={13} className="text-cn" /> Only whether a value was entered is shown here.
        </span>
        <span className="font-mono text-ink-3 text-[0.8125rem]">
          Missing values are replaced with typical ones
        </span>
      </div>
    </div>
  );
}

