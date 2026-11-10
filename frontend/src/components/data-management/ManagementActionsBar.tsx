import {RefreshCw, FileText, Download, CheckSquare} from 'lucide-react';

interface ManagementActionsBarProps {
  loading: boolean;
  onRefresh: () => void;
  onOpenManifest: () => void;
  onValidate: () => void;
  onExportSummary: () => void;
}

export default function ManagementActionsBar({
  loading,
  onRefresh,
  onOpenManifest,
  onValidate,
  onExportSummary,
}: ManagementActionsBarProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h4 className="text-sm font-bold text-[#142B4E]">Dataset Management Actions</h4>
        <p className="text-xs text-slate-500 mt-0.5">
          Non-destructive administrative telemetry and inspection utilities backed by PostgreSQL.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Refresh Status */}
        <button
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors disabled:opacity-50 shadow-xs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#078BFF]' : 'text-slate-500'}`} />
          <span>Refresh Database</span>
        </button>

        {/* View Manifest */}
        <button
          onClick={onOpenManifest}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors disabled:opacity-50 shadow-xs"
        >
          <FileText className="w-3.5 h-3.5 text-slate-500" />
          <span>Inspect Manifest</span>
        </button>

        {/* Validate Dataset */}
        <button
          onClick={onValidate}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors disabled:opacity-50 shadow-xs"
        >
          <CheckSquare className="w-3.5 h-3.5 text-slate-500" />
          <span>Validate Dataset</span>
        </button>

        {/* Export Summary */}
        <button
          onClick={onExportSummary}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#078BFF] hover:bg-[#067ae0] rounded-xl transition-all shadow-sm shadow-blue-500/20 active:scale-95 disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Summary (JSON)</span>
        </button>
      </div>
    </div>
  );
}
