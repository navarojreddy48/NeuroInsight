// The stages of one analysis, in the order the analysis service runs them. `match` recognises the text the
// service reports when it starts a step (backend jobs.py, raw_pipeline.py, explain.py); a test checks they stay in step.
export interface AnalysisStage {key: string; label: string; detail: string; match: RegExp | null}

export const ANALYSIS_STAGES: AnalysisStage[] = [
  {key: 'upload', label: 'Upload', detail: 'Sending the MRI, PET and clinical data', match: null},
  {key: 'check', label: 'Scan checks', detail: 'Opening both scans and checking their format and geometry', match: /loading raw|checking nifti|validating full 3d/i},
  {key: 'brain', label: 'Brain extraction', detail: 'Separating the brain from the rest of the MRI', match: /skull stripping/i},
  {key: 'segment', label: 'Brain segmentation', detail: 'Outlining the brain structures with deep learning', match: /segmentation/i},
  {key: 'align', label: 'PET–MRI alignment', detail: 'Lining up the PET with the person’s own MRI', match: /registering/i},
  {key: 'normalise', label: 'PET normalisation', detail: 'Smoothing the PET and scaling it to the reference region', match: /smoothing/i},
  {key: 'features', label: 'Feature extraction', detail: 'Taking structural and amyloid features from the scans', match: /measuring brain regions|\.npy|tensor preparation/i},
  {key: 'classify', label: 'Fusion and classification', detail: 'Combining the features with the clinical data to estimate CN, MCI or AD', match: /preparing clinical|running the regional|running the hybrid|running the earlier/i},
  {key: 'explain', label: 'Explanations and result', detail: 'Drawing the brain maps and saving the result', match: /generating research result|drawing the regional|grad-cam|shapley|reference eai/i},
];

/** Position of the stage the service reports, or -1 if the text is not a known step (for example while queued). */
export const stageIndex = (reported?: string | null) => (reported ? ANALYSIS_STAGES.findIndex((s) => s.match?.test(reported)) : -1);

/** A readable version of the service's stage text, for lists and details of saved analyses. */
export function stageText(reported: string, status: string) {
  if (status === 'completed') return 'Completed';
  const i = stageIndex(reported);
  if (i < 0) return reported;
  return status === 'failed' ? `Stopped at: ${ANALYSIS_STAGES[i].label}` : ANALYSIS_STAGES[i].label;
}
