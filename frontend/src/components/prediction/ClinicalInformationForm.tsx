import {type ChangeEvent} from 'react';
import {FileText, Info} from 'lucide-react';

export interface ClinicalFormValues {
  caseId: string;
  age: number | string;
  sex: '1' | '2' | '';
  mmse: number | string;
  adasCog: number | string;
  cdr: string;
  apoe4: string;
  education: number | string;
}

interface ClinicalInformationFormProps {
  values: ClinicalFormValues;
  onChange: (field: keyof ClinicalFormValues, value: any) => void;
  errors?: Record<string, string>;
}

export default function ClinicalInformationForm({
  values,
  onChange,
  errors = {},
}: ClinicalInformationFormProps) {
  const handleNumberChange = (field: keyof ClinicalFormValues, e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(field, val === '' ? '' : Number(val));
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-5 h-full flex flex-col justify-between">
      <div className="space-y-5">
        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-[#078BFF]" />
            <h3 className="text-base font-extrabold text-[#0B2B55]">
              Clinical Information
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Age, sex, MMSE, ADAS-Cog and CDR are required. APOE4 and years of education are optional.
          </p>
        </div>

        {/* Form Inputs Grid */}
        <div className="space-y-4">
          {/* Subject / Case Identifier */}
          <div className="space-y-1">
            <label htmlFor="case-id-input" className="text-xs font-bold text-[#142B4E] flex items-center justify-between">
              <span>Subject / Case ID</span>
              <span className="text-xs font-normal text-slate-400">Left empty, one is created for you</span>
            </label>
            <input
              id="case-id-input"
              aria-label="Subject / Case ID"
              type="text"
              value={values.caseId}
              onChange={(e) => onChange('caseId', e.target.value)}
              placeholder="e.g. ADNI-041-S-6786"
              maxLength={40}
              className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold font-mono text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF]"
            />
            {errors.caseId && <div className="text-xs text-rose-600 font-semibold">{errors.caseId}</div>}
          </div>

          {/* Row 1: Age, Sex, MMSE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Age */}
            <div className="space-y-1">
              <label htmlFor="age-input" className="text-xs font-bold text-[#142B4E]">
                Age (required)
              </label>
              <input
                id="age-input"
                type="number"
                min={18}
                max={120}
                placeholder="e.g. 72"
                value={values.age}
                onChange={(e) => handleNumberChange('age', e)}
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF]"
              />
              {errors.age && <div className="text-xs text-rose-600 font-semibold">{errors.age}</div>}
            </div>

            {/* Sex */}
            <div className="space-y-1">
              <label htmlFor="sex-select" className="text-xs font-bold text-[#142B4E]">
                Sex (required)
              </label>
              <select
                id="sex-select"
                aria-label="Biological Sex"
                value={values.sex}
                onChange={(e) => onChange('sex', e.target.value as '1' | '2' | '')}
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF] cursor-pointer"
              >
                <option value="">Select Sex</option>
                <option value="1">Male</option>
                <option value="2">Female</option>
              </select>
              {errors.sex && <div className="text-xs text-rose-600 font-semibold">{errors.sex}</div>}
            </div>

            {/* MMSE */}
            <div className="space-y-1">
              <label htmlFor="mmse-input" className="text-xs font-bold text-[#142B4E]">
                MMSE (required)
              </label>
              <input
                id="mmse-input"
                type="number"
                min={0}
                max={30}
                placeholder="0 - 30"
                value={values.mmse}
                onChange={(e) => handleNumberChange('mmse', e)}
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF]"
              />
              {errors.mmse && <div className="text-xs text-rose-600 font-semibold">{errors.mmse}</div>}
            </div>
          </div>

          {/* Row 2: ADAS-Cog, CDR, APOE4 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* ADAS-Cog */}
            <div className="space-y-1">
              <label htmlFor="adas-cog-input" className="text-xs font-bold text-[#142B4E]">
                ADAS-Cog (required)
              </label>
              <input
                id="adas-cog-input"
                aria-label="ADAS-Cog 13"
                type="number"
                step="0.1"
                min={0}
                max={85}
                placeholder="0 - 85"
                value={values.adasCog}
                onChange={(e) => handleNumberChange('adasCog', e)}
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF]"
              />
              {errors.adasCog && <div className="text-xs text-rose-600 font-semibold">{errors.adasCog}</div>}
            </div>

            {/* CDR */}
            <div className="space-y-1">
              <label htmlFor="cdr-select" className="text-xs font-bold text-[#142B4E]">
                CDR (required)
              </label>
              <select
                id="cdr-select"
                aria-label="Clinical Dementia Rating (CDR)"
                value={values.cdr === '0.0' ? '0' : values.cdr === '1.0' ? '1' : values.cdr === '2.0' ? '2' : values.cdr === '3.0' ? '3' : values.cdr}
                onChange={(e) => onChange('cdr', e.target.value)}
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF] cursor-pointer"
              >
                <option value="">Select CDR</option>
                <option value="0">0</option>
                <option value="0.5">0.5</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
              {errors.cdr && <div className="text-xs text-rose-600 font-semibold">{errors.cdr}</div>}
            </div>

            {/* APOE4 */}
            <div className="space-y-1">
              <label htmlFor="apoe4-select" className="text-xs font-bold text-[#142B4E]">
                APOE4
              </label>
              <select
                id="apoe4-select"
                aria-label="APOE4 Allele Count"
                value={values.apoe4}
                onChange={(e) => onChange('apoe4', e.target.value)}
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF] cursor-pointer"
              >
                <option value="">Select APOE4</option>
                <option value="0">0</option>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
          </div>

          <div className="space-y-1 sm:w-1/3 sm:pr-2">
            <label htmlFor="education-input" className="text-xs font-bold text-[#142B4E]">
              Years of education
            </label>
            <input
              id="education-input"
              type="number"
              min={0}
              max={30}
              placeholder="e.g. 16"
              value={values.education}
              onChange={(e) => handleNumberChange('education', e)}
              className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF]"
            />
            {errors.education && <div className="text-xs text-rose-600 font-semibold">{errors.education}</div>}
          </div>
        </div>
      </div>

      {/* Row 4: Note Banner matching Screenshot */}
      <div className="p-3.5 rounded-xl bg-[#EAF3FF] border border-[#BFDBFE] flex items-start gap-3 text-xs text-[#0B2B55] mt-4">
        <Info size={16} className="text-[#078BFF] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block text-[#0B2B55]">Note</span>
          <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">
            Use scores from the visit closest to the scans. If APOE4 or education is left empty, a typical value is used and the result page says so.
          </p>
        </div>
      </div>
    </div>
  );
}
