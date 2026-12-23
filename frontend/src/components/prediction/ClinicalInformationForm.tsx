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
    <div className="glass p-6 space-y-5 h-full flex flex-col justify-between">
      <div className="space-y-5">
        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-accent" />
            <h3 className="text-lg font-semibold text-ink">
              Clinical Information
            </h3>
          </div>
          <p className="text-[0.8125rem] text-ink-3">
            Age, sex, MMSE, ADAS-Cog and CDR are required. APOE4 and years of education are optional.
          </p>
        </div>

        {/* Form Inputs Grid */}
        <div className="space-y-4">
          {/* Subject / Case Identifier */}
          <div className="space-y-1">
            <label htmlFor="case-id-input" className="text-[0.8125rem] font-semibold text-ink flex flex-wrap items-center justify-between gap-x-3">
              <span>Subject / Case ID</span>
              <span className="text-[0.8125rem] font-normal text-ink-3">Left empty, one is created for you</span>
            </label>
            <input
              id="case-id-input"
              aria-label="Subject / Case ID"
              type="text"
              value={values.caseId}
              onChange={(e) => onChange('caseId', e.target.value)}
              placeholder="e.g. DEMO-0001"
              maxLength={40}
              className="input text-[0.9375rem] w-full px-3 py-2 font-mono"
            />
            {errors.caseId && <div className="text-[0.8125rem] text-rose-600 font-semibold">{errors.caseId}</div>}
          </div>

          {/* Row 1: Age, Sex, MMSE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Age */}
            <div className="space-y-1">
              <label htmlFor="age-input" className="text-[0.8125rem] font-semibold text-ink">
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
                className="input text-[0.9375rem] w-full px-3 py-2"
              />
              {errors.age && <div className="text-[0.8125rem] text-rose-600 font-semibold">{errors.age}</div>}
            </div>

            {/* Sex */}
            <div className="space-y-1">
              <label htmlFor="sex-select" className="text-[0.8125rem] font-semibold text-ink">
                Sex (required)
              </label>
              <select
                id="sex-select"
                aria-label="Biological Sex"
                value={values.sex}
                onChange={(e) => onChange('sex', e.target.value as '1' | '2' | '')}
                className="input text-[0.9375rem] w-full px-3 py-2 cursor-pointer"
              >
                <option value="">Select Sex</option>
                <option value="1">Male</option>
                <option value="2">Female</option>
              </select>
              {errors.sex && <div className="text-[0.8125rem] text-rose-600 font-semibold">{errors.sex}</div>}
            </div>

            {/* MMSE */}
            <div className="space-y-1">
              <label htmlFor="mmse-input" className="text-[0.8125rem] font-semibold text-ink">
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
                className="input text-[0.9375rem] w-full px-3 py-2"
              />
              {errors.mmse && <div className="text-[0.8125rem] text-rose-600 font-semibold">{errors.mmse}</div>}
            </div>
          </div>

          {/* Row 2: ADAS-Cog, CDR, APOE4 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* ADAS-Cog */}
            <div className="space-y-1">
              <label htmlFor="adas-cog-input" className="text-[0.8125rem] font-semibold text-ink">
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
                className="input text-[0.9375rem] w-full px-3 py-2"
              />
              {errors.adasCog && <div className="text-[0.8125rem] text-rose-600 font-semibold">{errors.adasCog}</div>}
            </div>

            {/* CDR */}
            <div className="space-y-1">
              <label htmlFor="cdr-select" className="text-[0.8125rem] font-semibold text-ink">
                CDR (required)
              </label>
              <select
                id="cdr-select"
                aria-label="Clinical Dementia Rating (CDR)"
                value={values.cdr === '0.0' ? '0' : values.cdr === '1.0' ? '1' : values.cdr === '2.0' ? '2' : values.cdr === '3.0' ? '3' : values.cdr}
                onChange={(e) => onChange('cdr', e.target.value)}
                className="input text-[0.9375rem] w-full px-3 py-2 cursor-pointer"
              >
                <option value="">Select CDR</option>
                <option value="0">0</option>
                <option value="0.5">0.5</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
              {errors.cdr && <div className="text-[0.8125rem] text-rose-600 font-semibold">{errors.cdr}</div>}
            </div>

            {/* APOE4 */}
            <div className="space-y-1">
              <label htmlFor="apoe4-select" className="text-[0.8125rem] font-semibold text-ink">
                APOE4
              </label>
              <select
                id="apoe4-select"
                aria-label="APOE4 Allele Count"
                value={values.apoe4}
                onChange={(e) => onChange('apoe4', e.target.value)}
                className="input text-[0.9375rem] w-full px-3 py-2 cursor-pointer"
              >
                <option value="">Select APOE4</option>
                <option value="0">0</option>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
          </div>

          <div className="space-y-1 sm:w-1/3 sm:pr-2">
            <label htmlFor="education-input" className="text-[0.8125rem] font-semibold text-ink">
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
              className="input text-[0.9375rem] w-full px-3 py-2"
            />
            {errors.education && <div className="text-[0.8125rem] text-rose-600 font-semibold">{errors.education}</div>}
          </div>
        </div>
      </div>

      {/* Row 4: Note Banner matching Screenshot */}
      <div className="p-3.5 rounded-2xl bg-white/45 border border-line flex items-start gap-3 text-[0.8125rem] text-ink mt-4">
        <Info size={16} className="text-accent shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold block text-ink">Note</span>
          <p className="text-ink-2 text-[0.8125rem] mt-0.5 leading-relaxed">
            Use scores from the visit closest to the scans. If APOE4 or education is left empty, a typical value is used and the result page says so.
          </p>
        </div>
      </div>
    </div>
  );
}
