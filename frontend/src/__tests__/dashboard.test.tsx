import {render, screen} from '@testing-library/react';
import {describe, it, expect} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import StatisticsCards from '../components/dashboard/StatisticsCards';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import MultimodalOverview from '../components/dashboard/MultimodalOverview';
import ModelOverview from '../components/dashboard/ModelOverview';
import QuickActions from '../components/dashboard/QuickActions';

describe('Dashboard Component Unit Tests', () => {
  it('renders WelcomeSection with title and research cohort badge', () => {
    render(<WelcomeSection />);
    expect(screen.getByText('Clinical Research Dashboard')).toBeDefined();
    expect(screen.getByText(/300 Subjects · Research Cohort/i)).toBeDefined();
  });

  it('renders all four KPI Research Statistics Cards truthfully', () => {
    render(<StatisticsCards />);
    expect(screen.getByText('Total Research Subjects')).toBeDefined();
    expect(screen.getByText('T1 MRI Scans')).toBeDefined();
    expect(screen.getByText('18F-AV45 PET Scans')).toBeDefined();
    expect(screen.getByText('Prediction Classes')).toBeDefined();
    expect(screen.getByText('CN · MCI · AD')).toBeDefined();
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
});
