import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  Clock,
  Search,
  Filter,
  RefreshCw,
  ArrowUpRight,
  Activity,
  CheckCircle2,
  Calendar,
  ArrowRight
} from 'lucide-react';
import {useService} from '../context';
import {request} from '../services/api';
import type {Job} from '../types';
import {date} from '../utils';
import Notice from '../components/Notice';

export default function History() {
  const {connection} = useService();
  const [items, setItems] = useState<Job[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'CN' | 'MCI' | 'AD'>('ALL');

  useEffect(() => {
    setItems([]);
    if (!connection) return;
    const abort = new AbortController();
    setLoading(true);
    request<{items: Job[]}>(connection, '/api/predictions', abort.signal)
      .then(d => {
        setItems(d.items);
        setError('');
      })
      .catch(e => {
        if (!abort.signal.aborted) setError(e.message);
      })
      .finally(() => {
        if (!abort.signal.aborted) setLoading(false);
      });
    return () => abort.abort();
  }, [connection, refresh]);

  const filteredItems = items.filter(item => {
    const matchesSearch =
      item.case_id.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      selectedFilter === 'ALL' || item.predicted_class === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-[#F3F8FF] min-h-[calc(100vh-80px)] text-[#10264A] py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto space-y-6">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <Clock size={14} />
              <span>Audit &amp; Historical Records</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#0B2B55] tracking-tight">
              Analysis History
            </h1>
            <p className="text-sm text-[#64748B] max-w-2xl font-normal">
              Review prior multimodal brain analyses, verified model probabilities, and 3D Grad-CAM attributions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setRefresh(n => n + 1)}
              disabled={!connection || loading}
              className="inline-flex items-center gap-2 bg-white border border-[#CBDDF5] px-4 py-2.5 rounded-xl text-xs font-bold text-[#0B2B55] hover:bg-[#F0F7FF] transition-all shadow-sm"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin text-[#078BFF]' : ''} />
              <span>Refresh Records</span>
            </button>
            <Link
              to="/predict"
              className="inline-flex items-center gap-2 bg-[#078BFF] hover:bg-[#0670D1] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-[#078BFF]/20 transition-all"
            >
              <span>New Analysis</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-[#CBDDF5] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Subject ID or Run Hash..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl text-xs font-semibold text-[#0B2B55] outline-none focus:ring-2 focus:ring-[#078BFF]/30"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1">
              <Filter size={13} /> Filter:
            </span>
            {(['ALL', 'CN', 'MCI', 'AD'] as const).map(cls => (
              <button
                key={cls}
                onClick={() => setSelectedFilter(cls)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedFilter === cls
                    ? 'bg-[#0B2B55] text-white shadow-sm'
                    : 'bg-[#F3F8FF] text-[#64748B] hover:bg-[#E2EEFE]'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>

        {/* History Table Card */}
        <div className="bg-white rounded-2xl border border-[#CBDDF5] shadow-sm overflow-hidden">
          {error && <div className="p-4"><Notice tone="error">{error}</Notice></div>}

          {!connection ? (
            <div className="p-16 text-center space-y-3">
              <Activity size={36} className="mx-auto text-slate-400" />
              <h3 className="text-base font-bold text-[#0B2B55]">Connect your research service</h3>
              <p className="text-xs text-[#64748B] max-w-md mx-auto">
                Historical records are maintained locally on your workstation to protect subject privacy. Connect to your local endpoint to inspect records.
              </p>
              <Link to="/settings" className="inline-flex items-center gap-2 bg-[#0B2B55] text-white text-xs font-bold px-5 py-2.5 rounded-xl mt-2">
                <span>Connect Service</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="p-16 text-center space-y-3">
              <CheckCircle2 size={36} className="mx-auto text-emerald-500" />
              <h3 className="text-base font-bold text-[#0B2B55]">
                {items.length === 0 ? 'No Analyses Recorded' : 'No Matching Records'}
              </h3>
              <p className="text-xs text-[#64748B] max-w-md mx-auto">
                {items.length === 0
                  ? 'Run your first brain analysis with paired MRI/PET volumes and optional clinical data.'
                  : 'Try adjusting your search query or filter tags above.'}
              </p>
              {items.length === 0 && (
                <Link to="/predict" className="inline-flex items-center gap-2 bg-[#078BFF] text-white text-xs font-bold px-5 py-2.5 rounded-xl mt-2">
                  <span>Start Brain Analysis</span>
                  <ArrowUpRight size={14} />
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold border-b border-[#CBDDF5]">
                  <tr>
                    <th className="py-3.5 px-6">Subject Case ID</th>
                    <th className="py-3.5 px-5">Timestamp</th>
                    <th className="py-3.5 px-5">Input Modalities</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5">Predicted Stage</th>
                    <th className="py-3.5 px-6 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredItems.map(j => (
                    <tr key={j.id} className="hover:bg-[#F3F8FF]/60 transition-colors">
                      <td className="py-4 px-6 font-mono">
                        <div className="font-bold text-[#0B2B55] text-sm">{j.case_id}</div>
                        <span className="text-[10px] text-slate-400 font-normal">SHA: {j.id.slice(0, 14)}</span>
                      </td>
                      <td className="py-4 px-5 text-[#64748B] font-mono text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={13} className="text-slate-400" />
                          <span>{date(j.created)}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                          <span className="bg-[#E2EEFE] text-[#078BFF] px-2 py-0.5 rounded">MRI</span>
                          <span className="bg-[#F3E8FF] text-[#8B5CF6] px-2 py-0.5 rounded">PET</span>
                          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">Clinical</span>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                          j.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          j.status === 'running' ? 'bg-blue-50 text-blue-700 border border-blue-200 animate-pulse' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {j.status}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        {j.predicted_class ? (
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-extrabold ${
                            j.predicted_class === 'AD' ? 'bg-cyan-50 text-[#078BFF] border border-[#08D9F2]/40' :
                            j.predicted_class === 'MCI' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                            'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}>
                            <span className={`w-2 h-2 rounded-full ${
                              j.predicted_class === 'AD' ? 'bg-[#08D9F2]' :
                              j.predicted_class === 'MCI' ? 'bg-amber-500' : 'bg-emerald-500'
                            }`} />
                            <span>{j.predicted_class}</span>
                          </span>
                        ) : '—'}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          to={'/predictions/' + j.id}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#078BFF] hover:text-[#0B2B55] bg-[#F0F7FF] hover:bg-[#E2EEFE] px-3.5 py-1.5 rounded-xl border border-[#CBDDF5] transition-all"
                        >
                          <span>{j.status === 'completed' ? 'Inspect Results' : 'View Job'}</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
