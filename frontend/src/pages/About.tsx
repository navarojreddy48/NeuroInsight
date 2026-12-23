import {useEffect} from 'react';
import Navbar from '../components/Navbar';
import AboutHero from '../components/about/AboutHero';
import MissionSection from '../components/about/MissionSection';
import PlatformOverview from '../components/about/PlatformOverview';
import TechnologySection from '../components/about/TechnologySection';
import ArchitectureSection from '../components/ArchitectureSection';
import ImportancePanels from '../components/ImportancePanels';
import ClassificationSection from '../components/about/ClassificationSection';
import ResearchCohortSection from '../components/about/ResearchCohortSection';
import WorkflowSection from '../components/WorkflowSection';
import ProblemSolutionSection from '../components/ProblemSolutionSection';
import ResearchTeamSection from '../components/about/ResearchTeamSection';
import RelatedWorkSection from '../components/about/RelatedWorkSection';
import AboutCTA from '../components/about/AboutCTA';
import Footer from '../components/Footer';

export default function About() {
  useEffect(() => {
    // Scroll to top on page mount
    window.scrollTo({top: 0, behavior: 'instant'});
  }, []);

  return (
    <div className="min-h-screen bg-[#06152F] text-[#10264A] flex flex-col font-sans selection:bg-[#08D9F2] selection:text-[#06152F]">
      {/* 1. Sticky Navigation Bar with active state 'about' */}
      <Navbar activeSection="about" />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <AboutHero />

        {/* 3. Our Mission Section */}
        <MissionSection />

        {/* 3b. The project: title, team, institution */}
        <ResearchTeamSection />

        {/* 3c. Problem and solution */}
        <ProblemSolutionSection />

        {/* 4. Platform Overview Section */}
        <PlatformOverview />

        {/* 5. Technology and Features Section */}
        <TechnologySection />

        {/* 6. Multimodal AI Architecture Section */}
        <ArchitectureSection />

        {/* 7. Explainable AI Section */}
        <ImportancePanels />

        {/* 8. Disease Classification Section */}
        <ClassificationSection />

        {/* 9. Research Cohort Section */}
        <ResearchCohortSection />

        {/* 10. How It Works Workflow Section */}
        <WorkflowSection />

        {/* 10b. Literature survey */}
        <RelatedWorkSection />

        {/* 11. Call-to-Action Section */}
        <AboutCTA />
      </main>

      {/* 12. Institutional Research Footer */}
      <Footer />
    </div>
  );
}

