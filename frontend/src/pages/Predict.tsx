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
import type {Job} from '../types';

/** e.g. CASE-20261220-2314-7K2 */
function automaticCaseId(): string {
  const now = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  const tail = crypto.randomUUID().slice(0, 3).toUpperCase();
  return `CASE-${now.getFullYear()}${two(now.getMonth() + 1)}${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}-${tail}`;
}

const MAX_MISSED_CHECKS = 20;

export default function Predict() {
  const navigate = useNavigate();

  // Engine Status
  const [engineReady, setEngineReady] = useState(false);
  const [engineChecking, setEngineChecking] = useState(true);

  // Files
  const [mriFile, setMriFile] = useState<File | null>(null);
  const [petFile, setPetFile] = useState<File | null>(null);
  const [petResolution, setPetResolution] = useState<'' | '6' | '8'>('');

  // Clinical Form Values - initially cleared
  const [clinicalValues, setClinicalValues] = useState<ClinicalFormValues>({
    caseId: '',
    age: '',
    sex: '',
    mmse: '',
    adasCog: '',
    cdr: '',
    apoe4: '',
    education: '',
  });

  // Submission / Execution State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [jobStage, setJobStage] = useState('Starting');
  const [error, setError] = useState<string | null>(null);
  const [connectionLost, setConnectionLost] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const pollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (pollTimer.current) clearTimeout(pollTimer.current);
  }, []);

  // Check health on mount
  useEffect(() => {
    let mounted = true;
    fetchHealth().then((res) => {
      if (mounted) {
        setEngineReady(res.connected && res.health?.ready !== false && res.health?.raw_scan_preprocessing !== false);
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
    setPetResolution('');
    setClinicalValues({
      caseId: '',
      age: '',
      sex: '',
      mmse: '',
      adasCog: '',
      cdr: '',
      apoe4: '',
      education: '',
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

    if (!petResolution) errs.petResolution = 'Choose the PET image resolution.';
    if (clinicalValues.sex === '') errs.sex = 'Sex is required.';
    if (clinicalValues.cdr === '') errs.cdr = 'CDR is required.';
    if (clinicalValues.education !== '') {
      const years = Number(clinicalValues.education);
      if (isNaN(years) || years < 0 || years > 30) errs.education = 'Years of education must be between 0 and 30.';
    }

    if (clinicalValues.age === '') {
      errs.age = 'Age is required.';
    } else {
      const ageNum = Number(clinicalValues.age);
      if (isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
        errs.age = 'Age must be between 18 and 120 years.';
      }
    }

    if (clinicalValues.mmse === '') {
      errs.mmse = 'MMSE is required.';
    } else {
      const mmseNum = Number(clinicalValues.mmse);
      if (isNaN(mmseNum) || mmseNum < 0 || mmseNum > 30) {
        errs.mmse = 'MMSE score must be between 0 and 30.';
      }
    }

    if (clinicalValues.adasCog === '') {
      errs.adasCog = 'ADAS-Cog is required.';
    } else {
      const adasNum = Number(clinicalValues.adasCog);
      if (isNaN(adasNum) || adasNum < 0 || adasNum > 85) {
        errs.adasCog = 'ADAS-Cog score must be between 0 and 85.';
      }
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      setError('Please fix the highlighted fields.');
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
      setError('The analysis service is not running. Start it, then try again.');
      return;
    }

    setIsSubmitting(true);
    setUploadProgress(0);
    setActiveJob(null);
    setJobStage('Uploading your scans');

    try {
      const clinicalPayload = {
        age: clinicalValues.age !== '' ? Number(clinicalValues.age) : null,
        sex: clinicalValues.sex !== '' ? Number(clinicalValues.sex) : null,
        mmse: clinicalValues.mmse !== '' ? Number(clinicalValues.mmse) : null,
        adas_cog13: clinicalValues.adasCog !== '' ? Number(clinicalValues.adasCog) : null,
        cdr_global: clinicalValues.cdr !== '' ? Number(clinicalValues.cdr) : null,
        apoe4: clinicalValues.apoe4 !== '' ? Number(clinicalValues.apoe4) : null,
        education: clinicalValues.education !== '' ? Number(clinicalValues.education) : null,
      };

      const formData = new FormData();
      formData.append('mri', mriFile!);
      formData.append('pet', petFile!);
      formData.append('case_id', clinicalValues.caseId.trim() || automaticCaseId());
      formData.append('mode', 'raw');
      formData.append('clinical', JSON.stringify(clinicalPayload));
      formData.append('preparation', JSON.stringify({}));
      formData.append('acknowledged', 'true');
      formData.append('explain', 'false');
      formData.append(
        'raw_metadata',
        JSON.stringify({
          tracer: 'AV45',
          nominal_fwhm_mm: Number(petResolution),
          static_3d: true,
          paired_subject: true,
          attenuation_corrected: true,
          t1_weighted_mri: true,
        })
      );

      const job = await uploadPrediction(
        formData,
        crypto.randomUUID().replace(/-/g, ''), // a new key for every run, so a retry is a new analysis
        (progress) => setUploadProgress(progress)
      );

      setUploadProgress(null);
      setActiveJob(job);
      setJobStage(job.stage || 'Waiting to start');

      // Short connection drops are normal during a long analysis, so keep checking for a while.
      let missed = 0;
      const check = async () => {
        try {
          const status = await fetchJobStatus(job.id);
          missed = 0;
          setConnectionLost(false);
          setActiveJob(status);
          if (status.stage) setJobStage(status.stage);

          if (status.status === 'completed') {
            setIsSubmitting(false);
            navigate(`/predictions/${job.id}`);
            return;
          }
          if (status.status === 'failed' || status.status === 'interrupted') {
            setIsSubmitting(false);
            setActiveJob(null);
            setError(status.error || 'The analysis did not finish. Nothing was predicted.');
            return;
          }
        } catch {
          missed += 1;
          setConnectionLost(true);
          if (missed >= MAX_MISSED_CHECKS) {
            setIsSubmitting(false);
            setActiveJob(null);
            setError('The connection to the analysis service was lost. Your analysis may still be running. Look for it in Analysis History.');
            return;
          }
        }
        pollTimer.current = setTimeout(check, missed ? 3000 : 1000);
      };
      pollTimer.current = setTimeout(check, 1000);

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
        {isSubmitting && (
          <PredictionProcessing
            jobId={activeJob?.id}
            stage={jobStage}
            connectionLost={connectionLost}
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

              <div className="space-y-1">
                <label htmlFor="pet-resolution" className="text-xs font-bold text-[#142B4E]">
                  PET image resolution (required)
                </label>
                <select
                  id="pet-resolution"
                  value={petResolution}
                  aria-describedby="pet-resolution-help"
                  onChange={(e) => {
                    setPetResolution(e.target.value as '' | '6' | '8');
                    setError(null);
                    setFormErrors(({petResolution: _, ...rest}) => rest);
                  }}
                  className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-3 py-2 text-xs font-semibold text-[#142B4E] focus:outline-none focus:ring-2 focus:ring-[#078BFF]/40 focus:border-[#078BFF] cursor-pointer"
                >
                  <option value="">Select resolution</option>
                  <option value="6">6 mm</option>
                  <option value="8">8 mm</option>
                </select>
                <p id="pet-resolution-help" className="text-xs text-slate-600">
                  For ADNI processed PET: choose 6 mm if the image description says “Uniform 6mm Res”. Choose 8 mm if it says “Uniform Resolution” with no number.
                </p>
                {formErrors.petResolution && <div className="text-xs text-rose-600 font-semibold">{formErrors.petResolution}</div>}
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
