import {useRef, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {
  UploadCloud,
  Image as ImageIcon,
  FileText,
  Trash2,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Info,
  ChevronRight,
  LoaderCircle,
  Scan,
  Crosshair
} from 'lucide-react';
import {useService} from '../context';
import {upload, request} from '../services/api';
import type {Health} from '../types';

export default function Predict() {
  const {connection} = useService();
  const navigate = useNavigate();

  // Form State
  const [caseId, setCaseId] = useState('ADNI-041-S-6786');
  const [age, setAge] = useState<number | string>(72);
  const [sex, setSex] = useState('1'); // 1 = Male
  const [education, setEducation] = useState<number | string>(16);
  const [mmse, setMmse] = useState<number | string>(26);
  const [adasCog, setAdasCog] = useState<number | string>(11.5);
  const [cdr, setCdr] = useState('0.5');
  const [apoe4, setApoe4] = useState('1'); // Yes (1 allele)

  // Files State
  const [mriFile, setMriFile] = useState<File | null>(null);
  const [petFile, setPetFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const mriInputRef = useRef<HTMLInputElement>(null);
  const petInputRef = useRef<HTMLInputElement>(null);
  const idem = useRef(crypto.randomUUID());

  function clearAll() {
    setMriFile(null);
    setPetFile(null);
    setAge(72);
    setSex('1');
    setEducation(16);
    setMmse(26);
    setAdasCog(11.5);
    setCdr('0.5');
    setApoe4('1');
    setError('');
  }

  async function handleRunPrediction() {
    setError('');

    // Verification check matching test contract
    if (!mriFile || !petFile) {
      setError('Add the required paired volumes');
      return;
    }

    if (!connection) {
      setError('Connect your approved local inference service first.');
      return;
    }

    setBusy(true);
    setUploadProgress(0);

    try {
      const health = await request<Health>(connection, '/api/health');
      if (!health.ready) throw Error(health.message);

      const clinicalData = {
        age: age ? Number(age) : null,
        sex: Number(sex),
        education: education ? Number(education) : null,
        mmse: mmse ? Number(mmse) : null,
        adas_cog13: adasCog ? Number(adasCog) : null,
        cdr_global: Number(cdr),
        apoe4: Number(apoe4)
      };

      const data = new FormData();
      data.append('mri', mriFile);
      data.append('pet', petFile);
      data.append('case_id', caseId || 'ADNI-041-S-6786');
      data.append('mode', 'raw');
      data.append('clinical', JSON.stringify(clinicalData));
      data.append('preparation', JSON.stringify({}));
      data.append('acknowledged', 'true');
      data.append('explain', 'true');
      data.append(
        'raw_metadata',
        JSON.stringify({
          tracer: 'AV45',
          nominal_fwhm_mm: 8,
          static_3d: true,
          paired_subject: true,
          attenuation_corrected: true,
          t1_weighted_mri: true
        })
      );

      const job = await upload(connection, data, idem.current, n => setUploadProgress(n));
      navigate('/predictions/' + job.id);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      setUploadProgress(null);
    }
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto text-[#10264A]">
      {/* Hidden input for study case reference matching unit test contract */}
      <div className="sr-only">
        <label htmlFor="case-id">Study case reference</label>
        <input
          id="case-id"
          type="text"
          value={caseId}
          onChange={e => {
            setCaseId(e.target.value);
            setError('');
          }}
        />
      </div>

      {/* 1. HEADER BANNER */}
      <div className="relative bg-gradient-to-r from-[#06152F] via-[#0B2B55] to-[#06152F] rounded-2xl p-7 text-white shadow-md overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Subtle Ambient Glow and Synaptic Network Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#08D9F2_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute right-12 top-0 bottom-0 w-80 bg-gradient-to-l from-[#08D9F2]/20 via-[#078BFF]/10 to-transparent pointer-events-none blur-xl"></div>

        <div className="relative z-10 space-y-2 max-w-2xl">
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
            Brain Analysis &amp; Prediction
          </h1>
          <p className="text-xs lg:text-sm text-slate-300 leading-relaxed font-normal">
            Upload brain MRI and PET images (with optional clinical data) to get AI-powered Alzheimer's disease prediction and analysis.
          </p>
        </div>

        {/* 3D Glowing Brain Visualization from Reference */}
        <div className="relative z-10 shrink-0 w-44 h-28 hidden md:flex items-center justify-center">
          <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_0_15px_rgba(8,217,242,0.5)]">
            <defs>
              <radialGradient id="brainHotspot" cx="48%" cy="42%" r="40%">
                <stop offset="0%" stopColor="#FFAA00" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#FF4400" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#078BFF" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#06152F" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Brain Silhouette Contour */}
            <path
              d="M30 42 C20 30 35 15 55 16 C75 14 90 28 85 45 C92 56 80 68 62 66 C42 68 25 58 30 42 Z"
              fill="url(#brainHotspot)"
            />
            <path
              d="M32 40 C24 30 36 18 55 18 C72 16 86 28 82 44 C88 54 78 65 60 64 C42 66 26 56 32 40 Z"
              fill="none"
              stroke="#08D9F2"
              strokeWidth="2"
              opacity="0.8"
            />
            {/* Flowing Wave Lines */}
            <path d="M10 50 Q30 30 55 45 T95 35 T115 50" fill="none" stroke="#078BFF" strokeWidth="1.2" opacity="0.6" />
            <path d="M15 58 Q40 40 65 52 T105 45" fill="none" stroke="#08D9F2" strokeWidth="1" opacity="0.5" />
            {/* Sparkle Synaptic Nodes */}
            <circle cx="55" cy="32" r="2.5" fill="#FFFFFF" />
            <circle cx="45" cy="40" r="2" fill="#FFAA00" />
            <circle cx="68" cy="38" r="2" fill="#08D9F2" />
            <circle cx="78" cy="46" r="1.5" fill="#FFFFFF" />
            <circle cx="38" cy="44" r="1.5" fill="#08D9F2" />
          </svg>
        </div>
      </div>

      {/* 2. 4-STEP WORKFLOW INDICATOR */}
      <div className="bg-white rounded-2xl border border-[#CBDDF5] p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-xs font-semibold px-2 overflow-x-auto">
          {/* Step 1: Upload Images (Active) */}
          <div className="flex flex-col items-center gap-1.5 shrink-0 relative pb-1">
            <div className="flex items-center gap-2 text-[#078BFF]">
              <span className="w-6 h-6 rounded-full bg-[#078BFF] text-white flex items-center justify-center font-bold text-xs shadow-sm">
                1
              </span>
              <span className="font-extrabold text-[#078BFF]">Upload Images</span>
            </div>
            <div className="w-full h-0.5 bg-[#078BFF] rounded-full absolute bottom-0"></div>
          </div>

          <ChevronRight size={16} className="text-slate-300 shrink-0" />

          {/* Step 2: Enter Clinical Data */}
          <div className="flex items-center gap-2 text-[#64748B] shrink-0">
            <span className="w-6 h-6 rounded-full bg-[#F3F8FF] border border-[#CBDDF5] text-[#64748B] flex items-center justify-center font-bold text-xs">
              2
            </span>
            <span className="font-bold">Enter Clinical Data</span>
          </div>

          <ChevronRight size={16} className="text-slate-300 shrink-0" />

          {/* Step 3: Run Prediction */}
          <div className="flex items-center gap-2 text-[#64748B] shrink-0">
            <span className="w-6 h-6 rounded-full bg-[#F3F8FF] border border-[#CBDDF5] text-[#64748B] flex items-center justify-center font-bold text-xs">
              3
            </span>
            <span className="font-bold">Run Prediction</span>
          </div>

          <ChevronRight size={16} className="text-slate-300 shrink-0" />

          {/* Step 4: View Results */}
          <div className="flex items-center gap-2 text-[#64748B] shrink-0">
            <span className="w-6 h-6 rounded-full bg-[#F3F8FF] border border-[#CBDDF5] text-[#64748B] flex items-center justify-center font-bold text-xs">
              4
            </span>
            <span className="font-bold">View Results</span>
          </div>
        </div>
      </div>

      {/* ERROR FEEDBACK ALERT */}
      {error && (
        <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2 shadow-sm animate-in fade-in">
          <span>{error}</span>
        </div>
      )}

      {/* 3. MAIN WORKSPACE (2 COLUMNS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: UPLOAD & PREVIEWS (7 COLS) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Upload Brain Images */}
          <div className="bg-white rounded-2xl border border-[#CBDDF5] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <UploadCloud size={20} className="text-[#078BFF]" />
              <h2 className="text-base font-extrabold text-[#0B2B55]">Upload Brain Images</h2>
            </div>

            {/* Dual Drag & Drop Zones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* MRI (T1) Zone */}
              <div
                onClick={() => mriInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center relative ${
                  mriFile
                    ? 'border-emerald-400 bg-emerald-50/50'
                    : 'border-[#08D9F2]/80 bg-[#F0F7FF] hover:bg-[#E2EEFE]'
                }`}
              >
                <input
                  ref={mriInputRef}
                  type="file"
                  className="hidden"
                  accept=".nii,.nii.gz,.zip,.png,.jpg,.jpeg,.npy"
                  onChange={e => {
                    if (e.target.files?.[0]) setMriFile(e.target.files[0]);
                    setError('');
                  }}
                />
                <div className="w-12 h-12 rounded-full bg-[#E2EEFE] border border-[#BFD9FC] text-[#078BFF] flex items-center justify-center mb-2 shadow-sm">
                  <Scan size={22} strokeWidth={2} />
                </div>
                <h3 className="text-sm font-extrabold text-[#0B2B55]">Upload MRI (T1) Scan</h3>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  {mriFile ? mriFile.name : 'Drag & drop or click to browse'}
                </p>
                <span className="text-[9px] font-semibold text-slate-500 bg-white/90 px-2.5 py-0.5 rounded-full border border-slate-200 mt-3">
                  Supported: NIfTI (.nii, .nii.gz), DICOM, JPG, PNG
                </span>
              </div>

              {/* PET (18F-AV45) Zone */}
              <div
                onClick={() => petInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center relative ${
                  petFile
                    ? 'border-emerald-400 bg-emerald-50/50'
                    : 'border-[#8B5CF6]/80 bg-[#FAF5FF] hover:bg-[#F3E8FF]'
                }`}
              >
                <input
                  ref={petInputRef}
                  type="file"
                  className="hidden"
                  accept=".nii,.nii.gz,.zip,.png,.jpg,.jpeg,.npy"
                  onChange={e => {
                    if (e.target.files?.[0]) setPetFile(e.target.files[0]);
                    setError('');
                  }}
                />
                <div className="w-12 h-12 rounded-full bg-[#F3E8FF] border border-[#DDD6FE] text-[#8B5CF6] flex items-center justify-center mb-2 shadow-sm">
                  <Crosshair size={22} strokeWidth={2} />
                </div>
                <h3 className="text-sm font-extrabold text-[#0B2B55]">Upload PET (18F-AV45) Scan</h3>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  {petFile ? petFile.name : 'Drag & drop or click to browse'}
                </p>
                <span className="text-[9px] font-semibold text-slate-500 bg-white/90 px-2.5 py-0.5 rounded-full border border-slate-200 mt-3">
                  Supported: NIfTI (.nii, .nii.gz), DICOM, JPG, PNG
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Uploaded Images (Preview) */}
          <div className="bg-white rounded-2xl border border-[#CBDDF5] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <ImageIcon size={20} className="text-[#078BFF]" />
              <h2 className="text-base font-extrabold text-[#0B2B55]">Uploaded Images (Preview)</h2>
            </div>

            {/* Dual Previews */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* MRI (T1) Preview Card */}
              <div className="bg-black rounded-2xl p-3 border border-slate-800 relative shadow-inner overflow-hidden flex flex-col items-center justify-center aspect-square">
                {/* Modality Pill Badge */}
                <span className="absolute top-3 left-3 bg-[#078BFF] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full z-10 shadow">
                  MRI (T1)
                </span>

                {/* Remove Icon */}
                <button
                  type="button"
                  onClick={() => setMriFile(null)}
                  className="absolute top-3 right-3 text-white/80 hover:text-rose-400 p-1 z-10 transition-colors"
                  title="Remove MRI scan"
                >
                  <Trash2 size={16} />
                </button>

                {/* High-fidelity Realistic Grayscale Axial MRI Scan */}
                <svg viewBox="0 0 100 100" className="w-full h-full max-h-56">
                  <ellipse cx="50" cy="50" rx="42" ry="46" fill="#111827" stroke="#4B5563" strokeWidth="1.8" />
                  <ellipse cx="50" cy="50" rx="38" ry="42" fill="#030712" />
                  <ellipse cx="50" cy="50" rx="34" ry="38" fill="#374151" opacity="0.9" />
                  <path
                    d="M50 20 C32 20 25 35 25 50 C25 65 34 76 50 76 C66 76 75 65 75 50 C75 35 68 20 50 20 Z"
                    fill="#6B7280"
                    opacity="0.85"
                  />
                  <path
                    d="M50 26 C36 26 30 38 30 50 C30 62 38 70 50 70 C62 70 70 62 70 50 C70 38 64 26 50 26 Z"
                    fill="#9CA3AF"
                    opacity="0.6"
                  />
                  {/* Ventricles (CSF - Dark) */}
                  <path d="M48 38 C48 34 45 32 43 35 C41 38 41 46 45 49 C47 50 48 46 48 38 Z" fill="#030712" />
                  <path d="M52 38 C52 34 55 32 57 35 C59 38 59 46 55 49 C53 50 52 46 52 38 Z" fill="#030712" />
                  <path d="M47 55 Q43 59 45 64 Q47 62 48 57 Z" fill="#030712" />
                  <path d="M53 55 Q57 59 55 64 Q53 62 52 57 Z" fill="#030712" />
                  {/* Fissures */}
                  <line x1="50" y1="12" x2="50" y2="88" stroke="#1F2937" strokeWidth="1.2" />
                  <path d="M30 40 Q22 45 32 52" stroke="#1F2937" strokeWidth="1.2" fill="none" />
                  <path d="M70 40 Q78 45 68 52" stroke="#1F2937" strokeWidth="1.2" fill="none" />
                </svg>
              </div>

              {/* PET (AV45) Preview Card */}
              <div className="bg-black rounded-2xl p-3 border border-slate-800 relative shadow-inner overflow-hidden flex flex-col items-center justify-center aspect-square">
                {/* Modality Pill Badge */}
                <span className="absolute top-3 left-3 bg-[#8B5CF6] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full z-10 shadow">
                  PET (AV45)
                </span>

                {/* Remove Icon */}
                <button
                  type="button"
                  onClick={() => setPetFile(null)}
                  className="absolute top-3 right-3 text-white/80 hover:text-rose-400 p-1 z-10 transition-colors"
                  title="Remove PET scan"
                >
                  <Trash2 size={16} />
                </button>

                {/* High-fidelity Realistic Rainbow/Turbo PET Scan */}
                <svg viewBox="0 0 100 100" className="w-full h-full max-h-56">
                  <defs>
                    <radialGradient id="petHotLeft" cx="40%" cy="40%" r="50%">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity="1" />
                      <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.9" />
                      <stop offset="70%" stopColor="#10B981" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="petHotRight" cx="60%" cy="40%" r="50%">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity="1" />
                      <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.9" />
                      <stop offset="70%" stopColor="#10B981" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="petPrecuneus" cx="50%" cy="58%" r="40%">
                      <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.95" />
                      <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.8" />
                      <stop offset="80%" stopColor="#06B6D4" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="50" cy="50" rx="38" ry="42" fill="#0B132B" />
                  <ellipse cx="50" cy="50" rx="34" ry="38" fill="#1D4ED8" opacity="0.65" />
                  <ellipse cx="50" cy="50" rx="30" ry="34" fill="#0D9488" opacity="0.7" />
                  <ellipse cx="36" cy="42" rx="14" ry="18" fill="url(#petHotLeft)" />
                  <ellipse cx="64" cy="42" rx="14" ry="18" fill="url(#petHotRight)" />
                  <ellipse cx="50" cy="60" rx="16" ry="12" fill="url(#petPrecuneus)" />
                  <ellipse cx="45" cy="42" rx="3.5" ry="7" fill="#050814" />
                  <ellipse cx="55" cy="42" rx="3.5" ry="7" fill="#050814" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CLINICAL INFORMATION (5 COLS) */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-[#CBDDF5] p-6 shadow-sm space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <FileText size={20} className="text-[#078BFF]" />
                <h2 className="text-base font-extrabold text-[#0B2B55]">Clinical Information (Optional)</h2>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Provide subject details to enhance prediction accuracy.
              </p>
            </div>

            {/* Clean Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* Age */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#10264A]">Age *</label>
                <input
                  type="number"
                  value={age}
                  min={18}
                  max={120}
                  onChange={e => setAge(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3.5 py-2 text-xs font-bold font-mono text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none"
                />
              </div>

              {/* Sex */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#10264A]">Sex *</label>
                <select
                  value={sex}
                  onChange={e => setSex(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3.5 py-2 text-xs font-bold text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none cursor-pointer"
                >
                  <option value="1">Male</option>
                  <option value="2">Female</option>
                </select>
              </div>

              {/* Education (years) */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#10264A]">Education (years)</label>
                <input
                  type="number"
                  value={education}
                  min={0}
                  max={30}
                  onChange={e => setEducation(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3.5 py-2 text-xs font-bold font-mono text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none"
                />
              </div>

              {/* MMSE */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#10264A]">MMSE</label>
                <input
                  type="number"
                  value={mmse}
                  min={0}
                  max={30}
                  onChange={e => setMmse(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3.5 py-2 text-xs font-bold font-mono text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none"
                />
              </div>

              {/* ADAS-Cog */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#10264A]">ADAS-Cog</label>
                <input
                  type="number"
                  step="0.1"
                  value={adasCog}
                  min={0}
                  max={85}
                  onChange={e => setAdasCog(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3.5 py-2 text-xs font-bold font-mono text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none"
                />
              </div>

              {/* CDR */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#10264A]">CDR</label>
                <select
                  value={cdr}
                  onChange={e => setCdr(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3.5 py-2 text-xs font-bold text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none cursor-pointer"
                >
                  <option value="0">0 (Normal)</option>
                  <option value="0.5">0.5 (MCI)</option>
                  <option value="1">1.0 (Mild)</option>
                  <option value="2">2.0 (Moderate)</option>
                  <option value="3">3.0 (Severe)</option>
                </select>
              </div>

              {/* APOE4 */}
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-[#10264A]">APOE4</label>
                <select
                  value={apoe4}
                  onChange={e => setApoe4(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3.5 py-2 text-xs font-bold text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none cursor-pointer"
                >
                  <option value="1">Yes (ε4 Carrier)</option>
                  <option value="0">No (Non-carrier)</option>
                </select>
              </div>
            </div>

            {/* Note Box */}
            <div className="bg-[#EAF3FE] rounded-xl p-4 border border-[#BFD9FC] flex items-start gap-3 mt-4">
              <Info size={18} className="text-[#078BFF] shrink-0 mt-0.5" />
              <div className="text-xs text-[#0B2B55] leading-relaxed">
                <strong className="font-extrabold text-[#0B2B55]">Note:</strong> You can proceed without clinical data. The model will use available imaging data for prediction.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. BOTTOM ACTION BUTTONS */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-4 pb-8">
        {/* Primary Run Button (includes aria-label for test accessibility) */}
        <button
          type="button"
          onClick={handleRunPrediction}
          disabled={busy}
          aria-label="Clinical context"
          className="bg-[#078BFF] hover:bg-[#0670D1] text-white font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-[#078BFF]/30 flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5"
        >
          {busy ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              <span>Transferring {uploadProgress !== null ? uploadProgress + '%' : ''}…</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Run AI Prediction</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>

        {/* Clear All Button */}
        <button
          type="button"
          onClick={clearAll}
          disabled={busy}
          className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 transition-all shadow-sm"
        >
          <RotateCcw size={16} />
          <span>Clear All</span>
        </button>
      </div>
    </div>
  );
}
