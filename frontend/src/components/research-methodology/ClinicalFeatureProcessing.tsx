import {FileSpreadsheet, Binary, AlertCircle} from 'lucide-react';

export default function ClinicalFeatureProcessing() {
  const clinicalFeatures = [
    {
      name: 'Age',
      key: 'age',
      category: 'Demographic',
      admissibleRange: '18 – 120 years',
      scaling: 'Mean = 75.77, Std = 7.77 (Median = 75.89)',
      encodedRepresentation: 'Normalized z-score + binary missing flag',
      clinicalRole: 'Chronological age is the primary demographic risk factor for sporadic neurodegenerative progression.',
    },
    {
      name: 'Sex',
      key: 'sex',
      category: 'Demographic',
      admissibleRange: 'Category 1 or 2',
      scaling: 'Categorical one-hot encoding (1.0 / 2.0)',
      encodedRepresentation: '2 category indicators + unknown flag',
      clinicalRole: 'Source-coded biological sex from ADNI registry; preserved without invented binary gender mappings.',
    },
    {
      name: 'Education',
      key: 'education',
      category: 'Demographic',
      admissibleRange: 'Years of formal education',
      scaling: 'Standardized scale within demographic profile',
      encodedRepresentation: 'Standardized continuous index',
      clinicalRole: 'Cognitive reserve indicator: higher educational attainment correlates with delayed clinical manifestation.',
    },
    {
      name: 'MMSE',
      key: 'mmse',
      category: 'Psychometric Screen',
      admissibleRange: '0 – 30 points',
      scaling: 'Mean = 26.40, Std = 3.53 (Median = 27.00)',
      encodedRepresentation: 'Normalized z-score + binary missing flag',
      clinicalRole: 'Mini-Mental State Examination: standardized global screening assessment for cognitive orientation and recall.',
    },
    {
      name: 'ADAS-Cog13',
      key: 'adas_cog13',
      category: 'Cognitive Subscale',
      admissibleRange: '0 – 85 points',
      scaling: 'Mean = 19.20, Std = 12.18 (Median = 16.67)',
      encodedRepresentation: 'Normalized z-score + binary missing flag',
      clinicalRole: 'Alzheimer’s Disease Assessment Scale–Cognitive: sensitive multidomain evaluation of memory, language, and praxis.',
    },
    {
      name: 'CDR Global',
      key: 'cdr_global',
      category: 'Functional Staging',
      admissibleRange: '0.0, 0.5, 1.0, 2.0, 3.0',
      scaling: 'Mean = 0.46, Std = 0.42 (Median = 0.50)',
      encodedRepresentation: 'Normalized z-score + binary missing flag',
      clinicalRole: 'Clinical Dementia Rating Global score (not sum-of-boxes): core functional and clinical staging index.',
    },
    {
      name: 'APOE4',
      key: 'apoe4',
      category: 'Genetic Biomarker',
      admissibleRange: '0, 1, or 2 ε4 alleles',
      scaling: 'Categorical one-hot (0.0 / 1.0 / 2.0 alleles)',
      encodedRepresentation: '3 genotype indicators + unknown flag',
      clinicalRole: 'Apolipoprotein E ε4 major genetic risk factor for accelerated amyloid accumulation and episodic memory loss.',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <FileSpreadsheet className="w-4 h-4" />
            <span>Structured Data Preprocessing</span>
          </div>
          <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
            Clinical Feature Specification &amp; 15-Dimensional Encoding
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            The clinical pipeline transforms 6 raw cognitive and demographic inputs into an exact 15-dimensional numerical tensor, preserving both standardized continuous values and explicit missingness indicators.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 bg-purple-50 text-[#8B5CF6] rounded-full border border-purple-200">
            6 Raw Inputs → 15 Encoded Values
          </span>
        </div>
      </div>

      {/* 15-D Tensor Encoding Architecture Callout */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Binary className="w-4 h-4 text-[#078BFF]" />
          <span>15-Dimensional Clinical Tensor Structure</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white rounded-lg border border-slate-200/60 space-y-1">
            <span className="font-bold text-[#078BFF] block">Indices 0 – 3: Scaled Continuous</span>
            <p className="text-[11px] text-slate-500">
              Four standardized z-scores: Age, MMSE, ADAS-Cog13, and CDR Global scaled via training population mean and standard deviation.
            </p>
          </div>
          <div className="p-3 bg-white rounded-lg border border-slate-200/60 space-y-1">
            <span className="font-bold text-[#08D9F2] block">Indices 4 – 7: Missingness Flags</span>
            <p className="text-[11px] text-slate-500">
              Four explicit binary indicators (0.0 = observed, 1.0 = missing), informing the neural network of imputed values without bias.
            </p>
          </div>
          <div className="p-3 bg-white rounded-lg border border-slate-200/60 space-y-1">
            <span className="font-bold text-[#8B5CF6] block">Indices 8 – 14: Categorical Encoded</span>
            <p className="text-[11px] text-slate-500">
              One-hot categorical encodings for biological sex (categories 1 &amp; 2 + unknown) and APOE4 allele counts (0, 1, 2 + unknown).
            </p>
          </div>
        </div>
      </div>

      {/* Feature Specification Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-700 font-bold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-3">Variable Name</th>
              <th className="py-3 px-3">Field Key</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Admissible Range</th>
              <th className="py-3 px-3">Scaling Parameters</th>
              <th className="py-3 px-4">Clinical Relevance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clinicalFeatures.map((f) => (
              <tr key={f.key} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3 px-3 font-bold text-[#142B4E] whitespace-nowrap">
                  {f.name}
                </td>
                <td className="py-3 px-3 font-mono text-[#078BFF]">
                  {f.key}
                </td>
                <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                  <span className="px-2 py-0.5 bg-slate-100 rounded-md font-medium text-[11px]">
                    {f.category}
                  </span>
                </td>
                <td className="py-3 px-3 font-semibold text-slate-700 whitespace-nowrap">
                  {f.admissibleRange}
                </td>
                <td className="py-3 px-3 text-slate-600 font-mono text-[11px]">
                  {f.scaling}
                </td>
                <td className="py-3 px-4 text-slate-500 leading-relaxed min-w-[260px]">
                  {f.clinicalRole}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Diagnostic Dependence Boundary Alert */}
      <div className="p-3.5 bg-amber-50/80 border border-amber-200/70 rounded-xl text-xs text-amber-950 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-bold text-amber-900">Diagnostic Dependence Notice:</strong> Cognitive scores (MMSE, ADAS-Cog13, CDR Global) are inherently correlated with diagnostic definitions of MCI and AD. Predictions incorporating clinical features reflect cognitive state assessments in tandem with imaging and must not be interpreted as early imaging-only screening.
        </div>
      </div>
    </div>
  );
}
