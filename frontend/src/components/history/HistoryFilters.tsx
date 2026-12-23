import {Search, Filter, X, RotateCcw, ArrowUpDown} from 'lucide-react';
import type {TargetClass} from '../../types';

export type CategoryFilter = 'all' | TargetClass;
export type StatusFilter = 'all' | 'completed' | 'running' | 'failed';
export type DateRangeFilter = 'all' | 'hour' | '6hours';
export type SortOption = 'newest' | 'oldest' | 'case_id';

interface HistoryFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryFilter: CategoryFilter;
  onCategoryChange: (cat: CategoryFilter) => void;
  statusFilter: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  dateRangeFilter: DateRangeFilter;
  onDateRangeChange: (range: DateRangeFilter) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalRecords: number;
  filteredCount: number;
  onResetFilters: () => void;
}

export default function HistoryFilters({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  dateRangeFilter,
  onDateRangeChange,
  sortBy,
  onSortChange,
  totalRecords,
  filteredCount,
  onResetFilters,
}: HistoryFiltersProps) {
  const isFiltered =
    searchQuery.trim() !== '' ||
    categoryFilter !== 'all' ||
    statusFilter !== 'all' ||
    dateRangeFilter !== 'all';

  const activeFilterCount =
    (searchQuery.trim() !== '' ? 1 : 0) +
    (categoryFilter !== 'all' ? 1 : 0) +
    (statusFilter !== 'all' ? 1 : 0) +
    (dateRangeFilter !== 'all' ? 1 : 0);

  return (
    <div className="glass p-5 space-y-4">
      {/* Top Row: Search Input + Sorting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by Subject ID (e.g. DEMO_0001) or Analysis ID..."
            className="input text-[0.9375rem] w-full pl-10 pr-9 py-2.5"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-3 hover:text-ink-2 p-0.5 rounded-full hover:bg-ink/10"
              title="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-[0.8125rem] text-ink-3 font-semibold">
            <ArrowUpDown size={13} className="text-ink-3" />
            <span className="hidden sm:inline">Sort:</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="input !w-auto text-[0.9375rem] py-2.5 pl-3 pr-8 cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="case_id">Subject ID (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Bottom Row: Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 text-[0.8125rem] font-semibold text-ink-3 mr-1">
            <Filter size={13} className="text-ink-3" />
            <span>Filters:</span>
          </div>

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value as CategoryFilter)}
            className="input !w-auto text-[0.9375rem] py-1.5 px-3 cursor-pointer"
          >
            <option value="all">All Classifications</option>
            <option value="CN">CN – Cognitively Normal</option>
            <option value="MCI">MCI – Mild Impairment</option>
            <option value="AD">AD – Alzheimer's Disease</option>
          </select>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
            className="input !w-auto text-[0.9375rem] py-1.5 px-3 cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Completed Only</option>
            <option value="running">Processing / Queued</option>
            <option value="failed">Failed / Interrupted</option>
          </select>

          {/* Date Range Dropdown */}
          <select
            value={dateRangeFilter}
            onChange={(e) => onDateRangeChange(e.target.value as DateRangeFilter)}
            className="input !w-auto text-[0.9375rem] py-1.5 px-3 cursor-pointer"
          >
            <option value="all">Any time</option>
            <option value="hour">Last hour</option>
            <option value="6hours">Last 6 hours</option>
          </select>

          {/* Reset Filters CTA if filtered */}
          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-[0.8125rem] font-semibold transition-colors"
            >
              <RotateCcw size={12} />
              <span>Clear ({activeFilterCount})</span>
            </button>
          )}
        </div>

        {/* Result Count Indicator */}
        <div className="text-[0.8125rem] font-medium text-ink-3">
          Showing <span className="font-semibold text-ink">{filteredCount}</span> of{' '}
          <span className="font-semibold text-ink">{totalRecords}</span> analyses
        </div>
      </div>
    </div>
  );
}
