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
    <div className="glass p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Narrative */}
      <div className="space-y-0.5 text-center sm:text-left">
        <h4 className="text-sm font-semibold text-ink">
          Analysis Complete
        </h4>
        <p className="text-[0.8125rem] text-ink-3">
          Save this report or run another multimodal patient analysis.
        </p>
      </div>

      {/* Button Group */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/dashboard"
          className="btn btn-glass !py-2 !px-4 !text-sm"
        >
          <ArrowLeft size={15} />
          <span>Analysis History</span>
        </Link>

        <button
          type="button"
          onClick={onDownloadReport}
          className="btn btn-glass !py-2 !px-4 !text-sm"
        >
          <Download size={15} />
          <span>Export Report</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          className="btn btn-glass !py-2 !px-4 !text-sm"
        >
          <Printer size={15} />
          <span>Print Summary</span>
        </button>

        <Link
          to="/predict"
          className="btn btn-primary"
        >
          <Sparkles size={15} />
          <span>New Analysis</span>
        </Link>
      </div>
    </div>
  );
}

