export type TargetClass = 'CN' | 'MCI' | 'AD';

export interface ClinicalData {
  age: number | null;
  sex: number | null; // 1 = Male, 2 = Female
  education: number | null;
  mmse: number | null;
  adas_cog13: number | null;
  cdr_global: number | null;
  apoe4: number | null; // 1 = Carrier, 0 = Non-carrier
}

export interface ExplanationImagingMeta {
  method?: string;
  patch_side_voxels?: number;
  patch_mm?: number;
  references?: string[];
  patch_count?: number;
  array_order?: string;
  full_3D_map?: string;
  preview?: string;
  independent_faithfulness_checked?: boolean;
}

export interface ExplanationClinicalData {
  features: string[];
  shapley_ensemble_probability_units: number[];
  baseline_ensemble_probability?: number;
  target_ensemble_probability?: number;
  completeness_residual?: number;
  background_n?: number;
  coalitions?: number;
  method?: string;
}

export interface ExplanationData {
  status: string;
  message?: string;
  target_class_index?: number;
  predicted_class?: TargetClass;
  model_sha256?: string;
  method?: string;
  imaging?: {
    mri?: ExplanationImagingMeta;
    pet?: ExplanationImagingMeta;
  };
  clinical?: ExplanationClinicalData;
  image_stats?: Record<string, unknown>;
  display_quality?: Record<string, unknown>;
  artifact_sha256?: Record<string, string>;
  limitations?: string[];
}

export interface PredictionResult {
  schema: string;
  case_id: string;
  request_id: string;
  research_only: boolean;
  model_sha256: string;
  predicted_class: TargetClass;
  probabilities: Record<TargetClass, number>;
  weights?: Record<string, number>;
  input_sha256: Record<string, string>;
  preparation: Record<string, unknown>;
  missing_clinical_fields: string[];
  explanations: ExplanationData;
  diagnostic_dependence?: boolean;
  calibrated_clinical_risk?: boolean;
}

export interface Job {
  id: string;
  case_id: string;
  status: 'queued' | 'running' | 'completed' | 'failed' | 'interrupted';
  stage: string;
  created: number;
  updated: number;
  error: string | null;
  result?: PredictionResult;
  predicted_class?: TargetClass;
  reused?: boolean;
}

export interface ServiceHealth {
  ready: boolean;
  message: string;
  pipeline_id: string;
  model_sha256: string;
  retention_hours: number;
  prepared_volume_inference?: boolean;
  raw_scan_preprocessing?: boolean;
  new_case_explanations?: boolean;
}

export interface ServiceConnection {
  url: string;
  token: string;
  health: ServiceHealth;
}
