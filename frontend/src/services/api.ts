import type {Job, ServiceHealth} from '../types';

export const API_BASE_URL = 'http://127.0.0.1:8000';
export const SERVICE_TOKEN = 'NeuroInsight-Local-Operator-Session-Token-2026-Ready';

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
        Authorization: `Bearer ${SERVICE_TOKEN}`,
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
        Authorization: `Bearer ${SERVICE_TOKEN}`,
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
        Authorization: `Bearer ${SERVICE_TOKEN}`,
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
