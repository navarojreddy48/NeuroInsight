import {Database, CheckCircle2, XCircle, RefreshCw, Layers, ShieldCheck} from 'lucide-react';
import type {DatasetOverview} from '../../types';

interface DatabaseStatusCardProps {
  overview: DatasetOverview | null;
  loading: boolean;
  onRefresh?: () => void;
}

export default function DatabaseStatusCard({overview, loading, onRefresh}: DatabaseStatusCardProps) {
  const dbStatus = overview?.database_status;
  const isConnected = dbStatus?.connected ?? false;
  const isReady = dbStatus?.ready ?? false;

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#078BFF]">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#142B4E]">Database Status</h3>
            <p className="text-xs text-slate-500">
              Active primary relational storage engine powering jobs, subjects, and audit records.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors disabled:opacity-50"
              title="Refresh database connectivity and metrics"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#078BFF]' : ''}`} />
              <span>Refresh Status</span>
            </button>
          )}

          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
              isConnected
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}
          >
            {isConnected ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Connected</span>
              </>
            ) : (
              <>
                <XCircle className="w-3.5 h-3.5 text-rose-600" />
                <span>Offline / Unavailable</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Status Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Engine */}
        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/60 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Database Engine
          </span>
          <div className="text-sm font-extrabold text-[#142B4E]">
            {dbStatus?.engine ?? 'PostgreSQL 16'}
          </div>
          <p className="text-[11px] text-slate-400">Dedicated local cluster</p>
        </div>

        {/* Readiness */}
        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/60 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Service Readiness
          </span>
          <div className="text-sm font-extrabold text-[#142B4E] flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                isReady ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
            <span>{isReady ? 'Ready for Submissions' : 'Standby / Offline'}</span>
          </div>
          <p className="text-[11px] text-slate-400">Connection pool pre-ping active</p>
        </div>

        {/* Alembic Revision */}
        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/60 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Alembic Revision
          </span>
          <div className="text-sm font-mono font-bold text-[#078BFF]">
            {dbStatus?.migration_revision ?? '9b10e6ef25ca'}
          </div>
          <p className="text-[11px] text-slate-400">Current head schema version</p>
        </div>

        {/* Session Layer */}
        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/60 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            ORM & Driver Stack
          </span>
          <div className="text-sm font-bold text-[#142B4E]">SQLAlchemy 2.0</div>
          <p className="text-[11px] text-slate-400">psycopg 3 binary driver</p>
        </div>
      </div>

      {/* Active Relational Schema Tables */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Layers className="w-4 h-4 text-slate-400" />
          <span>Active Relational Tables (Public Schema)</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {(
            dbStatus?.active_tables ?? [
              'jobs',
              'research_subjects',
              'clinical_metadata',
              'prediction_records',
              'model_metadata',
              'audit_logs',
            ]
          ).map((tbl) => (
            <span
              key={tbl}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-mono text-xs rounded-lg transition-colors border border-slate-200/60"
            >
              {tbl}
            </span>
          ))}
        </div>
      </div>

      {/* Security Statement */}
      <div className="flex items-center gap-2 p-3 bg-blue-50/60 border border-blue-100 rounded-xl text-xs text-slate-600">
        <ShieldCheck className="w-4 h-4 text-[#078BFF] shrink-0" />
        <span>
          <strong className="text-slate-800">Security Boundary:</strong> Database credentials, passwords, and internal filesystem paths are loaded exclusively via environment variables on the backend and are never exposed over API responses or client-side assets.
        </span>
      </div>
    </div>
  );
}
