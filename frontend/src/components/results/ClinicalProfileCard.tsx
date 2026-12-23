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
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <ClipboardList size={18} className="text-[#078BFF]" />
          <div>
            <h3 className="text-base font-extrabold text-[#0B2B55]">
              Clinical Assessment Profile
            </h3>
            <p className="text-xs text-slate-500">
              Which clinical values were entered. The values themselves are not stored with the result.
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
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
              className={`p-3.5 rounded-xl border transition-all ${
                isMissing
                  ? 'bg-slate-50 border-slate-200/60 opacity-75'
                  : 'bg-[#F8FAFC] border-slate-200/80 shadow-2xs'
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block truncate">
                {metric.label}
              </span>

              <div className="mt-1 flex items-baseline gap-1.5">
                <span
                  className={`text-sm font-extrabold ${
                    isMissing ? 'text-slate-400 italic font-normal' : 'text-[#0B2B55]'
                  }`}
                >
                  {metric.value}
                </span>

                {metric.unit && (
                  <span className="text-xs font-semibold text-slate-400">
                    {metric.unit}
                  </span>
                )}

                {metric.code && (
                  <span className="text-xs font-mono text-[#078BFF] bg-blue-50 px-1.5 py-0.2 rounded border border-blue-100 ml-auto">
                    {metric.code}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 text-xs text-slate-500 flex items-center justify-between border-t border-slate-100">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={13} className="text-emerald-500" /> Only whether a value was entered is shown here.
        </span>
        <span className="font-mono text-slate-400 text-xs">
          Missing values are replaced with typical ones
        </span>
      </div>
    </div>
  );
}

