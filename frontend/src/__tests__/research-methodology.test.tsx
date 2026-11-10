import {render, screen, cleanup} from '@testing-library/react';
import {describe, it, expect, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import ResearchMethodology from '../pages/ResearchMethodology';
import ModalityOverview from '../components/research-methodology/ModalityOverview';
import ClinicalFeatureProcessing from '../components/research-methodology/ClinicalFeatureProcessing';
import ImagePreprocessingWorkflow from '../components/research-methodology/ImagePreprocessingWorkflow';
import DeepLearningArchitecture from '../components/research-methodology/DeepLearningArchitecture';
import MultimodalFusionSection from '../components/research-methodology/MultimodalFusionSection';
import ClassificationOverview from '../components/research-methodology/ClassificationOverview';
import GradCAMExplanation from '../components/research-methodology/GradCAMExplanation';
import SHAPExplanation from '../components/research-methodology/SHAPExplanation';
import ResearchSignificance from '../components/research-methodology/ResearchSignificance';

describe('Research & Methodology Page Unit Tests', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders Research & Methodology page with hero and titles', () => {
    render(
      <MemoryRouter>
        <ResearchMethodology />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Research & Methodology:/i)[0]).toBeDefined();
    expect(
      screen.getByText(/Explainable Multimodal AI for Alzheimer’s Disease/i)
    ).toBeDefined();
    expect(screen.getByText('14.8M Audited Parameters')).toBeDefined();
  });

  it('strictly excludes cohort population counts and performance figures (300, 100 CN, 82-case, 81.71%, 86.59%)', () => {
    const {container} = render(
      <MemoryRouter>
        <ResearchMethodology />
      </MemoryRouter>
    );

    const textContent = container.textContent || '';
    // Verify no cohort population count claims appear
    expect(textContent).not.toMatch(/300 subjects/i);
    expect(textContent).not.toMatch(/100 CN/i);
    expect(textContent).not.toMatch(/100 MCI/i);
    expect(textContent).not.toMatch(/100 AD/i);
    expect(textContent).not.toMatch(/cohort composition/i);
    expect(textContent).not.toMatch(/Finalized Research Cohort/i);
    // Verify no subject-count or performance figures appear
    expect(textContent).not.toMatch(/82-case/i);
    expect(textContent).not.toMatch(/81\.71%/i);
    expect(textContent).not.toMatch(/86\.59%/i);
    expect(textContent).not.toMatch(/67\/82/i);
    expect(textContent).not.toMatch(/71\/82/i);
  });

  it('renders ModalityOverview with 3 distinct modality cards and tensor contracts', () => {
    render(<ModalityOverview />);

    expect(screen.getByText('T1-weighted Structural MRI')).toBeDefined();
    expect(screen.getByText('18F-AV45 Amyloid PET')).toBeDefined();
    expect(screen.getByText('Clinical & Psychometric Data')).toBeDefined();
    expect(screen.getAllByText(/128 × 128 × 128/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/6 raw input features → 15 encoded values/i)).toBeDefined();
  });

  it('renders ClinicalFeatureProcessing showing the 6 approved features mapping to 15-D encoding', () => {
    const {container} = render(<ClinicalFeatureProcessing />);

    expect(screen.getByText(/15-Dimensional Clinical Tensor Structure/i)).toBeDefined();
    expect(screen.getByText('Age')).toBeDefined();
    expect(screen.getByText('Sex')).toBeDefined();
    expect(screen.getByText('MMSE')).toBeDefined();
    expect(screen.getByText('ADAS-Cog13')).toBeDefined();
    expect(screen.getByText('CDR Global')).toBeDefined();
    expect(screen.getByText('APOE4')).toBeDefined();
    expect(screen.getByText(/Diagnostic Dependence Notice:/i)).toBeDefined();
    // Education is not an approved backend feature and must not be present
    expect(container.textContent).not.toContain('Education');
  });

  it('renders ImagePreprocessingWorkflow with pipeline ID and 5 verified steps', () => {
    render(<ImagePreprocessingWorkflow />);

    expect(
      screen.getAllByText(/tensor541-fa47a143306f74e8/i).length
    ).toBeGreaterThan(0);
    expect(screen.getByText('Voxel Grid & Physical Space Standardization')).toBeDefined();
    expect(screen.getByText('Centering & Field-of-View Margin Gating')).toBeDefined();
    expect(screen.getByText('Modality-Specific Intensity Normalization')).toBeDefined();
    expect(screen.getByText('Analysis Mask Suppression & Extracranial Clipping')).toBeDefined();
    expect(screen.getByText('Cryptographic Integrity & Preflight Quality Control')).toBeDefined();
  });

  it('renders DeepLearningArchitecture with 3 subnetwork branches and parameter count', () => {
    const {container} = render(<DeepLearningArchitecture />);

    expect(screen.getByText('14,787,489 Audited Parameters')).toBeDefined();
    expect(screen.getAllByText(/MedicalNet 3D ResNet-18/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Compact 3D PET CNN/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Legacy Clinical MLP/i).length).toBeGreaterThan(0);
    expect(container.textContent).not.toContain('0.10 × P(MRI)');
  });

  it('renders MultimodalFusionSection with tri-branch decision synthesis and no artificial weights', () => {
    const {container} = render(<MultimodalFusionSection />);

    expect(screen.getByText('Tri-Branch Decision Synthesis')).toBeDefined();
    expect(screen.getByText(/Late Fusion: Probability-Level Decision Synthesis/i)).toBeDefined();
    expect(screen.getByText(/Why Late Fusion over Early/i)).toBeDefined();
    expect(container.textContent).not.toContain('0.10 × P(MRI)');
    expect(container.textContent).not.toContain('33.3% / 33.3% / 33.3%');
  });

  it('renders ClassificationOverview with CN, MCI, AD and regulatory disclaimer without performance figures', () => {
    const {container} = render(<ClassificationOverview />);

    expect(screen.getByText('Cognitively Normal')).toBeDefined();
    expect(screen.getByText('Mild Cognitive Impairment')).toBeDefined();
    expect(screen.getByText("Alzheimer's Disease")).toBeDefined();
    expect(screen.getByText(/Investigational Use Notice:/i)).toBeDefined();
    expect(container.textContent).not.toMatch(/accuracy|82-case|81\.71%|86\.59%/i);
  });

  it('renders GradCAMExplanation with 3D tri-planar workflow and artifacts', () => {
    render(<GradCAMExplanation />);

    expect(screen.getByText(/3D Grad-CAM:/i)).toBeDefined();
    expect(screen.getByText('GRADCAM_MRI.png')).toBeDefined();
    expect(screen.getByText('GRADCAM_PET.png')).toBeDefined();
    expect(screen.getByText('MRI_EAI_3D.npz')).toBeDefined();
    expect(screen.getByText('PET_EAI_3D.npz')).toBeDefined();
  });

  it('renders SHAPExplanation with exact grouped Shapley and attribution disclaimer', () => {
    render(<SHAPExplanation />);

    expect(screen.getByText('64 Coalitions · Exact Calculation')).toBeDefined();
    expect(screen.getByText(/Attribution ≠ Causation/i)).toBeDefined();
    expect(screen.getByText(/CLINICAL_EAI.json/i)).toBeDefined();
  });

  it('renders ResearchSignificance with academic limitations and ADNI attribution', () => {
    render(<ResearchSignificance />);

    expect(screen.getByText('Tri-Modality Complementarity')).toBeDefined();
    expect(screen.getByText('Audited Model Integrity')).toBeDefined();
    expect(screen.getByText('Documented Methodological Limitations')).toBeDefined();
    expect(screen.getByText('ADNI Consortium')).toBeDefined();
  });
});
