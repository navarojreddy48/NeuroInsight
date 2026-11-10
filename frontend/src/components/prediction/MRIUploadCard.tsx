import {useState, useRef, type DragEvent, type ChangeEvent} from 'react';
import {CheckCircle2, AlertCircle} from 'lucide-react';

interface MRIUploadCardProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
  error?: string | null;
}

export default function MRIUploadCard({file, onFileSelect, error}: MRIUploadCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [formatError, setFormatError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateAndSetFile = (selectedFile: File) => {
    setFormatError(null);
    const name = selectedFile.name.toLowerCase();
    const isValid =
      name.endsWith('.nii') ||
      name.endsWith('.nii.gz') ||
      name.endsWith('.zip') ||
      name.endsWith('.npy') ||
      name.endsWith('.jpg') ||
      name.endsWith('.jpeg') ||
      name.endsWith('.png');

    if (!isValid) {
      setFormatError('Supported formats: NIfTI (.nii, .nii.gz), DICOM (.zip), JPG, PNG.');
      return;
    }

    if (selectedFile.size > 70 * 1024 * 1024) {
      setFormatError('File exceeds 70MB maximum limit.');
      return;
    }

    onFileSelect(selectedFile);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex-1">
      <input
        ref={inputRef}
        type="file"
        accept=".nii,.nii.gz,.zip,.npy,.jpg,.jpeg,.png"
        onChange={handleChange}
        className="hidden"
        aria-label="Upload MRI Scan"
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-2.5 h-48 select-none ${
          isDragging
            ? 'border-[#078BFF] bg-[#E2EEFE]'
            : file
            ? 'border-[#08D9F2] bg-[#F0F7FF]'
            : 'border-[#08D9F2]/60 bg-[#F0F7FF] hover:border-[#078BFF] hover:bg-[#E8F2FF]'
        }`}
      >
        {/* MRI Scanner Circular Icon */}
        <div className="w-12 h-12 rounded-full bg-[#E2EEFE] border border-[#BFDBFE] flex items-center justify-center text-[#078BFF] shadow-xs">
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2" />
            <path d="M12 19v2" />
            <path d="M3 12h2" />
            <path d="M19 12h2" />
          </svg>
        </div>

        <div>
          <h4 className="text-sm font-extrabold text-[#0B2B55]">Upload MRI (T1) Scan</h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {file ? (
              <span className="text-[#078BFF] font-semibold flex items-center justify-center gap-1">
                <CheckCircle2 size={13} className="text-emerald-500" /> {file.name}
              </span>
            ) : (
              'Drag & drop or click to browse'
            )}
          </p>
        </div>

        <div className="text-[10px] text-slate-400 font-medium">
          Supported: NIfTI (.nii, .nii.gz), DICOM, JPG, PNG
        </div>
      </div>

      {(formatError || error) && (
        <div className="mt-2 p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-1.5">
          <AlertCircle size={14} className="shrink-0" />
          <span>{formatError || error}</span>
        </div>
      )}
    </div>
  );
}
