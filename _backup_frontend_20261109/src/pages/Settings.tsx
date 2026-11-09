import {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  Link2,
  LockKeyhole,
  LoaderCircle,
  Unplug,
  Server,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import {useService} from '../context';
import {connect} from '../services/api';
import Notice from '../components/Notice';

export default function Settings() {
  const {connection, setConnection} = useService();
  const [url, setUrl] = useState(connection?.url ?? 'http://127.0.0.1:8000');
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  return (
    <div className="bg-[#F3F8FF] min-h-[calc(100vh-80px)] text-[#10264A] py-8 px-6 lg:px-12">
      <div className="max-w-[900px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <Server size={14} />
            <span>Compute Infrastructure &amp; Access</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#0B2B55] tracking-tight">
            Service Connection Settings
          </h1>
          <p className="text-sm text-[#64748B] max-w-2xl font-normal">
            Authorize and connect the local FastAPI inference service powering the frozen multimodal model.
          </p>
        </div>

        {/* Connection Form Card */}
        <div className="bg-white rounded-2xl border border-[#CBDDF5] p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[#CBDDF5]">
            <div className="w-10 h-10 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] text-[#078BFF] flex items-center justify-center">
              <Link2 size={20} />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#0B2B55]">Authorized Research Connection</h2>
              <p className="text-xs text-[#64748B]">
                Your operator bearer token remains stored securely in tab session memory.
              </p>
            </div>
          </div>

          <form
            onSubmit={async e => {
              e.preventDefault();
              setBusy(true);
              setError('');
              setConnection(null);
              try {
                setConnection(await connect(url, token));
                setToken('');
              } catch (e) {
                setError((e as Error).message);
              } finally {
                setBusy(false);
              }
            }}
            className="space-y-5"
          >
            {/* Service URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#10264A]" htmlFor="service-url">
                Research Service URL
              </label>
              <input
                id="service-url"
                type="url"
                required
                value={url}
                onChange={e => setUrl(e.target.value)}
                autoComplete="off"
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-4 py-2.5 text-xs font-mono font-bold text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none"
              />
              <p className="text-[11px] text-[#64748B]">
                For this local workstation: <code className="text-[#078BFF] font-mono">http://127.0.0.1:8000</code>. Remote endpoints require TLS/HTTPS.
              </p>
            </div>

            {/* Service Token */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#10264A]" htmlFor="service-token">
                Service Access Token
              </label>
              <input
                id="service-token"
                type="password"
                required
                minLength={32}
                value={token}
                autoComplete="off"
                placeholder={connection ? '••••••••••••••••••••••••••••••••' : 'Enter 32+ character bearer token'}
                onChange={e => setToken(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-[#CBDDF5] rounded-xl px-4 py-2.5 text-xs font-mono font-bold text-[#0B2B55] focus:ring-2 focus:ring-[#078BFF]/30 outline-none"
              />
              <p className="text-[11px] text-[#64748B]">
                Found in <code className="text-[#078BFF] font-mono">runtime/operator_token.txt</code> generated during startup. Never share over public channels.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={busy}
                className="bg-[#078BFF] hover:bg-[#0670D1] text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-md shadow-[#078BFF]/20 flex items-center gap-2 transition-all"
              >
                {busy ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    <span>Verifying Service…</span>
                  </>
                ) : (
                  <>
                    <Link2 size={16} />
                    <span>Check Connection</span>
                  </>
                )}
              </button>

              {connection && (
                <button
                  type="button"
                  onClick={() => {
                    setConnection(null);
                    setToken('');
                    setError('');
                  }}
                  className="bg-white hover:bg-rose-50 border border-slate-300 hover:border-rose-300 text-slate-700 hover:text-rose-700 font-bold text-xs px-5 py-3 rounded-xl flex items-center gap-2 transition-all shadow-sm"
                >
                  <Unplug size={15} />
                  <span>Disconnect</span>
                </button>
              )}
            </div>
          </form>

          {/* Error notice */}
          {error && <Notice tone="error">{error}</Notice>}

          {/* Connected notice */}
          {connection && (
            <div className={`p-4 rounded-xl border flex items-start gap-3 ${
              connection.health.ready
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}>
              <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-600" />
              <div className="text-xs space-y-1">
                <div className="font-bold">
                  {connection.health.ready ? 'Service and Frozen Model Ready' : 'Connected · Model Initialization Pending'}
                </div>
                <p className="text-[11px] opacity-90">{connection.health.message}</p>
                {connection.health.ready && (
                  <Link to="/predict" className="inline-flex items-center gap-1 font-bold text-[#078BFF] hover:underline pt-1">
                    <span>Open Brain Analysis Workspace</span>
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Security & Local Sandbox Card */}
        <div className="bg-white rounded-2xl border border-[#CBDDF5] p-6 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
            <LockKeyhole size={20} />
          </div>
          <div className="space-y-1 text-xs">
            <h3 className="font-extrabold text-[#0B2B55]">Local-First Sandbox Security</h3>
            <p className="text-[#64748B] leading-relaxed">
              The service runs locally on workstation loopback sockets. It never exposes an internet endpoint. Original imaging volumes are strictly temporary and de-identified local records expire automatically within 24 hours.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
