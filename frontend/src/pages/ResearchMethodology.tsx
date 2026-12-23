import AppLayout from '../layouts/AppLayout';
import ResearchHero from '../components/research-methodology/ResearchHero';
import ClassificationOverview from '../components/research-methodology/ClassificationOverview';
import RegionalExplanation from '../components/research-methodology/RegionalExplanation';
import NetworkDetails from '../components/research-methodology/NetworkDetails';
import ResearchSignificance from '../components/research-methodology/ResearchSignificance';
import SystemWorkflow from '../components/research-methodology/SystemWorkflow';
import ApproachTable from '../components/approach/ApproachTable';

export default function ResearchMethodology() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 1. Research Introduction Hero */}
        <ResearchHero />

        <ApproachTable />

        <SystemWorkflow />

        <RegionalExplanation />
        <NetworkDetails />
        <ClassificationOverview />
        <ResearchSignificance />
      </div>
    </AppLayout>
  );
}
