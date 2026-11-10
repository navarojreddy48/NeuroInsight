import {FileSpreadsheet, Lock, Sparkles} from 'lucide-react';
import type {ClinicalFeatureItem} from '../../types';

interface ClinicalFeatureInventoryProps {
  features?: ClinicalFeatureItem[];
}

export default function ClinicalFeatureInventory({features}: ClinicalFeatureInventoryProps) {
  const fallbackFeatures: ClinicalFeatureItem[] = [
    {
      name: 'Age',
      field: 'age',
      type: 'Continuous',
      range: '18 – 120 years',
      encoding: 'Standardized (z-score via training mean/std)',
      description: 'Patient chronological age at the time of baseline cognitive evaluation.',
      missing_handling: 'Explicit null; imputed via training cohort median (73.25 years)',
    },
    {
      name: 'Sex',
      field: 'sex',
      type: 'Categorical',
      range: '1, 2',
      encoding: 'One-hot / Category indicator (1 = Category 1, 2 = Category 2)',
      description: 'Source-coded biological sex from ADNI registry; no invented gender mappings.',
      missing_handling: 'Explicit null; encoded with missingness indicator',
    },
    {
      name: 'Education',
      field: 'education',
      type: 'Continuous',
      range: 'Years of formal education',
      encoding: 'Standardized feature scale',
      description: 'Total completed years of formal educational attainment.',
      missing_handling: 'Explicit null; standardized with demographic profile',
    },
    {
      name: 'MMSE',
      field: 'mmse',
      type: 'Continuous / Score',
      range: '0 – 30 points',
      encoding: 'Standardized (z-score via training mean/std)',
      description: 'Mini-Mental State Examination; global screening tool for cognitive impairment.',
      missing_handling: 'Explicit null; imputed via training cohort median (29.0 points)',
    },
    {
      name: 'ADAS-Cog13',
      field: 'adas_cog13',
      type: 'Continuous / Score',
      range: '0 – 85 points',
      encoding: 'Standardized (z-score via training mean/std)',
      description: 'Alzheimer’s Disease Assessment Scale - Cognitive Subscale (13-item version).',
      missing_handling: 'Explicit null; imputed via training cohort median (9.33 points)',
    },
    {
      name: 'CDR Global',
      field: 'cdr_global',
      type: 'Categorical / Staging',
      range: '0, 0.5, 1, 2, 3',
      encoding: 'Global impairment rating scale',
      description: 'Clinical Dementia Rating Global score (not sum-of-boxes); core dementia staging metric.',
      missing_handling: 'Explicit null; imputed via training cohort median (0.0 points)',
    },
    {
      name: 'APOE4',
      field: 'apoe4',
      type: 'Discrete / Allele Count',
      range: '0, 1, 2 alleles',
      encoding: 'Categorical carrier indicator (0 = Non-carrier, 1/2 = Carrier)',
      description: 'Apolipoprotein E ε4 major genetic susceptibility allele count.',
      missing_handling: 'Explicit null; encoded with unknown genotype flag',
    },
  ];

  const items = features && features.length > 0 ? features : fallbackFeatures;

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-[#078BFF]" />
            <h3 className="text-base font-bold text-[#142B4E]">
              Clinical Feature Inventory & Schema
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Standardized demographic, psychometric, and genetic features accepted by the clinical model.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
          <Sparkles className="w-3.5 h-3.5 text-[#078BFF]" />
          <span>7 Standardized Features</span>
        </div>
      </div>

      {/* Table of Features */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-700 font-bold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-3">Feature Name</th>
              <th className="py-3 px-3">Field Key</th>
              <th className="py-3 px-3">Variable Type</th>
              <th className="py-3 px-3">Admissible Range</th>
              <th className="py-3 px-4">Encoding & Missingness Strategy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((feat) => (
              <tr key={feat.field} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3 px-3 font-bold text-[#142B4E] whitespace-nowrap">
                  {feat.name}
                </td>
                <td className="py-3 px-3 font-mono text-[#078BFF]">
                  {feat.field}
                </td>
                <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                  <span className="px-2 py-0.5 bg-slate-100 rounded-md font-medium text-[11px]">
                    {feat.type}
                  </span>
                </td>
                <td className="py-3 px-3 font-semibold text-slate-700 whitespace-nowrap">
                  {feat.range}
                </td>
                <td className="py-3 px-4 text-slate-500 leading-relaxed min-w-[280px]">
                  <div>{feat.description}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    <span className="font-semibold text-slate-500">Handling:</span> {feat.missing_handling}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Confidentiality Callout */}
      <div className="flex items-center gap-2.5 p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs text-slate-600">
        <Lock className="w-4 h-4 text-slate-400 shrink-0" />
        <span>
          <strong className="text-slate-800">Privacy Safeguard:</strong> Individual patient scores and raw values are never returned by public endpoints or stored permanently without tokenized pseudonymization.
        </span>
      </div>
    </div>
  );
}
