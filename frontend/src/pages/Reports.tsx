import {useEffect, useState} from 'react';
import {useSearchParams, Link} from 'react-router-dom';
import {FileText, Activity, AlertCircle, ArrowUpRight, RotateCcw, CheckCircle2} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import ReportCaseSelector from '../components/reports/ReportCaseSelector';
import ReportDossier from '../components/reports/ReportDossier';
import {fetchPrediction, fetchPredictions} from '../services/api';
import type {Job} from '../types';

export default function Reports() {
  const [searchParams] = useSearchParams();
  const caseQuery = searchParams.get('case') || searchParams.get('id');

  const [cases, setCases] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCases = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchPredictions();
      if (response.error) {
        setError(response.error);
      } else {
        const items = response.items || [];
        setCases(items);

        // Auto-select case if query param matches, else select first completed case
        if (caseQuery) {
          const match = items.find(
            (c) => c.case_id.toLowerCase() === caseQuery.toLowerCase() || c.id === caseQuery
          );
          if (match) {
            setSelectedJob(match);
            return;
          }
        }

        // Default to first completed or first item
        const defaultCase = items.find((c) => c.status === 'completed') || items[0] || null;
        setSelectedJob(defaultCase);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to PostgreSQL prediction database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCases();
  }, []);

  // The case list carries no results, so load the full record for the open case.
  useEffect(() => {
    if (!selectedJob || selectedJob.result || selectedJob.status !== 'completed') return;
    let active = true;
    fetchPrediction(selectedJob.id)
      .then((full) => {
        if (active && full) setSelectedJob(full);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedJob]);

  return (
    <AppLayout>
      <div className="space-y-6">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200/60">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider mb-1">
              <FileText size={15} />
              <span>Multidisciplinary Neurology Summaries</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B55] tracking-tight">
              Clinical &amp; Research Reports
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1 max-w-3xl leading-relaxed">
              Review, inspect, and export comprehensive diagnostic case reports pairing genuine multimodal MRI/PET imaging findings with explainable AI feature attributions.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 print:hidden">
            <button
              type="button"
              onClick={loadCases}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#0B2B55] bg-white border border-[#CBDDF5] hover:bg-[#F3F8FF] hover:border-[#078BFF] transition-all shadow-xs cursor-pointer"
            >
              <RotateCcw size={13} className={loading ? 'animate-spin text-[#078BFF]' : 'text-slate-500'} />
              <span>Refresh Records</span>
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-[#DFE9F5] p-16 text-center space-y-3 shadow-xs">
            <Activity size={36} className="mx-auto text-[#078BFF] animate-pulse" />
            <h3 className="text-base font-bold text-[#0B2B55]">Loading Clinical Case Records...</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Connecting to PostgreSQL database to retrieve previous multimodal AI brain analysis reports.
            </p>
          </div>
        ) : error ? (
          /* Error State */
          <div className="bg-white rounded-2xl border border-rose-200 p-12 text-center space-y-3 shadow-xs">
            <AlertCircle size={36} className="mx-auto text-rose-500" />
            <h3 className="text-base font-bold text-[#0B2B55]">Unable to Load Case Records</h3>
            <p className="text-xs text-rose-600 max-w-md mx-auto">{error}</p>
            <button
              type="button"
              onClick={loadCases}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0B2B55] text-white hover:bg-[#078BFF] transition-colors"
            >
              Retry Connection
            </button>
          </div>
        ) : cases.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-2xl border border-[#DFE9F5] p-16 text-center space-y-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#078BFF] flex items-center justify-center mx-auto">
              <CheckCircle2 size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0B2B55]">No Cases Available to Generate Report</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                Run a paired brain analysis in the prediction workspace to generate comprehensive diagnostic dossiers.
              </p>
            </div>
            <Link
              to="/predict"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#078BFF] hover:bg-[#0677DC] transition-all shadow-xs"
            >
              <span>Launch Brain Analysis</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        ) : (
          /* Two Column Layout: Left Selector (4 cols) | Right Dossier (8 cols) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Case Selector (Hidden on Print) */}
            <div className="lg:col-span-4 print:hidden">
              <ReportCaseSelector
                cases={cases}
                selectedId={selectedJob?.id || null}
                onSelectCase={(job) => setSelectedJob(job)}
              />
            </div>

            {/* Right Column: Active Case Dossier */}
            <div className="lg:col-span-8 print:col-span-12">
              {selectedJob ? (
                <ReportDossier job={selectedJob} />
              ) : (
                <div className="bg-white rounded-2xl border border-[#DFE9F5] p-12 text-center text-xs text-slate-400">
                  Select a subject case from the left list to review its diagnostic dossier.
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </AppLayout>
  );
}

