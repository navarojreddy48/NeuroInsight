import {Backdrop} from '../components/Shell';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import StatisticsSection from '../components/StatisticsSection';
import ProblemSolutionSection from '../components/ProblemSolutionSection';
import FeaturesSection from '../components/FeaturesSection';
import ArchitectureSection from '../components/ArchitectureSection';
import ImportancePanels from '../components/ImportancePanels';
import ClassificationSection from '../components/ClassificationSection';
import WorkflowSection from '../components/WorkflowSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Backdrop />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatisticsSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <ArchitectureSection />
        <ImportancePanels />
        <ClassificationSection />
        <WorkflowSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
