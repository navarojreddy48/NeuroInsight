import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {
  Printer,
  Download,
  ArrowUpRight,
  ShieldCheck,
  Brain,
  Activity,
  Layers,
  AlertCircle,
  Calendar,
  Hash,
  Loader2,
  ImageOff
} from 'lucide-react';
import {fetchSliceBlobUrl, downloadPredictionReport} from '../../services/api';
import EffectBars from '../results/EffectBars';
import type {Job} from '../../types';
import {isCurrent, modelName} from '../../data/modelName';

interface ReportDossierProps {
  job: Job;
}

export default function ReportDossier({job}: ReportDossierProps) {
  const [activePlane, setActivePlane] = useState<'axial' | 'coronal' | 'sagittal'>('axial');
  const [mriSliceUrl, setMriSliceUrl] = useState<string | null>(null);
  const [petSliceUrl, setPetSliceUrl] = useState<string | null>(null);
  const [loadingMri, setLoadingMri] = useState(false);
  const [loadingPet, setLoadingPet] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const result = job.result;
  const probs = result?.probabilities;
  const predClass = job.predicted_class || 'UNKNOWN';

  // Fetch genuine patient-specific MRI & PET slices for the report
  useEffect(() => {
    let active = true;
    let localMri: string | null = null;
    let localPet: string | null = null;

    if (!job.id) return;

    setLoadingMri(true);
    setLoadingPet(true);

    fetchSliceBlobUrl(job.id, 'mri', activePlane).then((url) => {
      if (!active) {
        if (url && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(url);
        return;
      }
      localMri = url;
      setMriSliceUrl(url);
      setLoadingMri(false);
    });

    fetchSliceBlobUrl(job.id, 'pet', activePlane).then((url) => {
      if (!active) {
        if (url && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(url);
        return;
      }
      localPet = url;
      setPetSliceUrl(url);
      setLoadingPet(false);
    });

    return () => {
      active = false;
      if (localMri && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(localMri);
      if (localPet && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(localPet);
    };
  }, [job.id, activePlane]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      await downloadPredictionReport(job.id, job.case_id);
    } catch (err) {
      console.error('Failed to download report', err);
    } finally {
      setDownloading(false);
    }
  };

  const formatDate = (epoch?: number) => {
    if (!epoch) return 'N/A';
    return new Date(epoch * 1000).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  // Safe clinical values extraction
  const regionalWhy = result?.regional_models?.status === 'completed' ? result.regional_models.explanation : undefined;

  const maxProb = probs
    ? Math.max(probs.CN ?? 0, probs.MCI ?? 0, probs.AD ?? 0)
    : 0;

  return (
    <div className="glass p-6 lg:p-8 space-y-6 print:p-0 print:border-none print:shadow-none">
      
      {/* 1. Dossier Header & Action Bar */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-line">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-accent font-semibold text-[0.8125rem]">
            <ShieldCheck size={16} />
            <span>Analysis report</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
            {job.case_id}
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-[0.8125rem] text-ink-3 font-mono">
            <span className="flex items-center gap-1">
              <Hash size={13} className="text-ink-3" />
              <span>Job: {job.id}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar size={13} className="text-ink-3" />
              <span>{formatDate(job.created)}</span>
            </span>
          </div>
        </div>

        {/* Action Buttons (Hidden on Print) */}
        <div className="flex flex-wrap items-center gap-2.5 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="btn btn-glass !py-2 !px-4 !text-sm"
            title="Print or Save as PDF"
          >
            <Printer size={15} className="text-accent" />
            <span>Print / PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadReport}
            disabled={downloading}
            className="btn btn-glass !py-2 !px-4 !text-sm"
            title="Download JSON clinical report"
          >
            {downloading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Download size={15} className="text-accent" />
            )}
            <span>Export JSON</span>
          </button>

          <Link
            to={`/predictions/${job.id}`}
            className="btn btn-primary"
          >
            <span>Full Prediction View</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* 2. Primary Classification Finding Banner */}
      <div className="p-6 rounded-2xl bg-white/60 border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[0.8125rem] font-semibold text-ink-3">
            Result
          </span>
          <div className="text-2xl font-semibold flex items-center gap-2.5">
            <span>
              {predClass === 'CN'
                ? 'Cognitively Normal (CN)'
                : predClass === 'MCI'
                ? 'Mild Cognitive Impairment (MCI)'
                : predClass === 'AD'
                ? "Alzheimer's Disease (AD)"
                : predClass}
            </span>
          </div>
          <p className="text-[0.8125rem] text-ink-2 max-w-xl">
            {isCurrent(result)
              ? 'From the hybrid deep-learning network (3D MRI and PET networks and region features, fused with the clinical data entered).'
              : 'From a previous version of NeuroInsight. Run the analysis again to use the current models.'}
          </p>
        </div>

        <div className="text-right sm:border-l sm:border-line sm:pl-6 shrink-0">
          <span className="text-[0.8125rem] font-semibold text-ink-3 block">Model Probability</span>
          <div className="display text-5xl">
            {probs ? `${(maxProb * 100).toFixed(1)}%` : '—'}
          </div>
          <span className="text-[0.8125rem] text-ink-3 font-mono">Not a calibrated risk</span>
        </div>
      </div>

      {/* 3. Class Probability Spectrum */}
      <div className="space-y-3 p-5 rounded-2xl bg-white/45 border border-line">
        <div className="flex items-center justify-between">
          <h4 className="text-[0.8125rem] font-semibold text-ink">
            Probability for each group
          </h4>
          <span className="text-[0.8125rem] font-mono text-ink-3">CN, MCI and AD</span>
        </div>

        {probs ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {code: 'CN', name: 'Cognitively Normal', val: probs.CN ?? 0, color: 'bg-cn', text: 'text-cn'},
              {code: 'MCI', name: 'Mild Cognitive Impairment', val: probs.MCI ?? 0, color: 'bg-mci', text: 'text-mci'},
              {code: 'AD', name: "Alzheimer's Disease", val: probs.AD ?? 0, color: 'bg-ad', text: 'text-ad'},
            ].map((c) => {
              const isTarget = predClass === c.code;
              return (
                <div
                  key={c.code}
                  className={`p-3 rounded-2xl border bg-white/60 space-y-1.5 ${
                    isTarget ? 'border-accent ring-2 ring-accent/20' : 'border-line'
                  }`}
                >
                  <div className="flex justify-between items-center text-[0.8125rem]">
                    <span className="font-semibold text-ink-2">{c.code}</span>
                    <span className={`font-mono font-semibold ${c.text}`}>
                      {(c.val * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-ink/6 h-2 rounded-full overflow-hidden">
                    <div className={`${c.color} h-full rounded-full transition-all duration-500`} style={{width: `${c.val * 100}%`} as React.CSSProperties} />
                  </div>
                  <span className="text-[0.8125rem] text-ink-3 truncate block">{c.name}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-[0.8125rem] text-ink-3">Probability distribution record pending inference.</p>
        )}
      </div>

      {/* 4. Multimodal Imaging Cross-Sections Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers size={16} className="text-accent" />
            <h4 className="text-sm font-semibold text-ink">
              Multimodal Imaging Cross-Sections
            </h4>
          </div>

          {/* Plane Selector */}
          <div className="flex items-center p-0.5 bg-ink/6 rounded-lg border border-line text-[0.8125rem] font-semibold">
            {(['axial', 'coronal', 'sagittal'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setActivePlane(p)}
                className={`px-2.5 py-1 rounded-md capitalize transition-all cursor-pointer ${
                  activePlane === p
                    ? 'bg-accent text-white'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Side-by-Side Slices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* MRI Slice Panel */}
          <div className="p-4 rounded-2xl bg-white/45 border border-line space-y-2.5">
            <div className="flex items-center justify-between text-[0.8125rem]">
              <span className="font-semibold text-accent flex items-center gap-1.5">
                <Brain size={14} />
                <span>T1-Weighted Structural MRI</span>
              </span>
              <span className="font-mono text-[0.8125rem] text-ink-3 capitalize">
                {activePlane} Plane
              </span>
            </div>

            <div className="relative rounded-xl bg-black border border-slate-800 aspect-16/10 flex items-center justify-center overflow-hidden">
              {loadingMri ? (
                <div className="flex items-center gap-2 text-slate-300 text-[0.8125rem]">
                  <Loader2 size={16} className="animate-spin" />
                  <span>Loading MRI slice...</span>
                </div>
              ) : mriSliceUrl ? (
                <img
                  src={mriSliceUrl}
                  alt={`T1 MRI ${activePlane} slice`}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="flex items-center gap-1.5 text-slate-300 text-[0.8125rem]">
                  <ImageOff size={15} />
                  <span>MRI slice preview unavailable</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-[0.8125rem] text-ink-3 font-mono">
              <span>Standardized 128³ @ 2.0mm</span>
              <span>Percentile Scaled (Z-Score)</span>
            </div>
          </div>

          {/* PET Slice Panel */}
          <div className="p-4 rounded-2xl bg-white/45 border border-line space-y-2.5">
            <div className="flex items-center justify-between text-[0.8125rem]">
              <span className="font-semibold text-ad flex items-center gap-1.5">
                <Activity size={14} />
                <span>18F-AV45 Amyloid PET Radiotracer</span>
              </span>
              <span className="font-mono text-[0.8125rem] text-ink-3 capitalize">
                {activePlane} Plane
              </span>
            </div>

            <div className="relative rounded-xl bg-black border border-slate-800 aspect-16/10 flex items-center justify-center overflow-hidden">
              {loadingPet ? (
                <div className="flex items-center gap-2 text-slate-300 text-[0.8125rem]">
                  <Loader2 size={16} className="animate-spin" />
                  <span>Loading PET slice...</span>
                </div>
              ) : petSliceUrl ? (
                <img
                  src={petSliceUrl}
                  alt={`18F-AV45 PET ${activePlane} slice`}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="flex items-center gap-1.5 text-slate-300 text-[0.8125rem]">
                  <ImageOff size={15} />
                  <span>PET slice preview unavailable</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-[0.8125rem] text-ink-3 font-mono">
              <span>Cerebellar Cortex Reference</span>
              <span>SUVR Molecular Scaled</span>
            </div>
          </div>

        </div>
      </div>

      {/* 5. Explanation of the model that gave the result */}
      {regionalWhy ? (
        <div className="glass p-5 space-y-4 text-ink">
          <div>
            <h4 className="text-sm font-semibold">What pointed to {regionalWhy.three_class.towards}</h4>
            <p className="text-[0.8125rem] text-ink-2 mt-1">
              Longer bars moved the score more. They show what the model used, not the cause of a condition.
            </p>
          </div>
          <EffectBars
            rows={regionalWhy.three_class.totals}
            right={regionalWhy.three_class.towards}
            left="Other groups"
            positive="bg-accent"
            negative="bg-slate-500"
          />
        </div>
      ) : null}

      {/* 6. Technical Integrity & Audit Signatures */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-white/45 border border-line text-[0.8125rem]">
        <div>
          <span className="text-[0.8125rem] text-ink-3 block font-semibold">Trained Model Checkpoint</span>
          <span className="font-mono text-ink-2 text-[0.8125rem] truncate block" title={result?.model_sha256 || ''}>
            {result?.model_sha256 || 'Not loaded'}
          </span>
        </div>
        <div>
          <span className="text-[0.8125rem] text-ink-3 block font-semibold">Audited Parameter Architecture</span>
          <span className="font-mono text-ink-2 text-[0.8125rem]">
            {modelName(result)}
          </span>
        </div>
        <div>
          <span className="text-[0.8125rem] text-ink-3 block font-semibold">T1 MRI Volume Digest</span>
          <span className="font-mono text-ink-2 text-[0.8125rem] truncate block" title={result?.input_sha256?.mri || ''}>
            {result?.input_sha256?.mri || 'Not loaded'}
          </span>
        </div>
        <div>
          <span className="text-[0.8125rem] text-ink-3 block font-semibold">18F-AV45 PET Volume Digest</span>
          <span className="font-mono text-ink-2 text-[0.8125rem] truncate block" title={result?.input_sha256?.pet || ''}>
            {result?.input_sha256?.pet || 'Not loaded'}
          </span>
        </div>
      </div>

      {/* 7. Regulatory & Certification Footer */}
      <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.8125rem] text-ink-3">
        <div className="flex items-center gap-2">
          <AlertCircle size={15} className="text-amber-500 shrink-0" />
          <span>
            <strong>Investigational Research Notice:</strong> For scientific exploration only. Not for standalone clinical diagnosis.
          </span>
        </div>
        <div className="text-[0.8125rem] font-mono text-ink-3 shrink-0">
          Generated via NeuroInsight Multimodal Engine
        </div>
      </div>

    </div>
  );
}
