export type TargetClass = 'CN' | 'MCI' | 'AD';

export interface ClinicalData {
  age: number | null;
  sex: number | null; // 1 = Male, 2 = Female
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
  expected_cohort: {
    total_subjects: number;
    cn: number;
    mci: number;
    ad: number;
    expected_mri: number;
    expected_pet: number;
    expected_clinical: number;
  };
  database_counts: {
    subjects: number;
    clinical_records: number;
    prediction_records: number;
    jobs_total: number;
  };
  modalities: {
    mri: {
      name: string;
      expected: number;
      verified_files: number;
      storage_status: string;
      processing_status: string;
      status: 'Available' | 'Partially Available' | 'Missing' | 'Not Verified' | 'Unknown';
    };
    pet: {
      name: string;
      expected: number;
      verified_files: number;
      storage_status: string;
      processing_status: string;
      status: 'Available' | 'Partially Available' | 'Missing' | 'Not Verified' | 'Unknown';
    };
    clinical: {
      name: string;
      expected: number;
      database_records: number;
      storage_status: string;
      processing_status: string;
      status: 'Available' | 'Partially Available' | 'Missing' | 'Not Verified' | 'Unknown';
    };
  };
  database_status: {
    engine: string;
    connected: boolean;
    ready: boolean;
    migration_revision: string;
    active_tables: string[];
    pool_configured: boolean;
  };
  manifest: {
    filename: string;
    exists: boolean;
    status: string;
    message: string;
  };
  cohort_reference_distribution: {
    title: string;
    note: string;
    classes: {
      class_name: string;
      code: string;
      count: number;
      percentage: number;
      color: string;
    }[];
  };
}

export interface DatasetManifestInfo {
  exists: boolean;
  filename: string;
  expected_subjects: number;
  mri_image_ids: number | null;
  pet_image_ids: number | null;
  validation_status: string;
  message: string;
}

export interface DatasetValidationCheck {
  status: string;
  details?: string;
  duplicates_count?: number;
}

export interface DatasetValidationSummary {
  status: string;
  summary: string;
  checks: Record<string, DatasetValidationCheck>;
  last_validated: string | null;
}

export interface ClinicalFeatureItem {
  name: string;
  field: string;
  type: string;
  range: string;
  encoding: string;
  description: string;
  missing_handling: string;
}

export interface ClinicalFeaturesResponse {
  features: ClinicalFeatureItem[];
  privacy_notice: string;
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
