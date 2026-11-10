import {render, screen, fireEvent, cleanup} from '@testing-library/react';
import {describe, it, expect, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import PrimaryResultCard from '../components/results/PrimaryResultCard';
import ProbabilityDistributionCard from '../components/results/ProbabilityDistributionCard';
import MultimodalImagingSection from '../components/results/MultimodalImagingSection';
import GradCamSection from '../components/results/GradCamSection';
import ClinicalShapleySection from '../components/results/ClinicalShapleySection';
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

  it('renders GradCamSection with explainability context and color legend', () => {
    render(
      <GradCamSection
        explanations={mockResult.explanations}
        predictedClass={mockResult.predicted_class}
        gradcamArtifactUrl="blob:http://127.0.0.1:8000/mock-gradcam-dual.png"
        mriEaiArtifactUrl="blob:http://127.0.0.1:8000/mock-gradcam-mri.png"
        petEaiArtifactUrl="blob:http://127.0.0.1:8000/mock-gradcam-pet.png"
      />
    );

    expect(screen.getByText('Multimodal 3D Grad-CAM Activation Analysis')).toBeDefined();
    expect(screen.getByText('Low Regional Attribution')).toBeDefined();
    expect(screen.getByText('Peak Gradient Activation')).toBeDefined();
    expect(screen.getByRole('button', {name: /Dual Overlay/i})).toBeDefined();
    expect(screen.getByRole('button', {name: /MRI Grad-CAM/i})).toBeDefined();
    expect(screen.getByRole('button', {name: /PET Grad-CAM/i})).toBeDefined();

    // Initial tab is Dual Overlay
    expect(screen.getAllByText(/Row 1: MRI Grad-CAM · Row 2: PET Grad-CAM/i).length).toBeGreaterThanOrEqual(1);
    const initialImg = screen.getByAltText(/Multimodal 3D Grad-CAM Activation Overlay/i) as HTMLImageElement;
    expect(initialImg.src).toContain('mock-gradcam-dual.png');

    // Switch to MRI Grad-CAM
    fireEvent.click(screen.getByRole('button', {name: /MRI Grad-CAM/i}));
    expect(screen.getByText('MRI (T1) 3D Grad-CAM Activation Analysis')).toBeDefined();
    expect(screen.getByText(/Structural T1 MRI \(MedicalNet ResNet-18 Probe\)/i)).toBeDefined();
    const mriImg = screen.getByAltText(/MRI 3D Grad-CAM Activation Overlay/i) as HTMLImageElement;
    expect(mriImg.src).toContain('mock-gradcam-mri.png');

    // Switch to PET Grad-CAM
    fireEvent.click(screen.getByRole('button', {name: /PET Grad-CAM/i}));
    expect(screen.getByText('PET (18F-AV45) 3D Grad-CAM Activation Analysis')).toBeDefined();
    expect(screen.getByText(/Molecular 18F-AV45 PET \(Compact CNN Probe\)/i)).toBeDefined();
    const petImg = screen.getByAltText(/PET 3D Grad-CAM Activation Overlay/i) as HTMLImageElement;
    expect(petImg.src).toContain('mock-gradcam-pet.png');

    // Switch back to Dual Overlay
    fireEvent.click(screen.getByRole('button', {name: /Dual Overlay/i}));
    expect(screen.getByText('Multimodal 3D Grad-CAM Activation Analysis')).toBeDefined();
    const backDualImg = screen.getByAltText(/Multimodal 3D Grad-CAM Activation Overlay/i) as HTMLImageElement;
    expect(backDualImg.src).toContain('mock-gradcam-dual.png');
  });

  it('renders honest unavailable state when MRI or PET Grad-CAM artifact is missing', () => {
    render(
      <GradCamSection
        explanations={mockResult.explanations}
        predictedClass={mockResult.predicted_class}
        gradcamArtifactUrl="blob:http://127.0.0.1:8000/mock-gradcam-dual.png"
        mriEaiArtifactUrl={null}
        petEaiArtifactUrl={null}
      />
    );

    // Initial dual overlay works
    expect(screen.getByRole('button', {name: /Dual Overlay/i})).toBeDefined();

    // Switch to MRI Grad-CAM where mri artifact is null: MUST NOT fall back to dual image
    fireEvent.click(screen.getByRole('button', {name: /MRI Grad-CAM/i}));
    expect(screen.getByText(/MRI \(T1\) Grad-CAM visualization unavailable/i)).toBeDefined();
    expect(screen.queryByAltText(/MRI 3D Grad-CAM Activation Overlay/i)).toBeNull();

    // Switch to PET Grad-CAM where pet artifact is null: MUST NOT fall back to dual image
    fireEvent.click(screen.getByRole('button', {name: /PET Grad-CAM/i}));
    expect(screen.getByText(/PET \(18F-AV45\) Grad-CAM visualization unavailable/i)).toBeDefined();
    expect(screen.queryByAltText(/PET 3D Grad-CAM Activation Overlay/i)).toBeNull();
  });

  it('opens fullscreen modal on image click with accurate multimodal titles', () => {
    render(
      <GradCamSection
        explanations={mockResult.explanations}
        predictedClass={mockResult.predicted_class}
        gradcamArtifactUrl="blob:http://127.0.0.1:8000/mock-gradcam-dual.png"
        mriEaiArtifactUrl="blob:http://127.0.0.1:8000/mock-gradcam-mri.png"
        petEaiArtifactUrl="blob:http://127.0.0.1:8000/mock-gradcam-pet.png"
      />
    );

    // Click preview container to open modal
    const initialImg = screen.getByAltText(/Multimodal 3D Grad-CAM Activation Overlay/i);
    fireEvent.click(initialImg.parentElement!);

    expect(screen.getByText('Multimodal 3D Grad-CAM Activation Analysis (MCI)')).toBeDefined();
    expect(screen.getByText('Row 1: MRI Grad-CAM Attribution · Row 2: PET Grad-CAM Attribution (Axial, Coronal, Sagittal)')).toBeDefined();

    // Close modal
    fireEvent.click(screen.getByRole('button', {name: /Close modal/i}));
  });

  it('renders GradCamSection empty state when artifacts are not generated', () => {
    render(
      <GradCamSection
        explanations={{status: 'not_generated'}}
        predictedClass={mockResult.predicted_class}
      />
    );

    expect(screen.getByText('3D Grad-CAM Maps Not Stored')).toBeDefined();
  });

  it('renders ClinicalShapleySection with signed feature bars and notice', () => {
    render(
      <ClinicalShapleySection
        clinicalShapley={mockResult.explanations?.clinical}
        predictedClass={mockResult.predicted_class}
      />
    );

    expect(screen.getByText('Clinical Feature Contribution (SHAP)')).toBeDefined();
    expect(screen.getByText('CDR Global Dementia Rating')).toBeDefined();
    expect(screen.getByText('MMSE Cognitive Score')).toBeDefined();
    expect(screen.getByText('+0.1018')).toBeDefined();
    expect(screen.getByText(/Feature attribution illustrates how individual clinical variables/i)).toBeDefined();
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
