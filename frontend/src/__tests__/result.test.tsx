import {render, screen, cleanup, waitFor} from '@testing-library/react';
import {describe, it, expect, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import PrimaryResultCard from '../components/results/PrimaryResultCard';
import RegionalExplanationCard from '../components/results/RegionalExplanationCard';
import HybridGradCam from '../components/results/HybridGradCam';
import {HYBRID, PREVIOUS, modelName} from '../data/modelName';
import RegionalModelsCard from '../components/results/RegionalModelsCard';
import ProbabilityDistributionCard from '../components/results/ProbabilityDistributionCard';
import MultimodalImagingSection from '../components/results/MultimodalImagingSection';
import ClinicalProfileCard from '../components/results/ClinicalProfileCard';
import AuditInfoSection from '../components/results/AuditInfoSection';
import ResultHeader from '../components/results/ResultHeader';
import ResultSkeleton from '../components/results/ResultSkeleton';
import type {PredictionResult, Job} from '../types';

const mockResult: PredictionResult = {
  schema: 'neuroinsight.research.v1',
  case_id: '041_S_6786',
  request_id: 'b38aadf3b5a94c3fbad4d6dc536af957',
  research_only: true,
  model_sha256: '6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe',
  predicted_class: 'MCI',
  probabilities: {
    CN: 0.4331424,
    MCI: 0.4892439,
    AD: 0.0776136,
  },
  weights: {
    mri: 0.333,
    pet: 0.333,
    clinical: 0.334,
  },
  input_sha256: {
    mri: '135d03767612d8824d564cca3c06e74b1bbfa64f16d384880ebac58f04061d32',
    pet: '1ce11797fe5097a0d2f9e58717d62fd86bbf7d500bd3405ed2eba65dfbc4ceb9',
  },
  preparation: {
    mode: 'raw',
    metrics: {
      grid_size_xyz: [128, 128, 128],
      grid_spacing_mm: [2.0, 2.0, 2.0],
    },
  },
  missing_clinical_fields: ['apoe4'],
  explanations: {
    status: 'generated_for_current_case',
    target_class_index: 1,
    predicted_class: 'MCI',
    clinical: {
      features: ['age', 'sex', 'mmse', 'adas_cog13', 'cdr_global', 'apoe4'],
      shapley_ensemble_probability_units: [-0.0021, 0.0173, 0.066, 0.0592, 0.1018, -0.0084],
      baseline_ensemble_probability: 0.2554,
      target_ensemble_probability: 0.4892,
      coalitions: 64,
      background_n: 32,
    },
  },
};

const mockJob: Job = {
  id: 'b38aadf3b5a94c3fbad4d6dc536af957',
  case_id: '041_S_6786',
  status: 'completed',
  stage: 'Completed; uploaded volumes cleared',
  created: 1794210669,
  updated: 1794210673,
  error: null,
  predicted_class: 'MCI',
  result: mockResult,
};

describe('Prediction Results & Explainability Page Unit Tests', () => {
  afterEach(() => {
    cleanup();
  });

  it('shows both regional answers, their tested accuracy', () => {
    const tested_on = {correct: 105, n: 123, accuracy: 105 / 123, accuracy95: [0.789, 0.911]};
    const answer = {model: 'all_cdr__ref', model_sha256: 'a', inputs: 'MRI and PET', tested_on};
    const {container} = render(
      <RegionalModelsCard
        result={{
          ...mockResult,
          deep_learning: {model_sha256: 'b', predicted_class: 'CN', probabilities: {CN: 0.6, MCI: 0.3, AD: 0.1}},
          regional_models: {
            status: 'completed',
            three_class: {...answer, predicted_class: 'MCI', probabilities: {CN: 0.2, MCI: 0.7, AD: 0.1}},
            cn_vs_ad: {...answer, predicted_class: 'AD', probabilities: {CN: 0.4, AD: 0.6}},
            estimated_fields: ['education'],
          },
        }}
      />
    );
    for (const text of ['70.0%', '60.0%', '85.4%', 'years of education', 'CDR was used']) {
      expect(container.textContent).toContain(text);
    }
  });

  it('explains both answers and says what the PET row is not', async () => {
    const tested_on = {correct: 1, n: 1, accuracy: 1, accuracy95: [1, 1]};
    const answer = {model: 'm', model_sha256: 'a', inputs: 'x', tested_on, predicted_class: 'AD' as const, probabilities: {CN: 0.1, AD: 0.9}};
    const {container} = render(
      <RegionalExplanationCard
        jobId="none"
        result={{
          ...mockResult,
          regional_models: {
            status: 'completed', three_class: answer, cn_vs_ad: answer, estimated_fields: [],
            explanation: {
              cn_vs_ad: {
                mri: [{region: 'Hippocampus', value: 1.05}],
                pet: [{region: 'Cerebellar cortex', value: -9}, {region: 'Cortex', value: 2.5}],
                totals: [{name: 'Brain size (MRI)', value: -2.21}],
              },
              three_class: {towards: 'AD', totals: [{name: 'CDR', value: 7.71}]},
            },
          },
        }}
      />
    );
    for (const text of ['Hippocampus', '+1.05', '−2.21', '+7.71', '+2.50', 'It is not each region’s effect on the score']) {
      expect(container.textContent).toContain(text);
    }
    expect(container.textContent).not.toContain('Cerebellar cortex');
    await waitFor(() => expect(screen.getAllByText(/brain map is not available/i).length).toBe(2));
  });

  it('shows only the current models, and never relabels a saved result from a previous version', async () => {
    const tested_on = {correct: 173, n: 203, accuracy: 173 / 203, accuracy95: [0.803, 0.901]};
    const answer = {model: 'm', model_sha256: 'a', inputs: 'x', tested_on, predicted_class: 'AD' as const, probabilities: {CN: 0.1, MCI: 0.2, AD: 0.7}};
    const part = (predicted_class: 'MCI' | 'AD') => ({predicted_class, probabilities: {CN: 0.2, MCI: 0.4, AD: 0.4}});
    const result: PredictionResult = {
      ...mockResult,
      prediction_source: 'regional_models',
      regional_models: {
        status: 'completed', main_model: 'hybrid_network', gradcam_inside_brain: {mri: 0.62, pet: 0.8}, previous_gradcam: {status: 'completed', predicted_class: 'CN', inside_brain: {mri: 0.71, pet: 0}}, cn_vs_ad: answer, estimated_fields: [],
        three_class: {...answer, modality_weights: {MRI: 0.1, PET: 0.2, 'Clinical data': 0.7}, scan_networks: {mri: part('MCI'), pet: part('AD')}},
        baseline_three_class: {...answer, predicted_class: 'MCI', probabilities: {CN: 0.1, MCI: 0.6, AD: 0.3}},
      },
    };
    const {container} = render(<><RegionalModelsCard result={result} /><HybridGradCam result={result} jobId="none" /></>);
    for (const text of ['Hybrid deep-learning network', '85.2%', '173 times', 'MRI network answered MCI', 'Only colour inside the brain is shown', '62% of the MRI map and 80% of the PET map', 'previous 3D model answered CN', 'It was not used for this result', '71% of the MRI map.', 'Almost none of the PET map lay inside the brain']) {
      expect(container.textContent).toContain(text);
    }
    expect(container.textContent).not.toMatch(/baseline|earlier|ensemble/i);
    expect(container.textContent).not.toMatch(/weight the network gave|MRI 10\.0%/i);
    await waitFor(() => expect(screen.getAllByText(/Grad-CAM picture is not available/i).length).toBe(2));
    expect(modelName(result)).toBe(HYBRID);
    expect(modelName({...result, regional_models: {status: 'completed', three_class: answer, cn_vs_ad: answer, estimated_fields: []}})).toBe(PREVIOUS);
    expect(modelName(mockResult)).toBe(PREVIOUS);
  });

  it('never shows made-up clinical values', () => {
    const {container} = render(<ClinicalProfileCard result={mockResult} />);
    expect(container.textContent).toContain('Provided');
    expect(container.textContent).not.toMatch(/72|11\.5|Heterozygous/);
  });

  it('renders ResultHeader with breadcrumb, subject ID, and actions', () => {
    render(
      <MemoryRouter>
        <ResultHeader
          job={mockJob}
          onPrint={() => {}}
          onDownloadReport={() => {}}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Prediction Results & Explainability')).toBeDefined();
    expect(screen.getByText('041_S_6786')).toBeDefined();
    expect(screen.getByText('Back to History')).toBeDefined();
    expect(screen.getByText('Print Report')).toBeDefined();
    expect(screen.getByText('Export Report')).toBeDefined();
    expect(screen.getByText('New Analysis')).toBeDefined();
  });

  it('renders PrimaryResultCard with predicted class, confidence, and research disclaimer', () => {
    render(
      <PrimaryResultCard
        result={mockResult}
        createdTimestamp={mockJob.created}
      />
    );

    expect(screen.getByText('Mild Cognitive Impairment')).toBeDefined();
    expect(screen.getByText('48.9%')).toBeDefined();
    expect(screen.getByText(/AI-generated research prediction/i)).toBeDefined();
  });

  it('renders ProbabilityDistributionCard with accurate class probabilities and highest target badge', () => {
    render(
      <ProbabilityDistributionCard
        probabilities={mockResult.probabilities}
        predictedClass={mockResult.predicted_class}
      />
    );

    expect(screen.getByText('Class Probability Distribution')).toBeDefined();
    expect(screen.getByText('Cognitively Normal (CN)')).toBeDefined();
    expect(screen.getByText('Mild Cognitive Impairment (MCI)')).toBeDefined();
    expect(screen.getByText("Alzheimer's Disease (AD)")).toBeDefined();
    expect(screen.getByText('Predicted Target')).toBeDefined();
    expect(screen.getByText('48.9%')).toBeDefined();
    expect(screen.getByText('43.3%')).toBeDefined();
    expect(screen.getByText('7.8%')).toBeDefined();
  });

  it('renders MultimodalImagingSection with MRI and PET dimensions and metadata', () => {
    render(
      <MultimodalImagingSection
        result={mockResult}
      />
    );

    expect(screen.getByText('Multimodal Imaging Analysis')).toBeDefined();
    expect(screen.getByText(/MRI \(T1\) · Structural Modality/i)).toBeDefined();
    expect(screen.getByText(/PET \(18F-AV45\) · Amyloid Radiotracer/i)).toBeDefined();
    expect(screen.getAllByText(/128 × 128 × 128 voxels/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/MRI Slice Depth Slider/i)).toBeDefined();
    expect(screen.getByLabelText(/PET Slice Depth Slider/i)).toBeDefined();
    expect(screen.getAllByText(/Slice 65 \/ 128/i).length).toBe(2);
    expect(screen.getAllByText(/Interactive Slice Navigation/i).length).toBe(2);
  });

  it('renders ClinicalProfileCard with parameters and missing field indicator', () => {
    render(
      <ClinicalProfileCard
        result={mockResult}
      />
    );

    expect(screen.getByText('Clinical Assessment Profile')).toBeDefined();
    expect(screen.getByText('Age')).toBeDefined();
    expect(screen.getByText('Mini-Mental State Exam (MMSE)')).toBeDefined();
    expect(screen.queryByText('Education')).toBeNull();
    expect(screen.getByText('Not provided')).toBeDefined();
  });

  it('renders AuditInfoSection with model architecture and cryptographic checksums', () => {
    render(
      <AuditInfoSection
        result={mockResult}
        analysisId={mockJob.id}
        createdTimestamp={mockJob.created}
      />
    );

    expect(screen.getByText('Model Execution & Audit Information')).toBeDefined();
  });

  it('renders ResultSkeleton loading animation placeholder', () => {
    const {container} = render(<ResultSkeleton />);
    expect(container.getElementsByClassName('animate-pulse').length).toBeGreaterThan(0);
  });
});
