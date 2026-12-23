import {CheckCircle2, Loader2} from 'lucide-react';

interface UploadStatusProps {
  progress: number;
  fileName?: string;
}

export default function UploadStatus({progress, fileName}: UploadStatusProps) {
  const isComplete = progress >= 100;

  return (
    <div className="p-3.5 rounded-2xl bg-accent/8 border border-accent/25 text-[0.8125rem] space-y-2">
      <div className="flex items-center justify-between text-ink font-semibold">
        <div className="flex items-center gap-2 truncate">
          {isComplete ? (
            <CheckCircle2 size={15} className="text-cn shrink-0" />
          ) : (
            <Loader2 size={15} className="animate-spin text-accent shrink-0" />
          )}
          <span className="truncate">{fileName || 'Uploading imaging data...'}</span>
        </div>
        <span className="font-mono text-[0.8125rem] text-accent font-semibold">{progress}%</span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-accent/8 overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-300 rounded-full"
          style={{width: `${progress}%`}}
        />
      </div>
    </div>
  );
}

