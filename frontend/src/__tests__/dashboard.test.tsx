import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import CohortDistributionChart from '../components/dashboard/CohortDistributionChart';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import ModelOverview from '../components/dashboard/ModelOverview';
import ModelPerformanceCard from '../components/dashboard/ModelPerformanceCard';
import MultimodalOverview from '../components/dashboard/MultimodalOverview';
import QuickActions from '../components/dashboard/QuickActions';
import StatisticsCards from '../components/dashboard/StatisticsCards';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import results from '../data/modelResults.json';
import * as api from '../services/api';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const OLD_MODEL = /14[.,]7|14\.8M|ResNet|calibrated|MNI|Pipeline (Active|Verified)/i;

describe('Dashboard', () => {
  it('describes the models that give the results, not the earlier network', () => {
    const {container} = render(
      <MemoryRouter>
        <WelcomeSection /><StatisticsCards /><CohortDistributionChart /><ModelPerformanceCard /><MultimodalOverview /><ModelOverview /><QuickActions />
      </MemoryRouter>
    );
    expect(container.textContent).not.toMatch(OLD_MODEL);
    expect(screen.getByText('Models in use')).toBeDefined();
    expect(screen.getByText('Model Results')).toBeDefined();
  });

  it('takes its accuracy figures from the study results', () => {
    const {container} = render(<StatisticsCards />);
    expect(container.textContent).toContain(`${results.main[0].accuracy.toFixed(1)}%`);
    expect(container.textContent).toContain(`${results.main[1].accuracy.toFixed(1)}%`);
  });

  it('does not say the model is running when the service is offline', async () => {
    vi.spyOn(api, 'fetchModelInfo').mockResolvedValue(null);
    render(<ModelOverview />);
    expect(await screen.findByText('Not running')).toBeDefined();
  });

  it('shows which part is not working', async () => {
    vi.spyOn(api, 'fetchHealth').mockResolvedValue({
      connected: true,
      health: {ready: true, message: '', pipeline_id: '', model_sha256: '', retention_hours: 24, raw_scan_preprocessing: false, regional_models: true, hybrid_network: true, database_connected: true},
    });
    render(<MemoryRouter><DashboardHeader onOpenMobile={() => {}} /></MemoryRouter>);
    fireEvent.click(await screen.findByRole('button', {name: /something is not working/i}));
    expect(screen.getByText('Scan processing').parentElement?.textContent).toContain('Not working');
    expect(screen.getByText('Deep-learning network').parentElement?.textContent).toMatch(/Working$/);
  });
});
