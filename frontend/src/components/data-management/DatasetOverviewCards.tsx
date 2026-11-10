import {Users, Brain, Activity, FileSpreadsheet, CheckCircle2} from 'lucide-react';
import type {DatasetOverview} from '../../types';

interface DatasetOverviewCardsProps {
  overview: DatasetOverview | null;
  loading: boolean;
}

export default function DatasetOverviewCards({overview, loading}: DatasetOverviewCardsProps) {
  const dbCounts = overview?.database_counts;
  const modalities = overview?.modalities;

  const cards = [
    {
      title: 'Research Subjects',
      icon: Users,
      color: '#078BFF',
      actualDbCount: dbCounts?.subjects ?? 0,
      dbLabel: 'Registered Subject Cases',
      specTitle: 'Trilateral Classification',
      specDetails: 'CN · MCI · AD Diagnostic Categories',
      mountStatus: 'PostgreSQL Active',
      mountBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: 'T1 MRI Records',
      icon: Brain,
      color: '#08D9F2',
      actualDbCount: dbCounts?.jobs_total ?? 0,
      dbLabel: 'Processed Jobs in PostgreSQL',
      specTitle: 'Input Specification',
      specDetails: `${modalities?.mri?.verified_files ?? 0} Verified Local Mount Volumes`,
      mountStatus: modalities?.mri?.status ?? 'Not Verified',
      mountBadge:
        modalities?.mri?.status === 'Available'
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      title: '18F-AV45 PET Records',
      icon: Activity,
      color: '#8B5CF6',
      actualDbCount: dbCounts?.prediction_records ?? 0,
      dbLabel: 'Prediction Records in PostgreSQL',
      specTitle: 'Input Specification',
      specDetails: `${modalities?.pet?.verified_files ?? 0} Verified Local Mount Volumes`,
      mountStatus: modalities?.pet?.status ?? 'Not Verified',
      mountBadge:
        modalities?.pet?.status === 'Available'
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      title: 'Clinical Records',
      icon: FileSpreadsheet,
      color: '#10B981',
      actualDbCount: dbCounts?.clinical_records ?? 0,
      dbLabel: 'Clinical Metadata Rows',
      specTitle: 'Variable Schema',
      specDetails: '6 Standardized Clinical Variables',
      mountStatus: 'PostgreSQL Active',
      mountBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  ];

  return (
    <div className="space-y-3">
      {/* Distinction Header Callout */}
      <div className="flex items-center gap-2 px-3.5 py-2.5 bg-blue-50/80 border border-blue-200/60 rounded-xl text-xs text-[#06152F]">
        <CheckCircle2 className="w-4 h-4 text-[#078BFF] shrink-0" />
        <span>
          <strong className="font-semibold text-[#078BFF]">Relational Telemetry:</strong> Metrics reflect actual records currently stored in the PostgreSQL application database (<code className="font-mono text-slate-700">neuroinsight_db</code>) and local filesystem volume availability. No unsupported research cohort population figures are displayed.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#DFE9F5] p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
            >
              {/* Header */}
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-sm font-bold text-[#142B4E]">{card.title}</span>
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{backgroundColor: `${card.color}15`, color: card.color}}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Primary Metric: Actual DB Records */}
                <div className="mt-4 space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold text-[#142B4E] tracking-tight">
                      {loading ? '...' : card.actualDbCount}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
                      PostgreSQL
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">{card.dbLabel}</p>
                </div>
              </div>

              {/* Specifications and Mount Status */}
              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="truncate pr-2">
                    <span className="font-semibold text-slate-700 block truncate text-[11px]">
                      {card.specDetails}
                    </span>
                    <span className="text-[10px] text-slate-400">{card.specTitle}</span>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap border ${card.mountBadge}`}
                  >
                    {card.mountStatus}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
