import AppLayout from '../layouts/AppLayout';
import ResearchHero from '../components/research-methodology/ResearchHero';
import ModalityOverview from '../components/research-methodology/ModalityOverview';
import ClinicalFeatureProcessing from '../components/research-methodology/ClinicalFeatureProcessing';
import ImagePreprocessingWorkflow from '../components/research-methodology/ImagePreprocessingWorkflow';
import DeepLearningArchitecture from '../components/research-methodology/DeepLearningArchitecture';
import MultimodalFusionSection from '../components/research-methodology/MultimodalFusionSection';
import ClassificationOverview from '../components/research-methodology/ClassificationOverview';
import GradCAMExplanation from '../components/research-methodology/GradCAMExplanation';
import SHAPExplanation from '../components/research-methodology/SHAPExplanation';
import ResearchSignificance from '../components/research-methodology/ResearchSignificance';

export default function ResearchMethodology() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 1. Research Introduction Hero */}
        <ResearchHero />

        {/* 2. Multimodal Data Modalities (MRI, PET, Clinical) */}
        <ModalityOverview />

        {/* 3. Clinical Feature Processing (7 Variables → 15-D Encoded Tensor) */}
        <ClinicalFeatureProcessing />

        {/* 4. Volumetric Image Preprocessing & QC Workflow */}
        <ImagePreprocessingWorkflow />

        {/* 5. Deep Learning Architecture (3 Subnetwork Branches) */}
        <DeepLearningArchitecture />

        {/* 6. Multimodal Late Fusion Strategy */}
        <MultimodalFusionSection />

        {/* 7. Trilateral Classification Methodology (CN · MCI · AD) */}
        <ClassificationOverview />

        {/* 8. 3D Grad-CAM Volumetric Visual Explainability */}
        <GradCAMExplanation />

        {/* 9. Exact Grouped Shapley Clinical Attribution */}
        <SHAPExplanation />

        {/* 10. Research Significance & Limitations */}
        <ResearchSignificance />
      </div>
    </AppLayout>
  );
}
