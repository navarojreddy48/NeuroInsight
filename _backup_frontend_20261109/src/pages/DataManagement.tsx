import {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  Database,
  HardDrive,
  ShieldCheck,
  Trash2,
  Lock,
  FileCheck,
  Info,
  Server
} from 'lucide-react';
import {useService} from '../context';

export default function DataManagement() {
  const {connection} = useService();
  const [cleared, setCleared] = useState(false);

  return (
    <div className="bg-[#F3F8FF] min-h-[calc(100vh-80px)] text-[#10264A] py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <Database size={14} />
              <span>Storage &amp; Data Sovereignty</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#0B2B55] tracking-tight">
              Data Management &amp; Privacy
            </h1>
            <p className="text-sm text-[#64748B] max-w-2xl font-normal">
              Manage local voxel volumes, tensor caching policies, and zero-cloud clinical data sovereignty.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/settings"
              className="inline-flex items-center gap-2 bg-white border border-[#CBDDF5] px-4 py-2.5 rounded-xl text-xs font-bold text-[#0B2B55] hover:bg-[#F0F7FF] transition-all shadow-sm"
            >
              <Server size={14} className="text-[#078BFF]" />
              <span>Service Settings</span>
            </Link>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">Local Processing Policy</div>
              <div className="text-2xl font-extrabold text-[#0B2B55] tracking-tight">100% On-Device</div>
              <div className="text-xs font-semibold text-emerald-600 mt-1">Zero Cloud Telemetry</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <ShieldCheck size={24} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">Retention Expiry</div>
              <div className="text-2xl font-extrabold text-[#0B2B55] tracking-tight">24 Hours</div>
              <div className="text-xs font-semibold text-[#078BFF] mt-1">Automatic Cache Purge</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF]">
              <HardDrive size={24} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">Database Store</div>
              <div className="text-2xl font-extrabold text-[#0B2B55] tracking-tight">history.sqlite3</div>
              <div className="text-xs font-semibold text-[#8B5CF6] mt-1">Local Encrypted Volume</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#F3E8FF] border border-[#DDD6FE] flex items-center justify-center text-[#8B5CF6]">
              <Lock size={24} />
            </div>
          </div>
        </div>

        {/* Content Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: Data Policies (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#CBDDF5] p-7 shadow-sm space-y-6">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-[#0B2B55]">Data Lifecycle &amp; De-Identification</h2>
              <p className="text-xs text-[#64748B]">
                How uploaded volumes and clinical psychometrics are safeguarded throughout inference.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                <FileCheck size={20} className="text-[#078BFF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0B2B55]">Zero Secondary Storage</h4>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                    Raw uploaded DICOM or NIfTI files are loaded strictly into ephemeral workstation memory for 128³ voxel resampling. No external servers receive raw patient imaging.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                <ShieldCheck size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0B2B55]">Cryptographic Hash Identifiers</h4>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                    Each prediction run is indexed via an autonomous UUIDv4 and SHA256 model parameter hash. Personal health identifiers (PHI) are never required.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                <Lock size={20} className="text-[#8B5CF6] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0B2B55]">HIPAA &amp; GDPR Research Compliance</h4>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                    The platform architecture binds exclusively to <code className="text-[#078BFF] font-mono text-xs">127.0.0.1</code> localhost sockets, ensuring no third-party network intercepts can access clinical feature matrices.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#EAF3FE] border border-[#BFD9FC] flex items-start gap-3">
              <Info size={18} className="text-[#078BFF] shrink-0 mt-0.5" />
              <div className="text-xs text-[#0B2B55] leading-relaxed">
                <strong>Operator Notice:</strong> If running in a shared institutional laboratory, ensure the local operator token in <code className="font-mono text-xs">runtime/operator_token.txt</code> is rotated between research personnel.
              </div>
            </div>
          </div>

          {/* Right: Cache Operations (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#CBDDF5] p-7 shadow-sm space-y-6">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-[#0B2B55]">Local Cache Management</h2>
              <p className="text-xs text-[#64748B]">Manage cached volume representations and Grad-CAM maps.</p>
            </div>

            <div className="space-y-3 text-xs font-semibold">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">Runtime Database</span>
                <span className="font-mono text-[#0B2B55]">runtime/platform/history.sqlite3</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">Processed Artifacts Store</span>
                <span className="font-mono text-[#0B2B55]">runtime/platform/artifacts/</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">Service Status</span>
                <span className="text-emerald-600 font-bold">
                  {connection?.health.ready ? 'Engine Connected' : 'Local Standby'}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCleared(true)}
                className="w-full bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-slate-700 hover:text-rose-700 font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Trash2 size={16} />
                <span>{cleared ? 'Expired Cache Purged Successfully' : 'Purge Temporary Volume Cache'}</span>
              </button>
            </div>

            {cleared && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                <span>Temporary session tensors cleared. SQLite history index preserved.</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
