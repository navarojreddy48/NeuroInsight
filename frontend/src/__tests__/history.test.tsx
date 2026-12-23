import {render, screen, fireEvent, cleanup} from '@testing-library/react';
import {describe, it, expect, vi, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import HistoryHeader from '../components/history/HistoryHeader';
import HistoryStatistics from '../components/history/HistoryStatistics';
import HistoryDistribution from '../components/history/HistoryDistribution';
import HistoryFilters from '../components/history/HistoryFilters';
import HistoryTable from '../components/history/HistoryTable';
import HistoryPagination from '../components/history/HistoryPagination';
import HistoryEmptyState from '../components/history/HistoryEmptyState';
import HistorySkeleton from '../components/history/HistorySkeleton';
import type {Job} from '../types';

afterEach(() => {
  cleanup();
});

const mockJobs: Job[] = [
  {
    id: 'b38aadf3b5a94c3fbad4d6dc536af957',
    case_id: '041_S_6786',
    status: 'completed',
    stage: 'Completed',
    created: 1794210669,
    updated: 1794210673,
    error: null,
    predicted_class: 'MCI',
  },
  {
    id: '1f47157dd9cf407c9268ded4411f15d6',
    case_id: '041_S_6787',
    status: 'completed',
    stage: 'Completed',
    created: 1794206059,
    updated: 1794206061,
    error: null,
    predicted_class: 'CN',
  },
  {
    id: '3a8bb78923a14ff79203847291a82bc1',
    case_id: '041_S_6788',
    status: 'running',
    stage: 'Preprocessing T1 MRI volume',
    created: 1794212000,
    updated: 1794212010,
    error: null,
  },
  {
    id: '998cc78923a14ff79203847291a82bc9',
    case_id: '041_S_6789',
    status: 'failed',
    stage: 'Failed',
    created: 1794211000,
    updated: 1794211015,
    error: 'Scan corrupt or unreadable',
  },
];

describe('History Component Tests', () => {
  describe('HistoryHeader', () => {
    it('renders title, record count, and action links', () => {
      const onRefresh = vi.fn();
      render(
        <MemoryRouter>
          <HistoryHeader
            totalCount={4}
            completedCount={2}
            loading={false}
            onRefresh={onRefresh}
            lastUpdated={new Date('2026-11-10T05:00:00Z')}
          />
        </MemoryRouter>
      );

      expect(screen.getByText('Analysis History')).toBeDefined();
      expect(screen.getByText(/4 Records \(2 Completed\)/i)).toBeDefined();
      expect(screen.getByText('New Brain Analysis')).toBeDefined();

      const refreshBtn = screen.getByLabelText('Refresh analysis records');
      fireEvent.click(refreshBtn);
      expect(onRefresh).toHaveBeenCalledTimes(1);
    });
  });

  describe('HistoryStatistics', () => {
    it('renders all four KPI metrics truthfully', () => {
      render(
        <HistoryStatistics
          total={4}
          completed={2}
          processing={1}
          failed={1}
        />
      );

      expect(screen.getByText('Total Analyses')).toBeDefined();
      expect(screen.getByText('4')).toBeDefined();

      expect(screen.getByText('Completed Inferences')).toBeDefined();
      expect(screen.getByText('2')).toBeDefined();
      expect(screen.getByText('50% completion rate')).toBeDefined();

      expect(screen.getByText('Processing / In-Queue')).toBeDefined();
      const ones = screen.getAllByText('1');
      expect(ones.length).toBeGreaterThanOrEqual(2);

      expect(screen.getByText('Failed / Interrupted')).toBeDefined();
      expect(screen.getByText('1 Issues')).toBeDefined();
    });
  });

  describe('HistoryDistribution', () => {
    it('calculates and displays class distribution for completed records', () => {
      render(<HistoryDistribution jobs={mockJobs} />);

      expect(screen.getByText('Recorded Analyses Breakdown')).toBeDefined();
      expect(screen.getByText(/Local store metrics/i)).toBeDefined();

      // CN: 1 (50%), MCI: 1 (50%), AD: 0 (0%) among completed jobs
      expect(screen.getByText('CN (Normal)')).toBeDefined();
      expect(screen.getByText('MCI (Impaired)')).toBeDefined();
      expect(screen.getByText("AD (Alzheimer's)")).toBeDefined();
    });

    it('displays fallback state when there are no completed jobs', () => {
      render(<HistoryDistribution jobs={[]} />);
      expect(screen.getByText(/Awaiting completed analyses/i)).toBeDefined();
    });
  });

  describe('HistoryFilters', () => {
    it('renders search input, category, status, and date range filters', () => {
      const onSearchChange = vi.fn();
      const onCategoryChange = vi.fn();
      const onStatusChange = vi.fn();
      const onDateRangeChange = vi.fn();
      const onSortChange = vi.fn();
      const onResetFilters = vi.fn();

      render(
        <HistoryFilters
          searchQuery=""
          onSearchChange={onSearchChange}
          categoryFilter="all"
          onCategoryChange={onCategoryChange}
          statusFilter="all"
          onStatusChange={onStatusChange}
          dateRangeFilter="all"
          onDateRangeChange={onDateRangeChange}
          sortBy="newest"
          onSortChange={onSortChange}
          totalRecords={4}
          filteredCount={4}
          onResetFilters={onResetFilters}
        />
      );

      const searchInput = screen.getByPlaceholderText(/Search by Subject ID/i);
      fireEvent.change(searchInput, {target: {value: '6786'}});
      expect(onSearchChange).toHaveBeenCalledWith('6786');

      expect(screen.getByText(/Showing/i)).toBeDefined();
      expect(screen.getByText(/analyses/i)).toBeDefined();
    });

    it('shows clear filter button when filters are active', () => {
      const onReset = vi.fn();
      render(
        <HistoryFilters
          searchQuery="6786"
          onSearchChange={() => {}}
          categoryFilter="MCI"
          onCategoryChange={() => {}}
          statusFilter="completed"
          onStatusChange={() => {}}
          dateRangeFilter="all"
          onDateRangeChange={() => {}}
          sortBy="newest"
          onSortChange={() => {}}
          totalRecords={4}
          filteredCount={1}
          onResetFilters={onReset}
        />
      );

      const clearBtn = screen.getByText(/Clear \(3\)/i);
      expect(clearBtn).toBeDefined();
      fireEvent.click(clearBtn);
      expect(onReset).toHaveBeenCalledTimes(1);
    });
  });

  describe('HistoryTable', () => {
    it('renders records with Subject ID, Analysis ID, Modalities, and Badges', () => {
      const confidences = {
        'b38aadf3b5a94c3fbad4d6dc536af957': 0.4892,
      };

      render(
        <MemoryRouter>
          <HistoryTable
            jobs={mockJobs}
            confidences={confidences}
            loadingConfidences={false}
          />
        </MemoryRouter>
      );

      // Check Subject IDs
      expect(screen.getByText('041_S_6786')).toBeDefined();
      expect(screen.getByText('041_S_6787')).toBeDefined();
      expect(screen.getByText('041_S_6788')).toBeDefined();
      expect(screen.getByText('041_S_6789')).toBeDefined();

      // Check Confidence Score
      expect(screen.getByText('48.9%')).toBeDefined();

      // Check Status Badges
      expect(screen.getAllByText('Completed').length).toBe(2);
      expect(screen.getByText('Processing')).toBeDefined();
      expect(screen.getByText('Failed')).toBeDefined();

      // Check Links
      expect(screen.getAllByText('View Details').length).toBe(2);
      const progress = screen.getByRole('link', {name: /View Progress/});
      expect(progress.getAttribute('href')).toBe('/predictions/3a8bb78923a14ff79203847291a82bc1');
      expect(screen.getByRole('link', {name: /What Happened/})).toBeDefined();
    });
  });

  describe('HistoryPagination', () => {
    it('renders correct page numbers and handles page changes', () => {
      const onPageChange = vi.fn();
      const onPageSizeChange = vi.fn();

      render(
        <HistoryPagination
          currentPage={1}
          totalPages={3}
          pageSize={10}
          totalItems={25}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      );

      expect(screen.getByRole('button', {name: 'Page 1'})).toBeDefined();
      expect(screen.getByRole('button', {name: 'Page 2'})).toBeDefined();
      expect(screen.getByRole('button', {name: 'Page 3'})).toBeDefined();
      expect(screen.getByText(/Showing/i)).toBeDefined();
      expect(screen.getByText('25')).toBeDefined();

      const nextPageBtn = screen.getByLabelText('Next page');
      fireEvent.click(nextPageBtn);
      expect(onPageChange).toHaveBeenCalledWith(2);
    });
  });

  describe('HistoryEmptyState', () => {
    it('renders no-data empty state with link to /predict', () => {
      render(
        <MemoryRouter>
          <HistoryEmptyState type="no-data" />
        </MemoryRouter>
      );

      expect(screen.getByText('No Prediction Analyses Recorded')).toBeDefined();
      expect(screen.getByText('Run First Analysis')).toBeDefined();
    });

    it('renders no-match empty state with clear filters button', () => {
      const onReset = vi.fn();
      render(
        <HistoryEmptyState type="no-match" onResetFilters={onReset} />
      );

      expect(screen.getByText('No Records Match Filters')).toBeDefined();
      const resetBtn = screen.getByText('Clear All Filters');
      fireEvent.click(resetBtn);
      expect(onReset).toHaveBeenCalledTimes(1);
    });
  });

  describe('HistorySkeleton', () => {
    it('renders without crashing', () => {
      render(<HistorySkeleton />);
      expect(screen.getByLabelText('Loading analysis history')).toBeDefined();
    });
  });
});
