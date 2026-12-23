import {useState, useEffect, useMemo, useCallback} from 'react';
import {AlertCircle, RefreshCw} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import HistoryHeader from '../components/history/HistoryHeader';
import HistoryStatistics from '../components/history/HistoryStatistics';
import HistoryDistribution from '../components/history/HistoryDistribution';
import HistoryFilters, {
  type CategoryFilter,
  type StatusFilter,
  type DateRangeFilter,
  type SortOption,
} from '../components/history/HistoryFilters';
import HistoryTable from '../components/history/HistoryTable';
import HistoryPagination from '../components/history/HistoryPagination';
import HistoryEmptyState from '../components/history/HistoryEmptyState';
import HistorySkeleton from '../components/history/HistorySkeleton';
import {fetchPredictions, fetchPrediction} from '../services/api';
import type {Job} from '../types';

export default function History() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [keepHours, setKeepHours] = useState<number>();

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [dateRangeFilter, setDateRangeFilter] = useState<DateRangeFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Confidence scores cache: jobId -> probability number
  const [confidences, setConfidences] = useState<Record<string, number | null>>({});
  const [loadingConfidences, setLoadingConfidences] = useState(false);

  // 1. Fetch prediction jobs
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchPredictions();
      if (result.error) {
        setError(result.error);
        setJobs([]);
      } else {
        setJobs(result.items || []);
        setKeepHours(result.retention_hours);
        setLastUpdated(new Date());

        // Prepopulate confidences if result is already attached
        const initialConfidences: Record<string, number | null> = {};
        for (const j of result.items || []) {
          if (j.result?.probabilities && j.predicted_class) {
            initialConfidences[j.id] = j.result.probabilities[j.predicted_class] ?? null;
          }
        }
        if (Object.keys(initialConfidences).length > 0) {
          setConfidences((prev) => ({...prev, ...initialConfidences}));
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to retrieve analysis records.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
    loadData();
  }, [loadData]);

  // While an analysis is running, keep the list current without the loading screen.
  const anyActive = jobs.some((j) => j.status === 'running' || j.status === 'queued');
  useEffect(() => {
    if (!anyActive) return;
    const timer = setInterval(async () => {
      const result = await fetchPredictions().catch(() => null);
      if (result && !result.error) {
        setJobs(result.items || []);
        setKeepHours(result.retention_hours);
        setLastUpdated(new Date());
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [anyActive]);

  // Derived high-level counts
  const totalCount = jobs.length;
  const completedCount = jobs.filter((j) => j.status === 'completed').length;
  const processingCount = jobs.filter((j) => j.status === 'running' || j.status === 'queued').length;
  const failedCount = jobs.filter((j) => j.status === 'failed' || j.status === 'interrupted').length;

  // 2. Filter & Sort records
  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // Search query (matches case_id or id)
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (j) => j.case_id.toLowerCase().includes(q) || j.id.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter((j) => j.predicted_class === categoryFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'completed') {
        result = result.filter((j) => j.status === 'completed');
      } else if (statusFilter === 'running') {
        result = result.filter((j) => j.status === 'running' || j.status === 'queued');
      } else if (statusFilter === 'failed') {
        result = result.filter((j) => j.status === 'failed' || j.status === 'interrupted');
      }
    }

    // Date range filter
    if (dateRangeFilter !== 'all') {
      const now = Date.now() / 1000; // in seconds
      let cutoffSeconds = 0;
      if (dateRangeFilter === 'hour') {
        cutoffSeconds = 3600;
      } else if (dateRangeFilter === '6hours') {
        cutoffSeconds = 6 * 3600;
      }
      result = result.filter((j) => {
        const itemTime = j.created < 1e11 ? j.created : j.created / 1000;
        return now - itemTime <= cutoffSeconds;
      });
    }

    // Sort order
    result.sort((a, b) => {
      if (sortBy === 'newest') {
        return (b.created || 0) - (a.created || 0);
      }
      if (sortBy === 'oldest') {
        return (a.created || 0) - (b.created || 0);
      }
      if (sortBy === 'case_id') {
        return a.case_id.localeCompare(b.case_id);
      }
      return 0;
    });

    return result;
  }, [jobs, searchQuery, categoryFilter, statusFilter, dateRangeFilter, sortBy]);

  // 3. Paginate
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / pageSize));
  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredJobs.slice(start, start + pageSize);
  }, [filteredJobs, currentPage, pageSize]);

  // Reset to page 1 if current page exceeds total pages
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setStatusFilter('all');
    setDateRangeFilter('all');
    setSortBy('newest');
    setCurrentPage(1);
  };

  // 4. Asynchronously fetch confidence for visible completed jobs if not already loaded
  useEffect(() => {
    const missingConfidenceJobs = paginatedJobs.filter(
      (j) => j.status === 'completed' && j.predicted_class && confidences[j.id] === undefined
    );

    if (missingConfidenceJobs.length === 0) return;

    let isMounted = true;
    setLoadingConfidences(true);

    Promise.all(
      missingConfidenceJobs.map(async (job) => {
        try {
          const detail = await fetchPrediction(job.id);
          const prob =
            detail.result?.probabilities && detail.predicted_class
              ? detail.result.probabilities[detail.predicted_class]
              : null;
          return {id: job.id, prob};
        } catch {
          return {id: job.id, prob: null};
        }
      })
    ).then((results) => {
      if (!isMounted) return;
      setConfidences((prev) => {
        const next = {...prev};
        for (const r of results) {
          next[r.id] = r.prob;
        }
        return next;
      });
      setLoadingConfidences(false);
    });

    return () => {
      isMounted = false;
    };
  }, [paginatedJobs, confidences]);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* 1. Page Header */}
        <HistoryHeader
          totalCount={totalCount}
          completedCount={completedCount}
          loading={loading}
          onRefresh={loadData}
          lastUpdated={lastUpdated}
          keepHours={keepHours}
        />

        {/* 2. Loading Skeleton */}
        {loading ? (
          <HistorySkeleton />
        ) : error ? (
          /* Error State */
          <div className="glass p-8 border-rose-200 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-500">
              <AlertCircle size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-ink">
                Unable to Load Analysis Repository
              </h3>
              <p className="text-[0.8125rem] text-ink-3 max-w-md mx-auto">
                {error}
              </p>
            </div>
            <button
              onClick={loadData}
              className="btn btn-primary"
            >
              <RefreshCw size={13} />
              <span>Retry Connection</span>
            </button>
          </div>
        ) : (
          <>
            {/* 3. Metric KPI Statistics Cards */}
            <HistoryStatistics
              total={totalCount}
              completed={completedCount}
              processing={processingCount}
              failed={failedCount}
            />

            {/* 4. Compact Diagnostic Distribution Bar */}
            {totalCount > 0 && <HistoryDistribution jobs={jobs} />}

            {/* 5. Filter & Search Controls */}
            {totalCount > 0 && (
              <HistoryFilters
                searchQuery={searchQuery}
                onSearchChange={(q) => {
                  setSearchQuery(q);
                  setCurrentPage(1);
                }}
                categoryFilter={categoryFilter}
                onCategoryChange={(c) => {
                  setCategoryFilter(c);
                  setCurrentPage(1);
                }}
                statusFilter={statusFilter}
                onStatusChange={(s) => {
                  setStatusFilter(s);
                  setCurrentPage(1);
                }}
                dateRangeFilter={dateRangeFilter}
                onDateRangeChange={(d) => {
                  setDateRangeFilter(d);
                  setCurrentPage(1);
                }}
                sortBy={sortBy}
                onSortChange={setSortBy}
                totalRecords={totalCount}
                filteredCount={filteredJobs.length}
                onResetFilters={handleResetFilters}
              />
            )}

            {/* 6. Content Section: Table vs Empty State */}
            {totalCount === 0 ? (
              <HistoryEmptyState type="no-data" />
            ) : filteredJobs.length === 0 ? (
              <HistoryEmptyState
                type="no-match"
                onResetFilters={handleResetFilters}
              />
            ) : (
              <div className="space-y-4">
                <HistoryTable
                  jobs={paginatedJobs}
                  confidences={confidences}
                  loadingConfidences={loadingConfidences}
                />
                <HistoryPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  totalItems={filteredJobs.length}
                  onPageChange={setCurrentPage}
                  onPageSizeChange={setPageSize}
                />
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}
