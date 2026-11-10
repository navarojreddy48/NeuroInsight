import {useState, useEffect, useCallback} from 'react';
import AppLayout from '../layouts/AppLayout';
import DatasetOverviewCards from '../components/data-management/DatasetOverviewCards';
import CohortCompositionChart from '../components/data-management/CohortCompositionChart';
import MultimodalAvailability from '../components/data-management/MultimodalAvailability';
import DatabaseStatusCard from '../components/data-management/DatabaseStatusCard';
import DatasetIntegrityCard from '../components/data-management/DatasetIntegrityCard';
import ClinicalFeatureInventory from '../components/data-management/ClinicalFeatureInventory';
import DataPrivacyGovernance from '../components/data-management/DataPrivacyGovernance';
import ManagementActionsBar from '../components/data-management/ManagementActionsBar';
import ManifestViewerModal from '../components/data-management/ManifestViewerModal';

import {
  fetchDatasetOverview,
  fetchDatasetManifest,
  fetchDatasetValidation,
  fetchClinicalFeatures,
  downloadDatasetSummary,
} from '../services/api';

import type {
  DatasetOverview,
  DatasetManifestInfo,
  DatasetValidationSummary,
  ClinicalFeatureItem,
} from '../types';

import {Database, ShieldCheck, AlertCircle, RefreshCw} from 'lucide-react';

export default function DataManagement() {
  const [overview, setOverview] = useState<DatasetOverview | null>(null);
  const [manifest, setManifest] = useState<DatasetManifestInfo | null>(null);
  const [validation, setValidation] = useState<DatasetValidationSummary | null>(null);
  const [features, setFeatures] = useState<ClinicalFeatureItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [manifestOpen, setManifestOpen] = useState<boolean>(false);
  const [manifestLoading, setManifestLoading] = useState<boolean>(false);
  const [validating, setValidating] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [overviewData, validationData, featuresData] = await Promise.all([
        fetchDatasetOverview(),
        fetchDatasetValidation(),
        fetchClinicalFeatures(),
      ]);

      if (overviewData) {
        setOverview(overviewData);
      } else {
        setError('Unable to retrieve dataset telemetry from backend service.');
      }

      if (validationData) {
        setValidation(validationData);
      }

      if (featuresData && featuresData.features) {
        setFeatures(featuresData.features);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to connect to backend';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleOpenManifest = async () => {
    setManifestOpen(true);
    setManifestLoading(true);
    try {
      const data = await fetchDatasetManifest();
      setManifest(data);
    } catch {
      setManifest(null);
    } finally {
      setManifestLoading(false);
    }
  };

  const handleValidate = async () => {
    setValidating(true);
    try {
      const data = await fetchDatasetValidation();
      if (data) {
        setValidation(data);
        setNotification('Dataset validation check completed: Status "Not yet verified".');
      }
    } catch {
      setNotification('Dataset validation check failed to contact backend.');
    } finally {
      setValidating(false);
      setTimeout(() => setNotification(null), 5000);
    }
  };

  const handleExportSummary = async () => {
    try {
      await downloadDatasetSummary();
      setNotification('Dataset summary JSON successfully downloaded.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Export failed';
      setNotification(`Export error: ${msg}`);
    } finally {
      setTimeout(() => setNotification(null), 5000);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DFE9F5]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#078BFF]">
              <Database className="w-4 h-4" />
              <span>Relational Repository & Governance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142B4E] tracking-tight mt-1">
              Data Management & Privacy
            </h1>
            <p className="text-sm text-slate-500 mt-1 max-w-3xl">
              PostgreSQL 16 relational storage telemetry, ADNI research cohort balance parameters, multimodal verification status, and verified data privacy controls.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-[#078BFF] border border-blue-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>PostgreSQL 16 Engine</span>
            </span>
          </div>
        </div>

        {/* Global Notification Banner */}
        {notification && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-800 flex items-center justify-between animate-in fade-in duration-200">
            <span>{notification}</span>
            <button
              onClick={() => setNotification(null)}
              className="text-emerald-600 hover:text-emerald-800 ml-4"
            >
              ✕
            </button>
          </div>
        )}

        {/* Offline / Backend Error Alert */}
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <strong className="font-semibold">Backend Service Offline:</strong> {error}. Ensure the local FastAPI service is running on port 8000 and PostgreSQL is listening on port 5432.
            </div>
            <button
              onClick={loadData}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-rose-700 bg-white border border-rose-300 rounded-lg hover:bg-rose-50"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Management Actions Bar */}
        <ManagementActionsBar
          loading={loading || validating}
          onRefresh={loadData}
          onOpenManifest={handleOpenManifest}
          onValidate={handleValidate}
          onExportSummary={handleExportSummary}
        />

        {/* 1. Dataset Overview Cards (4 cards: Subjects, MRI, PET, Clinical) */}
        <DatasetOverviewCards overview={overview} loading={loading} />

        {/* 2. Cohort Composition (100 CN, 100 MCI, 100 AD Reference Distribution) */}
        <CohortCompositionChart actualSubjectsCount={overview?.database_counts?.subjects ?? 0} />

        {/* 3. Multimodal Availability (T1 MRI, 18F-AV45 Amyloid PET, Clinical Metadata) */}
        <MultimodalAvailability overview={overview} />

        {/* 4. PostgreSQL Database Status Card */}
        <DatabaseStatusCard
          overview={overview}
          loading={loading}
          onRefresh={loadData}
        />

        {/* 5. Dataset Integrity & Quality Control Checks */}
        <DatasetIntegrityCard
          validation={validation}
          loading={validating}
          onRunValidation={handleValidate}
        />

        {/* 6. Clinical Feature Inventory (7 Standardized Features) */}
        <ClinicalFeatureInventory features={features} />

        {/* 7. Data Privacy, Governance & Regulatory Scope */}
        <DataPrivacyGovernance />

        {/* Manifest Inspector Modal */}
        {manifestOpen && (
          <ManifestViewerModal
            manifest={manifest}
            loading={manifestLoading}
            onClose={() => setManifestOpen(false)}
          />
        )}
      </div>
    </AppLayout>
  );
}
