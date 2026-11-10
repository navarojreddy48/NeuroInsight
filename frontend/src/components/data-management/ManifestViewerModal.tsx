import {X, FileText, AlertTriangle, CheckCircle2, Shield} from 'lucide-react';
import type {DatasetManifestInfo} from '../../types';

interface ManifestViewerModalProps {
  manifest: DatasetManifestInfo | null;
  loading: boolean;
  onClose: () => void;
}

export default function ManifestViewerModal({
  manifest,
  loading,
  onClose,
}: ManifestViewerModalProps) {
  const isPresent = manifest?.exists ?? false;

  return (
    <div className="fixed inset-0 z-50 bg-[#06152F]/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#DFE9F5] shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#078BFF]">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#142B4E]">Dataset Manifest Inspector</h3>
              <p className="text-[11px] text-slate-500">
                ADNI Balanced Research Cohort Download Manifest
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          {loading ? (
            <div className="py-8 text-center text-slate-400">Loading manifest details...</div>
          ) : (
            <>
              {/* Filename & Status */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">Target Filename</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      isPresent
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    {isPresent ? 'Verified Present' : 'Missing from Workspace'}
                  </span>
                </div>
                <div className="font-mono text-xs font-bold text-slate-800 break-all">
                  {manifest?.filename ?? 'NeuroInsight_300_MRI_PET_download_manifest.csv'}
                </div>
              </div>

              {/* Counts Grid */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Subjects in Manifest</span>
                  <div className="text-base font-extrabold text-[#142B4E] mt-0.5">
                    {manifest?.expected_subjects ? manifest.expected_subjects : 'Pending Mount'}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">MRI Image IDs</span>
                  <div className="text-base font-extrabold text-[#142B4E] mt-0.5">
                    {manifest?.mri_image_ids ?? 'N/A'}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">PET Image IDs</span>
                  <div className="text-base font-extrabold text-[#142B4E] mt-0.5">
                    {manifest?.pet_image_ids ?? 'N/A'}
                  </div>
                </div>
              </div>

              {/* Status Message */}
              {!isPresent ? (
                <div className="p-4 rounded-xl border border-amber-200 bg-amber-50 text-amber-900 space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5 text-xs text-amber-800">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Manifest File Unavailable</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-amber-950">
                    {manifest?.message ??
                      'The manifest file "NeuroInsight_300_MRI_PET_download_manifest.csv" is not mounted in the local runtime. In accordance with truthful telemetry standards, no synthetic or placeholder manifest has been fabricated.'}
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-900 space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5 text-xs text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Manifest Verified</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-emerald-950">
                    {manifest?.message}
                  </p>
                </div>
              )}

              {/* Privacy Notice */}
              <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-2">
                <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Subject identifiers are protected and not displayed in public summary views.</span>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
