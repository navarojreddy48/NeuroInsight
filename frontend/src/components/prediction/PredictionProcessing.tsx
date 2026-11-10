import {useState, useEffect} from 'react';
import {Loader2, Cpu} from 'lucide-react';

interface PredictionProcessingProps {
  jobId: string;
  stage?: string;
  uploadProgress?: number | null;
}

export default function PredictionProcessing({
  jobId,
  stage = 'Initiating multimodal inference...',
  uploadProgress,
}: PredictionProcessingProps) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-8 sm:p-12 rounded-2xl bg-white border border-[#DFE9F5] shadow-lg text-center space-y-6 max-w-xl mx-auto animate-in fade-in duration-200">
      {/* Animated Brain Visual */}
      <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
        {/* Pulsing glow background */}
        <div className="absolute inset-0 bg-[#078BFF]/20 rounded-full animate-ping pointer-events-none" />
        <div className="relative z-10 w-20 h-20 rounded-2xl bg-[#06152F] border-2 border-[#08D9F2] shadow-xl shadow-[#08D9F2]/30 flex items-center justify-center text-[#08D9F2]">
          <Cpu size={36} className="animate-pulse" />
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xl font-extrabold text-[#142B4E]">
          Analyzing Brain Imaging
        </h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          NeuroInsight is processing the submitted multimodal research data.
        </p>
      </div>

      {/* Progress / Status Indicators */}
      <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3">
        {uploadProgress !== null && uploadProgress !== undefined && uploadProgress < 100 ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#142B4E]">
              <span>Uploading Scans</span>
              <span className="font-mono">{uploadProgress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-[#078BFF] transition-all duration-300 rounded-full"
                style={{width: `${uploadProgress}%`}}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2.5 text-xs text-[#078BFF] font-semibold">
            <Loader2 size={16} className="animate-spin text-[#078BFF]" />
            <span className="truncate max-w-xs">{stage}</span>
          </div>
        )}

        <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>Job ID: <span className="font-mono text-slate-600 font-bold">{jobId.slice(0, 12)}...</span></span>
          <span>Elapsed: <span className="font-mono text-slate-600 font-bold">{elapsed}s</span></span>
        </div>
      </div>
    </div>
  );
}

