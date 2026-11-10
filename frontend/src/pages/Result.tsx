import {useState, useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';
import {AlertCircle, ArrowLeft, RotateCcw} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import ResultHeader from '../components/results/ResultHeader';
import PrimaryResultCard from '../components/results/PrimaryResultCard';
import ProbabilityDistributionCard from '../components/results/ProbabilityDistributionCard';
import MultimodalImagingSection from '../components/results/MultimodalImagingSection';
import GradCamSection from '../components/results/GradCamSection';
import ClinicalShapleySection from '../components/results/ClinicalShapleySection';
import ClinicalProfileCard from '../components/results/ClinicalProfileCard';
import AuditInfoSection from '../components/results/AuditInfoSection';
import ResultBottomActions from '../components/results/ResultBottomActions';
import ResultSkeleton from '../components/results/ResultSkeleton';
import {
  fetchPrediction,
  fetchArtifacts,
  fetchArtifactBlobUrl,
  downloadPredictionReport,
} from '../services/api';
import type {Job} from '../types';

export default function Result() {
  const {id} = useParams<{id: string}>();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Authenticated Artifact Blob URLs
  const [gradcamArtifactUrl, setGradcamArtifactUrl] = useState<string | null>(null);
  const [mriEaiArtifactUrl, setMriEaiArtifactUrl] = useState<string | null>(null);
  const [petEaiArtifactUrl, setPetEaiArtifactUrl] = useState<string | null>(null);
  const [shapleyArtifactUrl, setShapleyArtifactUrl] = useState<string | null>(null);
  const [qcArtifactUrl, setQcArtifactUrl] = useState<string | null>(null);

  const loadPredictionData = async (jobId: string) => {
    setLoading(true);
    setError(null);

    try {
      // 1. Fetch prediction record
      const jobData = await fetchPrediction(jobId);
      setJob(jobData);

      // 2. Fetch artifact file manifest
      const artifactFiles = await fetchArtifacts(jobId);
      const fileNames = new Set(artifactFiles.map((f) => f.name));

      // 3. Load authenticated blob URLs for available visual artifacts
      if (fileNames.has('MRI_PET_GRADCAM.png')) {
        const url = await fetchArtifactBlobUrl(jobId, 'MRI_PET_GRADCAM.png');
        setGradcamArtifactUrl(url);
      }
      if (fileNames.has('MRI_EAI.png')) {
        const url = await fetchArtifactBlobUrl(jobId, 'MRI_EAI.png');
        setMriEaiArtifactUrl(url);
        if (!fileNames.has('MRI_PET_GRADCAM.png')) {
          setGradcamArtifactUrl(url);
        }
      }
      if (fileNames.has('PET_EAI.png')) {
        const url = await fetchArtifactBlobUrl(jobId, 'PET_EAI.png');
        setPetEaiArtifactUrl(url);
      }
      if (fileNames.has('CLINICAL_SHAPLEY.png')) {
        const url = await fetchArtifactBlobUrl(jobId, 'CLINICAL_SHAPLEY.png');
        setShapleyArtifactUrl(url);
      } else if (fileNames.has('CLINICAL_EAI.png')) {
        const url = await fetchArtifactBlobUrl(jobId, 'CLINICAL_EAI.png');
        setShapleyArtifactUrl(url);
      }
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

        {/* Error / Not Found State */}
        {!loading && (error || !job || !job.result) && (
          <div className="p-8 sm:p-12 bg-white rounded-2xl border border-[#DFE9F5] shadow-xs text-center space-y-4 max-w-xl mx-auto my-12">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
              <AlertCircle size={28} />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-extrabold text-[#0B2B55]">
                Prediction Unavailable
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                {error || 'The requested analysis record could not be loaded or its temporary retention period has expired.'}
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
        {!loading && job && job.result && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* 1. Header with Breadcrumb & Quick Actions */}
            <ResultHeader
              job={job}
              onPrint={handlePrint}
              onDownloadReport={handleDownloadReport}
            />

            {/* 2. Hero Two-Column: Primary Result Card & Probability Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <PrimaryResultCard
                result={job.result}
                createdTimestamp={job.created}
              />
              <ProbabilityDistributionCard
                probabilities={job.result.probabilities}
                predictedClass={job.result.predicted_class}
              />
            </div>

            {/* 3. Multimodal Imaging Analysis Section */}
            <MultimodalImagingSection
              result={job.result}
              jobId={job.id}
              qcArtifactUrl={qcArtifactUrl}
            />

            {/* 4. Explainable AI: 3D Grad-CAM Brain Activation Analysis */}
            <GradCamSection
              jobId={job.id}
              explanations={job.result.explanations}
              predictedClass={job.result.predicted_class}
              gradcamArtifactUrl={gradcamArtifactUrl}
              mriEaiArtifactUrl={mriEaiArtifactUrl}
              petEaiArtifactUrl={petEaiArtifactUrl}
            />

            {/* 5. SHAP: Clinical Feature Contribution */}
            <ClinicalShapleySection
              clinicalShapley={job.result.explanations?.clinical}
              shapleyArtifactUrl={shapleyArtifactUrl}
              predictedClass={job.result.predicted_class}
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

