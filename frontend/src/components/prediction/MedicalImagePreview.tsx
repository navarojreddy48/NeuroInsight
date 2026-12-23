import {Trash2, Brain, Activity} from 'lucide-react';

interface MedicalImagePreviewProps {
  mriFile: File | null;
  petFile: File | null;
  onRemoveMri: () => void;
  onRemovePet: () => void;
}

const size = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

export default function MedicalImagePreview({mriFile, petFile, onRemoveMri, onRemovePet}: MedicalImagePreviewProps) {
  const rows = [
    {label: 'MRI (T1)', file: mriFile, remove: onRemoveMri, icon: Brain, name: 'MRI'},
    {label: 'PET (AV45)', file: petFile, remove: onRemovePet, icon: Activity, name: 'PET'},
  ];
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-extrabold text-[#0B2B55]">Selected files</h3>
      <ul className="space-y-2">
        {rows.map(({label, file, remove, icon: Icon, name}) => (
          <li key={name} className="flex items-center gap-3 rounded-xl border border-[#DFE9F5] bg-[#F8FAFC] px-4 py-3">
            <Icon size={18} className={file ? 'text-[#0874D1] shrink-0' : 'text-slate-400 shrink-0'} />
            <div className="min-w-0 flex-1 text-sm">
              <div className="font-bold text-[#142B4E]">{label}</div>
              <div className="text-xs text-slate-600 truncate" title={file?.name}>
                {file ? `${file.name}, ${size(file.size)}` : 'No file selected'}
              </div>
            </div>
            {file && (
              <button
                type="button"
                onClick={remove}
                aria-label={`Remove ${name} file`}
                className="p-2 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
              >
                <Trash2 size={16} />
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
