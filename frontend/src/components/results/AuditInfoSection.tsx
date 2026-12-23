import {useState} from 'react';
import {ChevronDown, ChevronUp, Cpu, Copy, Check} from 'lucide-react';
import type {PredictionResult} from '../../types';
import {HYBRID, PREVIOUS, modelName} from '../../data/modelName';

const DETAIL = {
  [HYBRID]: '3D scan networks for MRI and PET, joined with region features and clinical data by gated fusion',
  [PREVIOUS]: 'Run the analysis again to use the current models',
};

interface AuditInfoSectionProps {
  result: PredictionResult;
  analysisId?: string;
  createdTimestamp?: number;
}

export default function AuditInfoSection({
  result,
  analysisId,
  createdTimestamp,
}: AuditInfoSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const formattedDate = createdTimestamp
    ? new Date(createdTimestamp * 1000).toISOString()
    : new Date().toISOString();

  const prepMode = (result.preparation?.mode as string) || 'raw';

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] shadow-xs overflow-hidden">
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          <Cpu size={18} className="text-slate-500" />
          <div>
            <h3 className="text-sm font-extrabold text-[#0B2B55]">
              Model Execution &amp; Audit Information
            </h3>
            <p className="text-xs text-slate-400">
              Provenance verification hashes, neural weights, and preprocessing telemetry.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span>{isOpen ? 'Collapse Audit Details' : 'View Audit Details'}</span>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {/* Expanded Details */}
      {isOpen && (
        <div className="p-6 pt-2 border-t border-slate-100 space-y-5 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            
            {/* Model Details */}
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Model Architecture
              </span>
              <div className="font-bold text-[#0B2B55]">
                {modelName(result)}
              </div>
              <div className="text-xs text-slate-500">
                {DETAIL[modelName(result)]}
              </div>
            </div>

            {/* Pipeline & Version */}
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Runtime Version &amp; Mode
              </span>
              <div className="font-bold text-[#0B2B55]">
                NeuroInsight 2.0.0 (Audited Frozen Model)
              </div>
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <span>Preprocessing Mode:</span>
                <span className="font-mono font-bold uppercase text-[#078BFF]">{prepMode}</span>
              </div>
            </div>

            {/* Inference Telemetry */}
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Analysis Request ID
              </span>
              <div className="font-mono text-slate-700 text-xs truncate" title={analysisId || result.request_id}>
                {analysisId || result.request_id}
              </div>
              <div className="text-xs text-slate-400 font-mono">
                {formattedDate}
              </div>
            </div>

          </div>

          {/* SHA256 Checksums Table */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <h4 className="text-xs font-bold text-[#0B2B55] uppercase tracking-wider">
              Cryptographic Integrity Hashes
            </h4>

            <div className="space-y-2 text-xs">
              {/* Model SHA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 bg-white rounded-lg border border-slate-200">
                <span className="font-bold text-slate-600 sm:w-36">Model SHA256:</span>
                <span className="font-mono text-xs text-slate-700 truncate max-w-md">
                  {result.model_sha256}
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(result.model_sha256, 'model')}
                  className="p-1 text-slate-400 hover:text-[#078BFF] transition-colors self-end sm:self-auto cursor-pointer"
                  title="Copy SHA256"
                >
                  {copiedKey === 'model' ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              {/* MRI Hash */}
              {result.input_sha256?.mri && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 bg-white rounded-lg border border-slate-200">
                  <span className="font-bold text-slate-600 sm:w-36">MRI Input SHA256:</span>
                  <span className="font-mono text-xs text-slate-700 truncate max-w-md">
                    {result.input_sha256.mri}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(result.input_sha256.mri, 'mri')}
                    className="p-1 text-slate-400 hover:text-[#078BFF] transition-colors self-end sm:self-auto cursor-pointer"
                    title="Copy SHA256"
                  >
                    {copiedKey === 'mri' ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>
              )}

              {/* PET Hash */}
              {result.input_sha256?.pet && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 bg-white rounded-lg border border-slate-200">
                  <span className="font-bold text-slate-600 sm:w-36">PET Input SHA256:</span>
                  <span className="font-mono text-xs text-slate-700 truncate max-w-md">
                    {result.input_sha256.pet}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(result.input_sha256.pet, 'pet')}
                    className="p-1 text-slate-400 hover:text-[#078BFF] transition-colors self-end sm:self-auto cursor-pointer"
                    title="Copy SHA256"
                  >
                    {copiedKey === 'pet' ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
