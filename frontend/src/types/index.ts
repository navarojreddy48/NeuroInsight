export type TargetClass = 'CN' | 'MCI' | 'AD';

export interface ClinicalData {
  age: number | null;
  sex: number | null; // 1 = Male, 2 = Female
  mmse: number | null;
  adas_cog13: number | null;
  cdr_global: number | null;
  apoe4: number | null; // Number of APOE4 alleles: 0, 1 or 2
  education?: number | null;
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

export interface RegionalAnswer {
  model: string;
  model_sha256: string;
  inputs: string;
  probabilities: Partial<Record<TargetClass, number>>;
  predicted_class: TargetClass;
  tested_on: {correct: number; n: number; accuracy: number; accuracy95: [number, number] | number[]};
  modality_weights?: Record<string, number>;
  scan_networks?: Record<'mri' | 'pet', {predicted_class: TargetClass; probabilities: Partial<Record<TargetClass, number>>}>;
}

export interface RegionEffect {
  region: string;
  value: number;
}

export interface RegionalExplanation {
  cn_vs_ad: {mri: RegionEffect[]; pet: RegionEffect[]; totals: {name: string; value: number}[]};
  three_class: {towards: TargetClass; totals: {name: string; value: number}[]};
}

export type RegionalModelsResult =
  | {status: 'unavailable'; reason: string}
  | {
      status: 'completed';
      main_model?: 'hybrid_network';
      gradcam_inside_brain?: Record<'mri' | 'pet', number>;
      previous_gradcam?: {status: 'completed' | 'failed'; predicted_class?: TargetClass; inside_brain?: Record<'mri' | 'pet', number>};
      three_class: RegionalAnswer;
      baseline_three_class?: RegionalAnswer;
      cn_vs_ad: RegionalAnswer;
      estimated_fields: string[];
      explanation?: RegionalExplanation;
    };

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
  prediction_source?: 'regional_models' | 'deep_learning';
  regional_models?: RegionalModelsResult;
  deep_learning?: Pick<PredictionResult, 'model_sha256' | 'probabilities' | 'predicted_class' | 'weights'>;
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
  regional_models?: boolean;
  hybrid_network?: boolean;
  new_case_explanations?: boolean;
  database?: string;
  database_connected?: boolean;
}

export interface ServiceConnection {
  url: string;
  token: string;
  health: ServiceHealth;
}

export interface DatasetOverview {
  schema: string;
  study: {
    development: {total: number; training: number; validation: number; held_out: number; cn: number; mci: number; ad: number};
    new_participants: {with_scans: number; clinical_only: number};
  };
  stored: {completed: number; running: number; not_completed: number; case_ids: number};
  database: {connected: boolean};
  retention_hours: number;
}

export interface ClinicalFeatureItem {
  name: string;
  field: string;
  range: string;
  description: string;
  required: boolean;
  if_missing: string;
}

export interface ClinicalFeaturesResponse {
  features: ClinicalFeatureItem[];
}

export interface User {
  id: number;
  email: string;
  full_name: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  full_name: string;
}
