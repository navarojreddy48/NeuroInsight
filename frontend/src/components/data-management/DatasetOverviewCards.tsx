import {Users, Brain, Activity, FileSpreadsheet, AlertCircle} from 'lucide-react';
import type {DatasetOverview} from '../../types';

interface DatasetOverviewCardsProps {
  overview: DatasetOverview | null;
  loading: boolean;
}

export default function DatasetOverviewCards({overview, loading}: DatasetOverviewCardsProps) {
  const expected = overview?.expected_cohort;
  const dbCounts = overview?.database_counts;
  const modalities = overview?.modalities;

  const cards = [
    {
      title: 'Research Subjects',
      icon: Users,
      color: '#078BFF',
      bgLight: 'bg-blue-50',
      expectedCount: expected?.total_subjects ?? 300,
      expectedLabel: 'Expected Cohort Target',
      actualDbCount: dbCounts?.subjects ?? 0,
      dbLabel: 'PostgreSQL Records',
      fileStatus: 'Cohort Registry',
      fileSubtext: '100 CN · 100 MCI · 100 AD',
    },
    {
      title: 'T1 MRI Records',
      icon: Brain,
      color: '#08D9F2',
      bgLight: 'bg-cyan-50',
      expectedCount: expected?.expected_mri ?? 300,
      expectedLabel: 'Expected 3D Volumes',
      actualDbCount: dbCounts?.jobs_total ?? 0,
      dbLabel: 'Processed Jobs in DB',
      fileStatus: modalities?.mri?.status ?? 'Not Verified',
      fileSubtext: `${modalities?.mri?.verified_files ?? 0} Verified in Local Mount`,
    },
    {
      title: '18F-AV45 PET Records',
      icon: Activity,
      color: '#8B5CF6',
      bgLight: 'bg-purple-50',
      expectedCount: expected?.expected_pet ?? 300,
      expectedLabel: 'Expected Amyloid PET',
      actualDbCount: dbCounts?.prediction_records ?? 0,
      dbLabel: 'Prediction Records in DB',
      fileStatus: modalities?.pet?.status ?? 'Not Verified',
      fileSubtext: `${modalities?.pet?.verified_files ?? 0} Verified in Local Mount`,
    },
    {
      title: 'Clinical Records',
      icon: FileSpreadsheet,
      color: '#10B981',
      bgLight: 'bg-emerald-50',
      expectedCount: expected?.expected_clinical ?? 300,
      expectedLabel: 'Expected Assessments',
      actualDbCount: dbCounts?.clinical_records ?? 0,
      dbLabel: 'PostgreSQL Metadata Rows',
      fileStatus: modalities?.clinical?.status ?? 'Partially Available',
      fileSubtext: '7 Standardized Clinical Features',
    },
  ];

  return (
    <div className="space-y-3">
      {/* Distinction Header Callout */}
      <div className="flex items-center gap-2 px-3 py-2 bg-blue-50/80 border border-blue-200/60 rounded-xl text-xs text-[#06152F]">
        <AlertCircle className="w-4 h-4 text-[#078BFF] shrink-0" />
        <span>
          <strong className="font-semibold text-[#078BFF]">Truthful Telemetry:</strong> Metrics below explicitly distinguish between{' '}
          <span className="font-semibold text-slate-700">Expected Cohort Targets</span>,{' '}
          <span className="font-semibold text-slate-700">Actual PostgreSQL Records</span>, and{' '}
          <span className="font-semibold text-slate-700">Actual Local File Availability</span>. Expected cohort targets are never reported as populated database rows.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#DFE9F5] p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-sm font-bold text-[#142B4E]">{card.title}</span>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{backgroundColor: `${card.color}15`, color: card.color}}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Counts Breakdown */}
              <div className="mt-4 space-y-3">
                {/* Expected Count */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-extrabold text-[#142B4E] tracking-tight">
                      {loading ? '...' : card.expectedCount}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Expected
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{card.expectedLabel}</p>
                </div>

                {/* Actual PostgreSQL Count */}
                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-baseline justify-between">
                    <span className="text-base font-bold text-slate-800">
                      {loading ? '...' : card.actualDbCount}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                      PostgreSQL
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{card.dbLabel}</p>
                </div>

                {/* Actual File Status */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <div className="truncate pr-2">
                    <span className="text-xs font-semibold text-slate-700 block truncate">
                      {card.fileSubtext}
                    </span>
                    <span className="text-[11px] text-slate-400">Mount status</span>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
                      card.fileStatus === 'Available'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : card.fileStatus === 'Partially Available'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {card.fileStatus}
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
