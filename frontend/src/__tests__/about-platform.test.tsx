import {render, screen, cleanup} from '@testing-library/react';
import {describe, it, expect, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import AboutPlatform from '../pages/AboutPlatform';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';

describe('About Platform (signed-in workspace)', () => {
  afterEach(() => cleanup());

  it('renders inside the dashboard layout, not the landing site', () => {
    const {container} = render(<MemoryRouter><AboutPlatform /></MemoryRouter>);
    expect(screen.getByText('About the platform')).toBeDefined();
    expect(screen.getByText('Analysis pipeline')).toBeDefined();
    expect(container.textContent).not.toMatch(/Project team|Related work/i);
    expect(container.textContent).not.toMatch(/ieee|paper/i);
    expect(container.textContent).not.toMatch(/Get Started/);   // landing-site call to action
  });

  it('is where the sidebar link goes', () => {
    render(<MemoryRouter><DashboardSidebar mobileOpen={false} onCloseMobile={() => {}} /></MemoryRouter>);
    expect(screen.getByRole('link', {name: /About Platform/i}).getAttribute('href')).toBe('/about-platform');
  });
});
