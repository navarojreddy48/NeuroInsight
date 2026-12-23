import type {PredictionResult} from '../types';

export const HYBRID = 'Hybrid deep-learning network';
/** Results saved before the current models went live. They are kept for a short time and are never relabelled as the current model. */
export const PREVIOUS = 'A previous version of NeuroInsight';

type Saved = Pick<PredictionResult, 'regional_models'> | null | undefined;
export const isCurrent = (result: Saved) => result?.regional_models?.status === 'completed' && result.regional_models.main_model === 'hybrid_network';
export const modelName = (result: Saved) => (isCurrent(result) ? HYBRID : PREVIOUS);
