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

export interface PredictionResult {
  schema: string;
  case_id: string;
  request_id: string;
  research_only: boolean;
  model_sha256: string;
  predicted_class: TargetClass;
  probabilities: Record<TargetClass, number>;
  input_sha256: Record<string, string>;
  preparation: Record<string, unknown>;
  missing_clinical_fields: string[];
  explanations: {
    status: string;
    message?: string;
    target_class_index?: number;
  };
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

