import {useState, useEffect, useRef} from 'react';
import {useNavigate} from 'react-router-dom';
import {CloudUpload} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import PredictionHeader from '../components/prediction/PredictionHeader';
import WorkflowStepper from '../components/prediction/WorkflowStepper';
import MRIUploadCard from '../components/prediction/MRIUploadCard';
import PETUploadCard from '../components/prediction/PETUploadCard';
import MedicalImagePreview from '../components/prediction/MedicalImagePreview';
import ClinicalInformationForm, {type ClinicalFormValues} from '../components/prediction/ClinicalInformationForm';
import PredictionActionPanel from '../components/prediction/PredictionActionPanel';
import PredictionProcessing from '../components/prediction/PredictionProcessing';
import {fetchHealth, uploadPrediction, fetchJobStatus} from '../services/api';
import type {Job, ServiceHealth} from '../types';

export default function Predict() {
  const navigate = useNavigate();

  // Engine Status
  const [engineReady, setEngineReady] = useState(false);
  const [engineChecking, setEngineChecking] = useState(true);
  const [healthData, setHealthData] = useState<ServiceHealth | null>(null);

  // Files
  const [mriFile, setMriFile] = useState<File | null>(null);
  const [petFile, setPetFile] = useState<File | null>(null);

  // Clinical Form Values - initially cleared
  const [clinicalValues, setClinicalValues] = useState<ClinicalFormValues>({
    caseId: '',
    age: '',
    sex: '',
    mmse: '',
    adasCog: '',
    cdr: '',
    apoe4: '',
  });

  // Submission / Execution State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [jobStage, setJobStage] = useState('Initiating multimodal inference...');
  const [error, setError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const idempotencyKey = useRef<string>(crypto.randomUUID().replace(/-/g, ''));

  // Check health on mount
  useEffect(() => {
    let mounted = true;
    fetchHealth().then((res) => {
      if (mounted) {
        setEngineReady(res.connected);
        setHealthData(res.health || null);
        setEngineChecking(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleClinicalChange = (field: keyof ClinicalFormValues, value: any) => {
    setClinicalValues((prev) => ({...prev, [field]: value}));
    setError(null);
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const copy = {...prev};
        delete copy[field];
        return copy;
      });
    }
  };

  const clearAll = () => {
    setMriFile(null);
    setPetFile(null);
    setClinicalValues({
      caseId: '',
      age: '',
      sex: '',
      mmse: '',
      adasCog: '',
      cdr: '',
      apoe4: '',
    });
    setError(null);
    setFormErrors({});
    setIsSubmitting(false);
    setActiveJob(null);
    setUploadProgress(null);
  };

  // Determine current workflow step
  const hasImages = Boolean(mriFile && petFile);
  const hasClinical = Boolean(
    clinicalValues.age !== '' ||
    clinicalValues.sex !== '' ||
    clinicalValues.mmse !== '' ||
    clinicalValues.adasCog !== '' ||
    clinicalValues.cdr !== '' ||
    clinicalValues.apoe4 !== ''
  );
  let currentStep = 1;
  if (activeJob) {
    currentStep = 3;
  } else if (hasImages && hasClinical) {
    currentStep = 3;
  } else if (hasImages) {
    currentStep = 2;
  }

  const validateInputs = (): boolean => {
    const errs: Record<string, string> = {};

    const trimmedCaseId = clinicalValues.caseId.trim();
    if (trimmedCaseId && !/^[A-Za-z0-9_-]{3,40}$/.test(trimmedCaseId)) {
      errs.caseId = 'Subject / Case ID must be 3-40 characters (letters, numbers, hyphens, underscores).';
    }

    if (!mriFile || !petFile) {
      setError('Add the required paired volumes (T1 MRI and 18F-AV45 PET scans are required).');
      return false;
    }

    if (clinicalValues.age !== '') {
      const ageNum = Number(clinicalValues.age);
      if (isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
        errs.age = 'Age must be between 18 and 120 years.';
      }
    }

    if (clinicalValues.mmse !== '') {
      const mmseNum = Number(clinicalValues.mmse);
      if (isNaN(mmseNum) || mmseNum < 0 || mmseNum > 30) {
        errs.mmse = 'MMSE score must be between 0 and 30.';
      }
    }

    if (clinicalValues.adasCog !== '') {
      const adasNum = Number(clinicalValues.adasCog);
      if (isNaN(adasNum) || adasNum < 0 || adasNum > 85) {
        errs.adasCog = 'ADAS-Cog score must be between 0 and 85.';
      }
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      setError('Please resolve the highlighted clinical validation errors.');
      return false;
    }

    return true;
  };

  const handleRunPrediction = async () => {
    setError(null);

    // 1. Verify inputs
    if (!validateInputs()) return;

    // 2. Verify engine ready
    if (!engineReady) {
      setError('Inference engine is offline. Ensure the local service daemon is running.');
      return;
    }

    setIsSubmitting(true);
    setUploadProgress(0);
    setJobStage('Staging and hashing multimodal volumes...');

    try {
      const clinicalPayload = {
        age: clinicalValues.age !== '' ? Number(clinicalValues.age) : null,
        sex: clinicalValues.sex !== '' ? Number(clinicalValues.sex) : null,
        mmse: clinicalValues.mmse !== '' ? Number(clinicalValues.mmse) : null,
        adas_cog13: clinicalValues.adasCog !== '' ? Number(clinicalValues.adasCog) : null,
        cdr_global: clinicalValues.cdr !== '' ? Number(clinicalValues.cdr) : null,
        apoe4: clinicalValues.apoe4 !== '' ? Number(clinicalValues.apoe4) : null,
      };

      const formData = new FormData();
      formData.append('mri', mriFile!);
      formData.append('pet', petFile!);
      formData.append('case_id', clinicalValues.caseId.trim() || 'CASE-001');
      formData.append('mode', 'raw');
      formData.append('clinical', JSON.stringify(clinicalPayload));
      formData.append('preparation', JSON.stringify({}));
      formData.append('acknowledged', 'true');
      formData.append('explain', healthData?.new_case_explanations ? 'true' : 'false');
      formData.append(
        'raw_metadata',
        JSON.stringify({
          tracer: 'AV45',
          nominal_fwhm_mm: 8,
          static_3d: true,
          paired_subject: true,
          attenuation_corrected: true,
          t1_weighted_mri: true,
        })
      );

      const job = await uploadPrediction(
        formData,
        idempotencyKey.current,
        (progress) => setUploadProgress(progress)
      );

      setActiveJob(job);
      setJobStage(job.stage || 'Executing multimodal late fusion inference...');

      const pollInterval = setInterval(async () => {
        try {
          const status = await fetchJobStatus(job.id);
          setActiveJob(status);
          if (status.stage) setJobStage(status.stage);

          if (status.status === 'completed') {
            clearInterval(pollInterval);
            setIsSubmitting(false);
            navigate(`/predictions/${job.id}`);
          } else if (status.status === 'failed' || status.status === 'interrupted') {
            clearInterval(pollInterval);
            setIsSubmitting(false);
            setError(status.error || 'Multimodal prediction failed during execution.');
          }
        } catch (pollErr: unknown) {
          clearInterval(pollInterval);
          setIsSubmitting(false);
          const msg = pollErr instanceof Error ? pollErr.message : 'Error polling status';
          setError(msg);
        }
      }, 1000);

    } catch (submitErr: unknown) {
      setIsSubmitting(false);
      setUploadProgress(null);
      const msg = submitErr instanceof Error ? submitErr.message : 'Submission failed';
      setError(msg);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        
        {/* 1. Page Header Banner */}
        <PredictionHeader
          engineReady={engineReady}
          engineChecking={engineChecking}
        />

        {/* 2. Four-Step Workflow Stepper */}
        <WorkflowStepper
          currentStep={currentStep}
          hasImages={hasImages}
          hasClinical={hasClinical}
        />

        {/* 3. Processing State Banner (shown while executing inference) */}
        {isSubmitting && activeJob && (
          <PredictionProcessing
            jobId={activeJob.id}
            stage={jobStage}
            uploadProgress={uploadProgress}
          />
        )}

        {/* 4. Two-Column Workspace (Upload Brain Images vs Clinical Information) */}
        {!isSubmitting && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            
            {/* LEFT COLUMN: Upload Brain Images & Preview */}
            <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-6">
              {/* Section Header */}
              <div className="flex items-center gap-2">
                <CloudUpload size={18} className="text-[#078BFF]" />
                <h3 className="text-base font-extrabold text-[#0B2B55]">
                  Upload Brain Images
                </h3>
              </div>

              {/* Upload MRI and PET Side-by-Side Dropzones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MRIUploadCard
                  file={mriFile}
                  onFileSelect={(f) => {
                    setMriFile(f);
                    setError(null);
                  }}
                />
                <PETUploadCard
                  file={petFile}
                  onFileSelect={(f) => {
                    setPetFile(f);
                    setError(null);
                  }}
                />
              </div>

              {/* Uploaded Images Preview Cards */}
              <MedicalImagePreview
                mriFile={mriFile}
                petFile={petFile}
                onRemoveMri={() => setMriFile(null)}
                onRemovePet={() => setPetFile(null)}
              />
            </div>

            {/* RIGHT COLUMN: Clinical Information (Optional) */}
            <div className="h-full">
              <ClinicalInformationForm
                values={clinicalValues}
                onChange={handleClinicalChange}
                errors={formErrors}
              />
            </div>

          </div>
        )}

        {/* 5. Centered Bottom Action Panel */}
        {!isSubmitting && (
          <PredictionActionPanel
            onRunPrediction={handleRunPrediction}
            onClearAll={clearAll}
            isEngineReady={engineReady}
            isSubmitting={isSubmitting}
            error={error}
          />
        )}

      </div>
    </AppLayout>
  );
}
