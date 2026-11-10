import {Link} from 'react-router-dom';
import {ArrowLeft, Sparkles, Printer, Download} from 'lucide-react';

interface ResultBottomActionsProps {
  onPrint: () => void;
  onDownloadReport: () => void;
}

export default function ResultBottomActions({
  onPrint,
  onDownloadReport,
}: ResultBottomActionsProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Narrative */}
      <div className="space-y-0.5 text-center sm:text-left">
        <h4 className="text-sm font-extrabold text-[#0B2B55]">
          Analysis Complete
        </h4>
        <p className="text-xs text-slate-500">
          Save this report or run another multimodal patient analysis.
        </p>
      </div>

      {/* Button Group */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 shadow-2xs transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Analysis History</span>
        </Link>

        <button
          type="button"
          onClick={onDownloadReport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 shadow-2xs transition-colors cursor-pointer"
        >
          <Download size={15} />
          <span>Export Report</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 shadow-2xs transition-colors cursor-pointer"
        >
          <Printer size={15} />
          <span>Print Summary</span>
        </button>

        <Link
          to="/predict"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#078BFF] hover:bg-[#0672d4] text-white text-xs font-extrabold shadow-md shadow-[#078BFF]/30 transition-all cursor-pointer"
        >
          <Sparkles size={15} className="text-[#08D9F2]" />
          <span>New Analysis</span>
        </Link>
      </div>
    </div>
  );
}

