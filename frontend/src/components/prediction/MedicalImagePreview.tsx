import {Trash2, Brain, Activity, CheckCircle2} from 'lucide-react';

interface MedicalImagePreviewProps {
  mriFile: File | null;
  petFile: File | null;
  onRemoveMri: () => void;
  onRemovePet: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export default function MedicalImagePreview({
  mriFile,
  petFile,
  onRemoveMri,
  onRemovePet,
}: MedicalImagePreviewProps) {
  return (
    <div className="space-y-3">
      {/* Section Header */}
      <div className="flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
        <h3 className="text-sm font-extrabold text-[#0B2B55]">
          Uploaded Images (Preview)
        </h3>
      </div>

      {/* Two Preview Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* MRI (T1) Volume Card */}
        <div className="relative rounded-2xl bg-[#06152F] border border-[#0B2B55] p-5 flex flex-col justify-between shadow-md min-h-[160px]">
          {/* Top Row: Badge & Remove */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 bg-[#078BFF]/20 text-[#08D9F2] text-xs font-bold px-3 py-1 rounded-lg border border-[#08D9F2]/30">
              <Brain size={14} className="text-[#078BFF]" />
              <span>MRI (T1)</span>
            </span>

            <button
              type="button"
              onClick={onRemoveMri}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 hover:bg-slate-700 transition-colors cursor-pointer"
              title="Remove MRI Scan"
              aria-label="Remove MRI image"
            >
              <Trash2 size={15} />
            </button>
          </div>

          {/* Middle: Volume File Details */}
          <div className="py-3 space-y-1">
            <div className="text-white text-xs font-bold font-mono truncate" title={mriFile?.name || ''}>
              {mriFile?.name || 'mri_volume.nii.gz'}
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <span>{mriFile ? formatBytes(mriFile.size) : '0 MB'}</span>
              <span>&bull;</span>
              <span className="text-emerald-400 font-medium">3D Volume Staged</span>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="text-[10px] text-slate-500 border-t border-slate-800 pt-2 flex items-center justify-between">
            <span>Standardized 128³ voxel space mapping</span>
            <span className="font-mono text-[#08D9F2]">Target: 2.0mm</span>
          </div>
        </div>

        {/* PET (18F-AV45) Volume Card */}
        <div className="relative rounded-2xl bg-[#06152F] border border-purple-900/50 p-5 flex flex-col justify-between shadow-md min-h-[160px]">
          {/* Top Row: Badge & Remove */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 bg-purple-500/20 text-purple-300 text-xs font-bold px-3 py-1 rounded-lg border border-purple-500/30">
              <Activity size={14} className="text-purple-400" />
              <span>PET (AV45)</span>
            </span>

            <button
              type="button"
              onClick={onRemovePet}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 hover:bg-slate-700 transition-colors cursor-pointer"
              title="Remove PET Scan"
              aria-label="Remove PET image"
            >
              <Trash2 size={15} />
            </button>
          </div>

          {/* Middle: Volume File Details */}
          <div className="py-3 space-y-1">
            <div className="text-white text-xs font-bold font-mono truncate" title={petFile?.name || ''}>
              {petFile?.name || 'pet_volume.nii.gz'}
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <span>{petFile ? formatBytes(petFile.size) : '0 MB'}</span>
              <span>&bull;</span>
              <span className="text-purple-400 font-medium">Static Radiotracer Staged</span>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="text-[10px] text-slate-500 border-t border-slate-800 pt-2 flex items-center justify-between">
            <span>Cerebellar reference normalization</span>
            <span className="font-mono text-purple-400">Target: SUVR</span>
          </div>
        </div>

      </div>
    </div>
  );
}
