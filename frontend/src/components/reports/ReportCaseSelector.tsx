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
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-5 shadow-xs space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-[#0B2B55] tracking-tight">Subject Cases</h3>
          <p className="text-[11px] text-slate-500">Available analysis records ({cases.length})</p>
        </div>
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-[#078BFF] border border-blue-200">
          PostgreSQL Synced
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter case ID or job hash..."
          className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#078BFF] focus:bg-white transition-all text-[#142B4E]"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 text-[11px]">
        {['all', 'CN', 'MCI', 'AD'].map((cls) => (
          <button
            key={cls}
            type="button"
            onClick={() => setFilterClass(cls)}
            className={`px-2.5 py-0.5 rounded-lg font-bold transition-all cursor-pointer ${
              filterClass === cls
                ? 'bg-[#0B2B55] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cls === 'all' ? 'All Classes' : cls}
          </button>
        ))}
      </div>

      {/* Case List */}
      <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
        {filteredCases.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No matching cases found
          </div>
        ) : (
          filteredCases.map((item) => {
            const isSelected = selectedId === item.id;
            const pred = item.predicted_class || 'PENDING';

            const badgeColor =
              pred === 'CN'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : pred === 'MCI'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : pred === 'AD'
                ? 'bg-purple-50 text-purple-700 border-purple-200'
                : 'bg-slate-100 text-slate-600 border-slate-200';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCase(item)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'border-[#078BFF] bg-[#F0F7FF] shadow-xs'
                    : 'border-slate-200 bg-white hover:bg-slate-50/80 hover:border-slate-300'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-xs text-[#0B2B55] font-mono truncate">
                      {item.case_id}
                    </span>
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border uppercase ${badgeColor}`}
                    >
                      {pred}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono truncate">
                    {formatDate(item.created)}
                  </div>
                </div>

                <ChevronRight
                  size={15}
                  className={`shrink-0 transition-transform ${
                    isSelected ? 'text-[#078BFF] translate-x-0.5' : 'text-slate-300'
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
