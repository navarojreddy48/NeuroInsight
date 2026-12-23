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
    <div className="glass overflow-hidden">
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between text-left hover:bg-white/45 transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          <Cpu size={18} className="text-ink-3" />
          <div>
            <h3 className="text-sm font-semibold text-ink">
              Model Execution &amp; Audit Information
            </h3>
            <p className="text-[0.8125rem] text-ink-3">
              Provenance verification hashes, neural weights, and preprocessing telemetry.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink-3">
          <span>{isOpen ? 'Collapse Audit Details' : 'View Audit Details'}</span>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {/* Expanded Details */}
      {isOpen && (
        <div className="p-6 pt-2 border-t border-line space-y-5 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-[0.8125rem]">
            
            {/* Model Details */}
            <div className="p-3.5 rounded-2xl bg-white/45 border border-line space-y-1.5">
              <span className="text-[0.8125rem] font-semibold text-ink-3">
                Model Architecture
              </span>
              <div className="font-semibold text-ink">
                {modelName(result)}
              </div>
              <div className="text-[0.8125rem] text-ink-3">
                {DETAIL[modelName(result)]}
              </div>
            </div>

            {/* Pipeline & Version */}
            <div className="p-3.5 rounded-2xl bg-white/45 border border-line space-y-1.5">
              <span className="text-[0.8125rem] font-semibold text-ink-3">
                Runtime Version &amp; Mode
              </span>
              <div className="font-semibold text-ink">
                NeuroInsight 2.0.0 (Audited Frozen Model)
              </div>
              <div className="text-[0.8125rem] text-ink-3 flex items-center gap-1">
                <span>Preprocessing Mode:</span>
                <span className="font-mono font-semibold text-accent">{prepMode}</span>
              </div>
            </div>

            {/* Inference Telemetry */}
            <div className="p-3.5 rounded-2xl bg-white/45 border border-line space-y-1.5">
              <span className="text-[0.8125rem] font-semibold text-ink-3">
                Analysis Request ID
              </span>
              <div className="font-mono text-ink-2 text-[0.8125rem] truncate" title={analysisId || result.request_id}>
                {analysisId || result.request_id}
              </div>
              <div className="text-[0.8125rem] text-ink-3 font-mono">
                {formattedDate}
              </div>
            </div>

          </div>

          {/* SHA256 Checksums Table */}
          <div className="p-4 rounded-2xl bg-white/45 border border-line space-y-2.5">
            <h4 className="text-[0.8125rem] font-semibold text-ink">
              Cryptographic Integrity Hashes
            </h4>

            <div className="space-y-2 text-[0.8125rem]">
              {/* Model SHA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 bg-white rounded-lg border border-line">
                <span className="font-semibold text-ink-2 sm:w-36">Model SHA256:</span>
                <span className="font-mono text-[0.8125rem] text-ink-2 truncate max-w-md">
                  {result.model_sha256}
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(result.model_sha256, 'model')}
                  className="p-1 text-ink-3 hover:text-accent transition-colors self-end sm:self-auto cursor-pointer"
                  title="Copy SHA256"
                >
                  {copiedKey === 'model' ? <Check size={14} className="text-cn" /> : <Copy size={14} />}
                </button>
              </div>

              {/* MRI Hash */}
              {result.input_sha256?.mri && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 bg-white rounded-lg border border-line">
                  <span className="font-semibold text-ink-2 sm:w-36">MRI Input SHA256:</span>
                  <span className="font-mono text-[0.8125rem] text-ink-2 truncate max-w-md">
                    {result.input_sha256.mri}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(result.input_sha256.mri, 'mri')}
                    className="p-1 text-ink-3 hover:text-accent transition-colors self-end sm:self-auto cursor-pointer"
                    title="Copy SHA256"
                  >
                    {copiedKey === 'mri' ? <Check size={14} className="text-cn" /> : <Copy size={14} />}
                  </button>
                </div>
              )}

              {/* PET Hash */}
              {result.input_sha256?.pet && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-2 bg-white rounded-lg border border-line">
                  <span className="font-semibold text-ink-2 sm:w-36">PET Input SHA256:</span>
                  <span className="font-mono text-[0.8125rem] text-ink-2 truncate max-w-md">
                    {result.input_sha256.pet}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(result.input_sha256.pet, 'pet')}
                    className="p-1 text-ink-3 hover:text-accent transition-colors self-end sm:self-auto cursor-pointer"
                    title="Copy SHA256"
                  >
                    {copiedKey === 'pet' ? <Check size={14} className="text-cn" /> : <Copy size={14} />}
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
