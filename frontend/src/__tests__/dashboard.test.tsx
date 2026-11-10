import {render, screen} from '@testing-library/react';
import {describe, it, expect} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import StatisticsCards from '../components/dashboard/StatisticsCards';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import MultimodalOverview from '../components/dashboard/MultimodalOverview';
import ModelOverview from '../components/dashboard/ModelOverview';
import QuickActions from '../components/dashboard/QuickActions';
import CohortDistributionChart from '../components/dashboard/CohortDistributionChart';
import ModelPerformanceCard from '../components/dashboard/ModelPerformanceCard';

describe('Dashboard Component Unit Tests', () => {
  it('renders WelcomeSection with title and pipeline active badge', () => {
    const {container} = render(<WelcomeSection />);
    expect(screen.getByText('Clinical Research Dashboard')).toBeDefined();
    expect(screen.getByText('Multimodal Pipeline Active')).toBeDefined();
    expect(container.textContent).not.toContain('300 Subjects');
  });

  it('renders all four operational KPI Cards without unsupported population claims', () => {
    const {container} = render(<StatisticsCards />);
    expect(screen.getByText('Multimodal Analysis')).toBeDefined();
    expect(screen.getByText('MRI Morphometry')).toBeDefined();
    expect(screen.getByText('PET Tracer Kinetics')).toBeDefined();
    expect(screen.getByText('Classification Target')).toBeDefined();
    expect(screen.getByText('CN · MCI · AD Consensus')).toBeDefined();
    expect(container.textContent).not.toContain('300');
  });

  it('renders MultimodalOverview with MRI, PET, and Clinical Data', () => {
    render(<MultimodalOverview />);
    expect(screen.getByText('T1-weighted MRI')).toBeDefined();
    expect(screen.getByText('18F-AV45 Amyloid PET')).toBeDefined();
    expect(screen.getByText('Clinical Information')).toBeDefined();
    expect(screen.getByText('Multimodal AI Integration')).toBeDefined();
  });

  it('renders ModelOverview with architecture details', () => {
    render(<ModelOverview />);
    expect(screen.getByText('AI Model Overview')).toBeDefined();
    expect(screen.getByText('Audited Parameters:')).toBeDefined();
  });

  it('renders QuickActions shortcuts', () => {
    render(
      <MemoryRouter>
        <QuickActions />
      </MemoryRouter>
    );
    expect(screen.getByText('New Brain Analysis')).toBeDefined();
    expect(screen.getByText('View Analysis History')).toBeDefined();
    expect(screen.getByText('Research Methodology')).toBeDefined();
  });

  it('renders CohortDistributionChart as Multimodal Analysis Workflow without subject count claims', () => {
    const {container} = render(<CohortDistributionChart />);
    expect(screen.getByText('Multimodal Analysis Workflow')).toBeDefined();
    expect(screen.getByText('Multimodal Data Ingestion')).toBeDefined();
    expect(screen.getByText('Consensus Synthesis & XAI')).toBeDefined();
    expect(container.textContent).not.toContain('300');
    expect(container.textContent).not.toContain('N = 300');
  });

  it('renders ModelPerformanceCard as Inference Specifications without accuracy claims', () => {
    const {container} = render(<ModelPerformanceCard />);
    expect(screen.getByText('AI Inference Specifications')).toBeDefined();
    expect(screen.getByText('Audited Architecture')).toBeDefined();
    expect(screen.getByText(/Ensemble Architecture/i)).toBeDefined();
    expect(container.textContent).not.toMatch(/81\.7%|86\.6%|81\.4%|80\.8%|accuracy|N = 82/i);
  });
});
