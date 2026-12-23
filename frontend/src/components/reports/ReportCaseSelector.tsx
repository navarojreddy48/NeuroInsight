import {useState, useMemo} from 'react';
import {Search, ChevronRight} from 'lucide-react';
import type {Job} from '../../types';

interface ReportCaseSelectorProps {
  cases: Job[];
  selectedId: string | null;
  onSelectCase: (job: Job) => void;
}

export default function ReportCaseSelector({
  cases,
  selectedId,
  onSelectCase,
}: ReportCaseSelectorProps) {
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState<string>('all');

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchSearch =
        c.case_id.toLowerCase().includes(search.toLowerCase()) ||
        c.id.toLowerCase().includes(search.toLowerCase());
      const matchClass =
        filterClass === 'all' ||
        (filterClass === 'completed' && c.status === 'completed') ||
        c.predicted_class === filterClass;
      return matchSearch && matchClass;
    });
  }, [cases, search, filterClass]);

  const formatDate = (epoch?: number) => {
    if (!epoch) return 'N/A';
    return new Date(epoch * 1000).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="glass p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-ink tracking-tight">Subject Cases</h3>
          <p className="text-[0.8125rem] text-ink-3">Available analysis records ({cases.length})</p>
        </div>
        <span className="text-[0.8125rem] font-mono font-semibold px-2 py-0.5 rounded bg-accent/8 text-accent border border-accent/25">
          PostgreSQL Synced
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter case ID or job hash..."
          className="input text-[0.9375rem] w-full pl-9 pr-3 py-2"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 text-[0.8125rem]">
        {['all', 'CN', 'MCI', 'AD'].map((cls) => (
          <button
            key={cls}
            type="button"
            onClick={() => setFilterClass(cls)}
            className={`px-2.5 py-0.5 rounded-lg font-semibold transition-all cursor-pointer ${
              filterClass === cls
                ? 'bg-accent text-white'
                : 'bg-ink/6 text-ink-2 hover:bg-ink/10'
            }`}
          >
            {cls === 'all' ? 'All Classes' : cls}
          </button>
        ))}
      </div>

      {/* Case List */}
      <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
        {filteredCases.length === 0 ? (
          <div className="py-8 text-center text-[0.8125rem] text-ink-3">
            No matching cases found
          </div>
        ) : (
          filteredCases.map((item) => {
            const isSelected = selectedId === item.id;
            const pred = item.predicted_class || 'PENDING';

            const badgeColor =
              pred === 'CN'
                ? 'bg-cn/8 text-cn border-cn/25'
                : pred === 'MCI'
                ? 'bg-mci/8 text-mci border-mci/25'
                : pred === 'AD'
                ? 'bg-ad/8 text-ad border-ad/25'
                : 'bg-ink/6 text-ink-2 border-line';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCase(item)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'border-accent bg-white/45'
                    : 'border-line bg-white hover:bg-white/45 hover:border-line'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[0.8125rem] text-ink font-mono truncate">
                      {item.case_id}
                    </span>
                    <span
                      className={`text-[0.8125rem] font-semibold px-1.5 py-0.5 rounded border ${badgeColor}`}
                    >
                      {pred}
                    </span>
                  </div>
                  <div className="text-[0.8125rem] text-ink-3 font-mono truncate">
                    {formatDate(item.created)}
                  </div>
                </div>

                <ChevronRight
                  size={15}
                  className={`shrink-0 transition-transform ${
                    isSelected ? 'text-accent translate-x-0.5' : 'text-slate-300'
                  }`}
                />
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
