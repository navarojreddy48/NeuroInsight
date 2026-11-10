import type {
  Job,
  ServiceHealth,
  DatasetOverview,
  DatasetManifestInfo,
  DatasetValidationSummary,
  ClinicalFeaturesResponse,
  User,
  AuthResponse,
  LoginCredentials,
  RegisterData,
} from '../types';

export const API_BASE_URL = 'http://127.0.0.1:8000';
export const SERVICE_TOKEN = 'NeuroInsight-Local-Operator-Session-Token-2026-Ready';

export function getAuthToken(): string {
  try {
    const userToken = localStorage.getItem('neuroinsight_token');
    if (userToken) return userToken;
  } catch {
    // Ignore in non-browser or test environments
  }
  return SERVICE_TOKEN;
}

export interface ModelInfo {
  name: string;
  model_sha256: string;
  classes: string[];
  shape: number[];
  weights?: {
    mri: number;
    pet: number;
    clinical: number;
  };
  parameter_count?: number;
  development?: {
    n: number;
    combined_accuracy: number;
    clinical_accuracy: number;
    macro_f1?: number;
    independent: boolean;
  };
  architecture?: string[];
  ready: boolean;
  pipeline_id: string;
  retention_hours: number;
}

export async function fetchHealth(): Promise<{connected: boolean; health?: ServiceHealth; error?: string}> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) {
      return {connected: false, error: `HTTP ${res.status}: ${res.statusText}`};
    }
    const data: ServiceHealth = await res.json();
    return {connected: data.ready, health: data};
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Connection failed';
    return {connected: false, error: message};
  }
}

export async function fetchModelInfo(): Promise<ModelInfo | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/model-info`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchPredictions(): Promise<{items: Job[]; error?: string}> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/predictions`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) {
      return {items: [], error: `Failed to load prediction history (HTTP ${res.status})`};
    }
    const data = await res.json();
    return {items: data.items || []};
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to connect to prediction engine';
    return {items: [], error: message};
  }
}

export function uploadPrediction(
  formData: FormData,
  idempotencyKey: string,
  onProgress?: (percent: number) => void
): Promise<Job> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE_URL}/api/predictions`);
    xhr.setRequestHeader('Authorization', `Bearer ${getAuthToken()}`);
    xhr.setRequestHeader('Idempotency-Key', idempotencyKey);
    xhr.timeout = 180000;

    if (onProgress && xhr.upload) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          onProgress(Math.round((100 * e.loaded) / e.total));
        }
      };
    }

    xhr.onerror = () => reject(new Error('Upload connection failed. Check service status and retry.'));
    xhr.ontimeout = () => reject(new Error('Upload timed out. The server took too long to respond.'));

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status < 200 || xhr.status >= 300) {
          const detail = typeof data?.detail === 'string' ? data.detail : `Submission failed (HTTP ${xhr.status})`;
          reject(new Error(detail));
        } else {
          resolve(data);
        }
      } catch {
        reject(new Error(`Submission failed with status HTTP ${xhr.status}`));
      }
    };

    xhr.send(formData);
  });
}

export async function fetchJobStatus(jobId: string): Promise<Job> {
  const res = await fetch(`${API_BASE_URL}/api/predictions/${jobId}/status`, {
    headers: {
      Authorization: `Bearer ${getAuthToken()}`,
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to check job status (HTTP ${res.status})`);
  }
  return res.json();
}

export async function fetchPrediction(jobId: string): Promise<Job> {
  const res = await fetch(`${API_BASE_URL}/api/predictions/${jobId}`, {
    headers: {
      Authorization: `Bearer ${getAuthToken()}`,
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`Prediction "${jobId}" was not found or has expired.`);
    }
    throw new Error(`Failed to load prediction results (HTTP ${res.status})`);
  }
  return res.json();
}

export async function fetchArtifacts(jobId: string): Promise<{name: string; bytes: number; sha256: string}[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/predictions/${jobId}/artifacts`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.files || [];
  } catch {
    return [];
  }
}

export async function fetchArtifactBlobUrl(jobId: string, name: string): Promise<string | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/predictions/${jobId}/artifacts/${name}`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

export async function fetchSliceBlobUrl(
  jobId: string,
  modality: 'mri' | 'pet',
  plane: 'axial' | 'coronal' | 'sagittal' = 'axial',
  sliceIdx?: number
): Promise<string | null> {
  try {
    const params = new URLSearchParams({plane});
    if (sliceIdx !== undefined) {
      params.append('slice_idx', String(sliceIdx));
    }
    const res = await fetch(`${API_BASE_URL}/api/predictions/${jobId}/slice/${modality}?${params.toString()}`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

export async function fetchGradCamBlobUrl(
  jobId: string,
  modality: 'dual' | 'mri' | 'pet'
): Promise<string | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/predictions/${jobId}/gradcam/${modality}`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

export async function downloadPredictionReport(jobId: string, caseId?: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/predictions/${jobId}/report`, {
    headers: {
      Authorization: `Bearer ${getAuthToken()}`,
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to generate report (HTTP ${res.status})`);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `NeuroInsight_${caseId || jobId}_report.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function fetchDatasetOverview(): Promise<DatasetOverview | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/dataset/overview`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchDatasetManifest(): Promise<DatasetManifestInfo | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/dataset/manifest`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchDatasetValidation(): Promise<DatasetValidationSummary | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/dataset/validation`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchClinicalFeatures(): Promise<ClinicalFeaturesResponse | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/dataset/clinical-features`, {
      headers: {
        Authorization: `Bearer ${getAuthToken()}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function downloadDatasetSummary(): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/dataset/summary-export`, {
    headers: {
      Authorization: `Bearer ${getAuthToken()}`,
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to export dataset summary (HTTP ${res.status})`);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `NeuroInsight_Dataset_Summary.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}


export async function apiLogin(credentials: LoginCredentials): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.detail || `Login failed (HTTP ${res.status})`);
  }
  return res.json();
}

export async function apiRegister(data: RegisterData): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.detail || `Registration failed (HTTP ${res.status})`);
  }
  return res.json();
}

export async function apiGetMe(): Promise<User | null> {
  const token = getAuthToken();
  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function apiLogout(): Promise<void> {
  const token = getAuthToken();
  try {
    await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    // Best-effort logout
  }
}
