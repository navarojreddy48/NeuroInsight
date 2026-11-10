import {Brain, Activity, FileSpreadsheet, HardDrive, ShieldAlert} from 'lucide-react';
import type {DatasetOverview} from '../../types';

interface MultimodalAvailabilityProps {
  overview: DatasetOverview | null;
}

export default function MultimodalAvailability({overview}: MultimodalAvailabilityProps) {
  const mri = overview?.modalities?.mri;
  const pet = overview?.modalities?.pet;
  const clin = overview?.modalities?.clinical;

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'Available':
        return <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold">Available</span>;
      case 'Partially Available':
        return <span className="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs font-bold">Partially Available</span>;
      case 'Missing':
        return <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-bold">Missing</span>;
      case 'Not Verified':
      default:
        return <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">Not Verified</span>;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-5">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-[#142B4E]">Multimodal Data Availability</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Independent auditing across volumetric imaging stores and relational clinical metadata.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
          <HardDrive className="w-3.5 h-3.5 text-slate-400" />
          <span>Independent verification protocol</span>
        </div>
      </div>

      {/* 3 Modality Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* T1-weighted MRI Card */}
        <div className="rounded-xl border border-[#DFE9F5] p-5 bg-gradient-to-b from-blue-50/20 to-white space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-[#078BFF]">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#142B4E]">T1-weighted MRI</h4>
                <span className="text-[11px] text-slate-500">Structural Volumetric Modality</span>
              </div>
            </div>
            {getStatusBadge(mri?.status)}
          </div>

          <div className="space-y-2 text-xs pt-1 border-t border-slate-100">
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Expected Cohort Scans:</span>
              <span className="font-bold text-slate-800">{mri?.expected ?? 300} Scans</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Verified Files in Local Mount:</span>
              <span className="font-semibold text-slate-800">{mri?.verified_files ?? 0}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Storage Availability:</span>
              <span className="font-medium text-amber-700">{mri?.storage_status ?? 'Missing from Local Workspace'}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Preprocessing Status:</span>
              <span className="font-medium text-slate-700">{mri?.processing_status ?? 'Not Verified'}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            Requires 3D C-order float32 array `(128,128,128,1)` or reviewed NIfTI with brain mask.
          </p>
        </div>

        {/* 18F-AV45 Amyloid PET Card */}
        <div className="rounded-xl border border-[#DFE9F5] p-5 bg-gradient-to-b from-purple-50/20 to-white space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center text-[#8B5CF6]">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#142B4E]">18F-AV45 Amyloid PET</h4>
                <span className="text-[11px] text-slate-500">Radiotracer Molecular Modality</span>
              </div>
            </div>
            {getStatusBadge(pet?.status)}
          </div>

          <div className="space-y-2 text-xs pt-1 border-t border-slate-100">
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Expected Cohort Scans:</span>
              <span className="font-bold text-slate-800">{pet?.expected ?? 300} Scans</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Verified Files in Local Mount:</span>
              <span className="font-semibold text-slate-800">{pet?.verified_files ?? 0}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Storage Availability:</span>
              <span className="font-medium text-amber-700">{pet?.storage_status ?? 'Missing from Local Workspace'}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Processing Status:</span>
              <span className="font-medium text-slate-700">{pet?.processing_status ?? 'Not Verified'}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            Static 50–70 min post-injection window. SUVR normalized against cerebellar gray matter reference.
          </p>
        </div>

        {/* Clinical Metadata Card */}
        <div className="rounded-xl border border-[#DFE9F5] p-5 bg-gradient-to-b from-emerald-50/20 to-white space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#142B4E]">Clinical Metadata</h4>
                <span className="text-[11px] text-slate-500">Psychometric & Demographic Data</span>
              </div>
            </div>
            {getStatusBadge(clin?.status)}
          </div>

          <div className="space-y-2 text-xs pt-1 border-t border-slate-100">
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Expected Cohort Profiles:</span>
              <span className="font-bold text-slate-800">{clin?.expected ?? 300} Profiles</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Actual PostgreSQL Records:</span>
              <span className="font-semibold text-slate-800">{clin?.database_records ?? 0}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">Storage Backend:</span>
              <span className="font-medium text-slate-800">{clin?.storage_status ?? 'PostgreSQL 16'}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Feature Schema:</span>
              <span className="font-medium text-emerald-700">{clin?.processing_status ?? 'Active Schema'}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            Strict 7-feature inventory. Unavailable values require explicit nulls; encoded with missingness flags.
          </p>
        </div>
      </div>

      {/* Caution Reminder */}
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
        <span>
          <strong className="text-slate-800">Verification Boundary:</strong> File availability is verified directly against storage directories.
          Database subject presence does not imply scan file presence.
        </span>
      </div>
    </div>
  );
}
