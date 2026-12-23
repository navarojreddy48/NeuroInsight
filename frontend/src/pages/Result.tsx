import {useState, useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';
import {AlertCircle, ArrowLeft, RotateCcw} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import ResultHeader from '../components/results/ResultHeader';
import PrimaryResultCard from '../components/results/PrimaryResultCard';
import RegionalModelsCard from '../components/results/RegionalModelsCard';
import RegionalExplanationCard from '../components/results/RegionalExplanationCard';
import HybridGradCam from '../components/results/HybridGradCam';
import ProbabilityDistributionCard from '../components/results/ProbabilityDistributionCard';
import MultimodalImagingSection from '../components/results/MultimodalImagingSection';
import ClinicalProfileCard from '../components/results/ClinicalProfileCard';
import AuditInfoSection from '../components/results/AuditInfoSection';
import ResultBottomActions from '../components/results/ResultBottomActions';
import ResultSkeleton from '../components/results/ResultSkeleton';
import PredictionProcessing from '../components/prediction/PredictionProcessing';
import {stageIndex} from '../data/analysisStages';
import {
  fetchPrediction,
  fetchJobStatus,
  fetchArtifacts,
  fetchArtifactBlobUrl,
  downloadPredictionReport,
} from '../services/api';
import {isCurrent} from '../data/modelName';
import type {Job} from '../types';

const isActive = (job: Job | null) => job?.status === 'queued' || job?.status === 'running';

export default function Result() {
  const {id} = useParams<{id: string}>();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [connectionLost, setConnectionLost] = useState(false);

  // Authenticated Artifact Blob URLs
  const [qcArtifactUrl, setQcArtifactUrl] = useState<string | null>(null);

  const loadPredictionData = async (jobId: string) => {
    setLoading(true);
    setError(null);

    try {
      // 1. Fetch prediction record
      const jobData = await fetchPrediction(jobId);
      setJob(jobData);
      if (jobData.status !== 'completed') return;   // still running, or it stopped: there are no files to load

      // 2. Fetch artifact file manifest
      const artifactFiles = await fetchArtifacts(jobId);
      const fileNames = new Set(artifactFiles.map((f) => f.name));

      // 3. Load authenticated blob URLs for available visual artifacts
      if (fileNames.has('registration_QC.png')) {
        const url = await fetchArtifactBlobUrl(jobId, 'registration_QC.png');
        setQcArtifactUrl(url);
      } else if (fileNames.has('PREPARATION_QC.png')) {
        const url = await fetchArtifactBlobUrl(jobId, 'PREPARATION_QC.png');
        setQcArtifactUrl(url);
      }

    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to retrieve prediction results';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadPredictionData(id);
    } else {
      setError('No prediction ID was provided in the route.');
      setLoading(false);
    }
  }, [id]);

  // Follow an analysis that is still running, then load its result.
  const active = isActive(job);
  useEffect(() => {
    if (!id || !active) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const check = async () => {
      try {
        const status = await fetchJobStatus(id);
        if (stopped) return;
        setConnectionLost(false);
        if (status.status === 'completed') return void loadPredictionData(id);
        setJob(status);
        if (!isActive(status)) return;
      } catch {
        if (stopped) return;
        setConnectionLost(true);
      }
      timer = setTimeout(check, 2000);
    };
    timer = setTimeout(check, 2000);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [id, active]);

  // A failed analysis whose stage is known gets the timeline, marked where it stopped.
  const stoppedAtStage = !error && job?.status === 'failed' && !job.result && stageIndex(job.stage) > 0;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadReport = async () => {
    if (!id || !job) return;
    try {
      await downloadPredictionReport(id, job.case_id);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error downloading report';
      alert(msg);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Loading State Skeleton */}
        {loading && <ResultSkeleton />}

        {/* Still running: show its stages instead of a missing result */}
        {!loading && !error && job && active && (
          <PredictionProcessing jobId={job.id} stage={job.stage} startedAt={job.created} connectionLost={connectionLost} />
        )}

        {!loading && job && stoppedAtStage && (
          <div className="space-y-5">
            <PredictionProcessing
              jobId={job.id}
              stage={job.stage}
              startedAt={job.created}
              failure={{reason: job.error || 'The analysis stopped unexpectedly. Nothing was predicted.', endedAt: job.updated}}
            />
            <div className="flex flex-wrap gap-3">
              <Link to="/predict" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0069C9] hover:bg-[#0058a8] text-white text-xs font-bold">
                <RotateCcw size={14} /> Start a new analysis
              </Link>
              <Link to="/history" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700">
                <ArrowLeft size={14} /> Analysis History
              </Link>
            </div>
          </div>
        )}

        {/* Error / Not Found State */}
        {!loading && !(active && !error) && !stoppedAtStage && (error || !job || !job.result) && (
          <div className="p-8 sm:p-12 bg-white rounded-2xl border border-[#DFE9F5] shadow-xs text-center space-y-4 max-w-xl mx-auto my-12">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
              <AlertCircle size={28} />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-extrabold text-[#0B2B55]">
                {job?.status === 'failed' || job?.status === 'interrupted' ? 'Analysis did not finish' : 'Prediction Unavailable'}
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                {error || job?.error || 'The requested analysis record could not be loaded or its temporary retention period has expired.'}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 shadow-2xs transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Return to Dashboard</span>
              </Link>

              {id && (
                <button
                  type="button"
                  onClick={() => loadPredictionData(id)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#078BFF] hover:bg-[#0672d4] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} />
                  <span>Retry</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Successful Prediction Result Display */}
        {!loading && !active && job && job.result && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* 1. Header with Breadcrumb & Quick Actions */}
            <ResultHeader
              job={job}
              onPrint={handlePrint}
              onDownloadReport={handleDownloadReport}
            />

            {!isCurrent(job.result) && (
              <p role="note" className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
                <strong>This result came from a previous version of NeuroInsight.</strong> Run the analysis again to get a result from the current models.
              </p>
            )}

            {/* 2. Hero Two-Column: Primary Result Card & Probability Distribution */}
            <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6 items-stretch">
              <PrimaryResultCard
                result={job.result}
                createdTimestamp={job.created}
              />
              <ProbabilityDistributionCard
                probabilities={job.result.probabilities}
                predictedClass={job.result.predicted_class}
              />
            </div>

            <p className="text-xs text-slate-500 leading-relaxed px-1">
              These probabilities describe this assessment only. They are not the model’s overall accuracy, and they support, not replace, a clinical assessment.
            </p>

            <RegionalModelsCard result={job.result} />

            <RegionalExplanationCard result={job.result} jobId={job.id} />

            <HybridGradCam result={job.result} jobId={job.id} />

            {/* 3. Multimodal Imaging Analysis Section */}
            <MultimodalImagingSection
              result={job.result}
              jobId={job.id}
              qcArtifactUrl={qcArtifactUrl}
            />

            {/* 6. Clinical Assessment Profile Summary */}
            <ClinicalProfileCard
              result={job.result}
            />

            {/* 7. Collapsible Model Execution & Audit Information */}
            <AuditInfoSection
              result={job.result}
              analysisId={job.id}
              createdTimestamp={job.created}
            />

            {/* 8. Bottom Action Section */}
            <ResultBottomActions
              onPrint={handlePrint}
              onDownloadReport={handleDownloadReport}
            />
          </div>
        )}

      </div>
    </AppLayout>
  );
}

