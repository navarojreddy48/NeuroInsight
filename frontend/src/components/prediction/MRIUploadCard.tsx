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
      name.endsWith('.zip');

    if (!isValid) {
      setFormatError('Use a NIfTI file (.nii or .nii.gz), or one DICOM series in a ZIP file.');
      return;
    }

    if (selectedFile.size > 70 * 1024 * 1024) {
      setFormatError('This file is over the 70 MB limit.');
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
    e.target.value = ''; // so the same file can be chosen again
  };

  return (
    <div className="flex flex-col min-w-0">
      <input
        ref={inputRef}
        type="file"
        accept=".nii,.gz,.zip"
        onChange={handleChange}
        className="hidden"
        aria-label="Upload MRI Scan"
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-2.5 flex-1 min-h-48 select-none ${
          isDragging
            ? 'border-accent bg-white/45'
            : file
            ? 'border-aqua-fill bg-white/45'
            : 'border-aqua-fill/60 bg-white/45 hover:border-accent hover:bg-white/45'
        }`}
      >
        {/* MRI Scanner Circular Icon */}
        <div className="w-12 h-12 shrink-0 rounded-full bg-white/45 border border-line flex items-center justify-center text-accent">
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
          <h4 className="text-sm font-semibold text-ink">Upload MRI (T1) Scan</h4>
          <p className="text-[0.8125rem] text-ink-3 mt-0.5">
            {file ? (
              <span className="text-accent font-semibold flex items-center justify-center gap-1">
                <CheckCircle2 size={13} className="text-cn shrink-0" /> <span className="min-w-0 break-all">{file.name}</span>
              </span>
            ) : (
              'Drag & drop or click to browse'
            )}
          </p>
        </div>

        <div className="text-[0.8125rem] text-ink-3 font-medium">
          NIfTI (.nii, .nii.gz) or a ZIP of one DICOM series
        </div>
      </div>

      {(formatError || error) && (
        <div className="mt-2 p-2 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-[0.8125rem] flex items-center gap-1.5">
          <AlertCircle size={14} className="shrink-0" />
          <span>{formatError || error}</span>
        </div>
      )}
    </div>
  );
}
