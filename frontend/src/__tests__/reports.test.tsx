import {render, screen, fireEvent, cleanup, waitFor} from '@testing-library/react';
import {describe, it, expect, vi, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import ReportCaseSelector from '../components/reports/ReportCaseSelector';
import ReportDossier from '../components/reports/ReportDossier';
import Reports from '../pages/Reports';
import * as api from '../services/api';
import type {Job} from '../types';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const mockJobs: Job[] = [
  {
    id: 'dc390921311042c0bc614b4e915662dc',
    case_id: 'DEMO_0001',
    status: 'completed',
    stage: 'Completed',
    created: 1794210669,
    updated: 1794210673,
    error: null,
    predicted_class: 'MCI',
  },
  {
    id: '1f47157dd9cf407c9268ded4411f15d6',
    case_id: 'DEMO_0002',
    status: 'completed',
    stage: 'Completed',
    created: 1794206059,
    updated: 1794206061,
    error: null,
    predicted_class: 'CN',
  },
];

describe('Clinical & Research Reports Unit Tests', () => {
  it('renders ReportCaseSelector with completed cases and allows selection', () => {
    const onSelect = vi.fn();
    render(
      <ReportCaseSelector
        cases={mockJobs}
        selectedId={mockJobs[0].id}
        onSelectCase={onSelect}
      />
    );

    expect(screen.getByText('Subject Cases')).toBeDefined();
    expect(screen.getByText('DEMO_0001')).toBeDefined();
    expect(screen.getByText('DEMO_0002')).toBeDefined();

    // Filter search
    const searchInput = screen.getByPlaceholderText('Filter case ID or job hash...');
    fireEvent.change(searchInput, {target: {value: '0002'}});
    expect(screen.queryByText('DEMO_0001')).toBeNull();
    expect(screen.getByText('DEMO_0002')).toBeDefined();

    // Click selection
    fireEvent.click(screen.getByText('DEMO_0002'));
    expect(onSelect).toHaveBeenCalledWith(mockJobs[1]);
  });

  it('renders ReportDossier with full diagnostic consensus, metrics, and print button', () => {
    vi.spyOn(api, 'fetchSliceBlobUrl').mockResolvedValue('blob:http://localhost/mock-slice');

    render(
      <MemoryRouter>
        <ReportDossier job={mockJobs[0]} />
      </MemoryRouter>
    );

    expect(screen.getByText('Analysis report')).toBeDefined();
    expect(screen.getByText('DEMO_0001')).toBeDefined();
    expect(screen.getByText('Mild Cognitive Impairment (MCI)')).toBeDefined();
    expect(screen.getByText('Print / PDF')).toBeDefined();
    expect(screen.getByText('Full Prediction View')).toBeDefined();
    expect(screen.getByText(/From a previous version of NeuroInsight/)).toBeDefined();
  });

  it('renders Reports page and loads cases from API', async () => {
    vi.spyOn(api, 'fetchPredictions').mockResolvedValue({items: mockJobs});
    vi.spyOn(api, 'fetchSliceBlobUrl').mockResolvedValue('blob:http://localhost/mock-slice');

    render(
      <MemoryRouter initialEntries={['/reports']}>
        <Reports />
      </MemoryRouter>
    );

    expect(screen.getByText('Clinical & Research Reports')).toBeDefined();

    await waitFor(() => {
      expect(screen.getAllByText('DEMO_0001').length).toBeGreaterThan(0);
    });
  });
});
