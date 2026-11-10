import {CheckCircle2, Loader2} from 'lucide-react';

interface UploadStatusProps {
  progress: number;
  fileName?: string;
}

export default function UploadStatus({progress, fileName}: UploadStatusProps) {
  const isComplete = progress >= 100;

  return (
    <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs space-y-2">
      <div className="flex items-center justify-between text-[#142B4E] font-semibold">
        <div className="flex items-center gap-2 truncate">
          {isComplete ? (
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
          ) : (
            <Loader2 size={15} className="animate-spin text-[#078BFF] shrink-0" />
          )}
          <span className="truncate">{fileName || 'Uploading imaging data...'}</span>
        </div>
        <span className="font-mono text-[11px] text-[#078BFF] font-bold">{progress}%</span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-blue-100 overflow-hidden">
        <div
          className="h-full bg-[#078BFF] transition-all duration-300 rounded-full"
          style={{width: `${progress}%`}}
        />
      </div>
    </div>
  );
}

