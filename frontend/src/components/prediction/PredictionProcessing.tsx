import {useEffect, useState} from 'react';
import {Check, Loader2, WifiOff, X} from 'lucide-react';
import {ANALYSIS_STAGES, stageIndex} from '../../data/analysisStages';

interface PredictionProcessingProps {
  jobId?: string;
  stage?: string;
  uploadProgress?: number | null;
  connectionLost?: boolean;
  startedAt?: number;   // seconds since 1970, when following an analysis that was started earlier
  failure?: {reason: string; endedAt: number};   // the analysis stopped at `stage`
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function PredictionProcessing({jobId, stage, uploadProgress, connectionLost = false, startedAt, failure}: PredictionProcessingProps) {
  const [openedAt] = useState(() => Date.now()/1000);
  const sinceStart = () => Math.max(0, Math.round((failure?.endedAt ?? Date.now()/1000)-(startedAt ?? openedAt)));
  const [elapsed, setElapsed] = useState(sinceStart);
  // The furthest stage seen. Quick steps can start and end between two checks, so anything before it is finished.
  const [reached, setReached] = useState(0);

  const endedAt = failure?.endedAt;
  useEffect(() => {
    setElapsed(sinceStart());
    if (endedAt) return;
    const timer = setInterval(() => setElapsed(sinceStart()), 1000);
    return () => clearInterval(timer);
  }, [startedAt, endedAt]);

  const reported = jobId ? stageIndex(stage) : 0;
  useEffect(() => {
    if (reported > 0) setReached((r) => Math.max(r, reported));
  }, [reported]);

  const position = Math.max(reached, reported, 0);
  const queued = Boolean(jobId) && position === 0;   // uploaded, but the service has not started yet
  const done = queued ? 1 : position;
  const current = queued ? -1 : position;
  const total = ANALYSIS_STAGES.length;
  const uploading = !jobId && typeof uploadProgress === 'number' && uploadProgress < 100;

  // One list, two layouts: left to right when the card is wide enough for nine columns, top to bottom otherwise.
  return (
    <section aria-labelledby="analysis-progress" className="glass p-6 sm:p-8 max-w-2xl lg:max-w-none mx-auto space-y-6 text-ink @container">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="analysis-progress" className="text-xl font-semibold">{failure ? 'Analysis did not finish' : 'Analysis in progress'}</h3>
            <p role="status" className="text-sm text-ink-2 mt-1">
              {queued ? 'Uploaded. Waiting to start.' : `${failure ? 'Stopped at stage' : 'Stage'} ${current + 1} of ${total}: ${ANALYSIS_STAGES[current].label}`}
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[0.8125rem] text-ink-3">{failure ? 'Ran for' : 'Elapsed'}</div>
            <div className="font-mono font-semibold tabular-nums">{clock(elapsed)}</div>
          </div>
        </div>

        <div aria-hidden="true" className="flex gap-1 @min-[52rem]:hidden">
          {ANALYSIS_STAGES.map((s, i) => (
            <span key={s.key} className={`h-1.5 flex-1 rounded-full ${i < done ? 'bg-cn' : i === current ? (failure ? 'bg-rose-500' : 'bg-accent animate-pulse') : 'bg-ink/10'}`} />
          ))}
        </div>

        {connectionLost && (
          <p role="alert" className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-950">
            <WifiOff size={16} className="shrink-0 mt-0.5" /> Connection lost. Trying again; your analysis is still running.
          </p>
        )}
      </div>

      <ol aria-label="Analysis stages" className="@min-[52rem]:grid @min-[52rem]:grid-cols-9 @min-[52rem]:pt-2">
        {ANALYSIS_STAGES.map((s, i) => {
          const state = i < done ? 'Completed' : i === current ? (failure ? 'Stopped' : 'In progress') : failure ? 'Not run' : 'Waiting';
          return (
            <li key={s.key} aria-current={i === current ? 'step' : undefined} className="relative flex gap-4 pb-4 last:pb-0 @min-[52rem]:flex-col @min-[52rem]:items-center @min-[52rem]:gap-3 @min-[52rem]:pb-0 @min-[52rem]:px-1.5 @min-[52rem]:text-center">
              {i < total - 1 && <span aria-hidden="true" className={`absolute left-[13px] top-7 bottom-0 w-0.5 @min-[52rem]:left-1/2 @min-[52rem]:top-[17px] @min-[52rem]:bottom-auto @min-[52rem]:w-full @min-[52rem]:h-0.5 ${i < done ? 'bg-cn/25' : 'bg-ink/10'}`} />}
              <span
                aria-hidden="true"
                className={`relative w-7 h-7 @min-[52rem]:w-9 @min-[52rem]:h-9 shrink-0 rounded-full flex items-center justify-center text-[0.8125rem] font-semibold ${
                  state === 'Completed' ? 'bg-cn text-white' : state === 'In progress' ? 'bg-accent text-white ring-4 ring-accent/20' : state === 'Stopped' ? 'bg-rose-600 text-white ring-4 ring-rose-500/20' : 'bg-white text-ink-3 border border-line'
                }`}
              >
                {state === 'Completed' ? <Check size={15} strokeWidth={3} /> : state === 'In progress' ? <Loader2 size={15} className="animate-spin" /> : state === 'Stopped' ? <X size={15} strokeWidth={3} /> : i + 1}
              </span>
              <div className="flex-1 min-w-0 pt-1 @min-[52rem]:pt-0 @min-[52rem]:w-full">
                <div className="flex items-center justify-between gap-3 @min-[52rem]:flex-col @min-[52rem]:justify-start @min-[52rem]:gap-1">
                  <span className={`text-sm @min-[52rem]:text-[13px] @min-[52rem]:leading-tight @min-[52rem]:min-h-8 @min-[52rem]:flex @min-[52rem]:items-start ${i > current && i >= done ? 'text-ink-3' : 'font-semibold'}`}>{s.label}</span>
                  <span className={`text-[0.8125rem] font-semibold whitespace-nowrap ${state === 'Completed' ? 'text-cn' : state === 'In progress' ? 'text-accent' : state === 'Stopped' ? 'text-rose-700' : 'text-ink-3'}`}>
                    {state}{i === 0 && uploading ? ` ${uploadProgress}%` : ''}
                  </span>
                </div>
                {i === current && !failure && <p className="text-[0.8125rem] text-ink-2 mt-1 leading-relaxed @min-[52rem]:hidden">{s.detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      {failure && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950 leading-relaxed">{failure.reason}</p>}

      {current >= 0 && !failure && (
        <p className="hidden @min-[52rem]:flex items-center gap-2.5 rounded-xl bg-white/45 border border-line px-4 py-3 text-sm">
          <strong>{ANALYSIS_STAGES[current].label}</strong>
          <span className="text-ink-2">{ANALYSIS_STAGES[current].detail}</span>
        </p>
      )}

      <p className="pt-4 border-t border-line text-[0.8125rem] text-ink-2 leading-relaxed">
        {failure
          ? 'The uploaded scans were deleted. To try again, start a new analysis and upload them again.'
          : jobId
          ? 'This takes several minutes, longer if the computer is busy. Brain segmentation is usually the longest stage. You can leave this page and find the analysis in Analysis History.'
          : 'Keep this page open until the upload finishes. The analysis then takes several minutes.'}
      </p>
    </section>
  );
}
