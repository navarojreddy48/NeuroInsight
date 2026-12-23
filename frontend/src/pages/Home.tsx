import {useEffect, useState} from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import StatisticsSection from '../components/StatisticsSection';
import AboutSection from '../components/AboutSection';
import ProblemSolutionSection from '../components/ProblemSolutionSection';
import FeaturesSection from '../components/FeaturesSection';
import ArchitectureSection from '../components/ArchitectureSection';
import ImportancePanels from '../components/ImportancePanels';
import ClassificationSection from '../components/ClassificationSection';
import WorkflowSection from '../components/WorkflowSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', 'about', 'features', 'architecture', 'explainability', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#06152F] text-[#10264A] flex flex-col font-sans selection:bg-[#08D9F2] selection:text-[#06152F]">
      {/* 1. Sticky Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Research Statistics Ribbon */}
        <StatisticsSection />

        {/* 4. About NeuroInsight Section */}
        <AboutSection />

        {/* 4b. Problem and solution */}
        <ProblemSolutionSection />

        {/* 5. Platform Features Section */}
        <FeaturesSection />

        {/* 6. Multimodal AI Architecture Section */}
        <ArchitectureSection />

        {/* 7. Explainable AI Section */}
        <ImportancePanels />

        {/* 8. Disease Classification Section */}
        <ClassificationSection />

        {/* 9. How It Works Section */}
        <WorkflowSection />

        {/* 10. Call-to-Action Section */}
        <CTASection />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}

