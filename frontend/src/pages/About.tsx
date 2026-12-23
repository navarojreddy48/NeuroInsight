import {useEffect} from 'react';
import {Backdrop} from '../components/Shell';
import Navbar from '../components/Navbar';
import AboutHero from '../components/about/AboutHero';
import MissionSection from '../components/about/MissionSection';
import TechnologySection from '../components/about/TechnologySection';
import ArchitectureSection from '../components/ArchitectureSection';
import ImportancePanels from '../components/ImportancePanels';
import ClassificationSection from '../components/ClassificationSection';
import WorkflowSection from '../components/WorkflowSection';
import ProblemSolutionSection from '../components/ProblemSolutionSection';
import AboutCTA from '../components/about/AboutCTA';
import Footer from '../components/Footer';

export default function About() {
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Backdrop />
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <MissionSection />
        <ProblemSolutionSection />
        <TechnologySection />
        <ArchitectureSection />
        <ImportancePanels />
        <ClassificationSection signs />
        <WorkflowSection />
        <AboutCTA />
      </main>
      <Footer />
    </div>
  );
}
