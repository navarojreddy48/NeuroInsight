import {render, screen, waitFor, fireEvent, cleanup} from '@testing-library/react';
import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import DataManagement from '../pages/DataManagement';
import DatasetOverviewCards from '../components/data-management/DatasetOverviewCards';
import CohortCompositionChart from '../components/data-management/CohortCompositionChart';
import DatabaseStatusCard from '../components/data-management/DatabaseStatusCard';
import MultimodalAvailability from '../components/data-management/MultimodalAvailability';
import ClinicalFeatureInventory from '../components/data-management/ClinicalFeatureInventory';
import DataPrivacyGovernance from '../components/data-management/DataPrivacyGovernance';
import DatasetIntegrityCard from '../components/data-management/DatasetIntegrityCard';
import ManifestViewerModal from '../components/data-management/ManifestViewerModal';

import * as api from '../services/api';
import type {DatasetOverview, DatasetManifestInfo, DatasetValidationSummary} from '../types';

const mockOverview: DatasetOverview = {
  schema: 'neuroinsight.dataset.v1',
  expected_cohort: {
    total_subjects: 300,
    cn: 100,
    mci: 100,
    ad: 100,
    expected_mri: 300,
    expected_pet: 300,
    expected_clinical: 300,
  },
  database_counts: {
    subjects: 0,
    clinical_records: 0,
    prediction_records: 0,
    jobs_total: 0,
  },
  modalities: {
    mri: {
      name: 'T1-weighted 3D MRI',
      expected: 300,
      verified_files: 0,
      storage_status: 'Missing from Local Workspace',
      processing_status: 'Not Verified',
      status: 'Not Verified',
    },
    pet: {
      name: '18F-AV45 Amyloid PET',
      expected: 300,
      verified_files: 0,
      storage_status: 'Missing from Local Workspace',
      processing_status: 'Not Verified',
      status: 'Not Verified',
    },
    clinical: {
      name: 'Standardized Clinical Metadata',
      expected: 300,
      database_records: 0,
      storage_status: 'PostgreSQL 16',
      processing_status: 'Active Schema',
      status: 'Partially Available',
    },
  },
  database_status: {
    engine: 'PostgreSQL 16',
    connected: true,
    ready: true,
    migration_revision: '9b10e6ef25ca',
    active_tables: [
      'jobs',
      'research_subjects',
      'clinical_metadata',
      'prediction_records',
      'model_metadata',
      'audit_logs',
    ],
    pool_configured: true,
  },
  manifest: {
    filename: 'NeuroInsight_300_MRI_PET_download_manifest.csv',
    exists: false,
    status: 'Not Available',
    message: 'Manifest file is not present in local workspace.',
  },
  cohort_reference_distribution: {
    title: 'Finalized Research Cohort — Reference Distribution',
    note: 'The PostgreSQL database currently starts empty. These values describe the reference research cohort definition, not populated database rows.',
    classes: [
      {class_name: 'Cognitively Normal (CN)', code: 'CN', count: 100, percentage: 33.33, color: '#078BFF'},
      {class_name: 'Mild Cognitive Impairment (MCI)', code: 'MCI', count: 100, percentage: 33.33, color: '#08D9F2'},
      {class_name: "Alzheimer's Disease (AD)", code: 'AD', count: 100, percentage: 33.34, color: '#8B5CF6'},
    ],
  },
};

const mockValidation: DatasetValidationSummary = {
  status: 'Not yet verified',
  summary: 'Cohort-wide validation has not been executed across external datasets.',
  checks: {
    subject_id_consistency: {status: 'Not yet verified', details: 'Requires cohort manifest reconciliation'},
    mri_pet_pairing: {status: 'Not yet verified', details: 'Verified per submission via grid geometry and timestamps'},
    missing_clinical_records: {status: 'Not yet verified', details: 'Handled per case via strict 7-field schema'},
    duplicate_records: {status: 'Verified Clean', duplicates_count: 0},
    manifest_consistency: {status: 'Not yet verified', details: 'Manifest file pending retrieval'},
    file_existence: {status: 'Not yet verified', details: 'Full 300-case volume files not mounted'},
  },
  last_validated: null,
};

describe('Data Management & Privacy Page Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(api, 'fetchDatasetOverview').mockResolvedValue(mockOverview);
    vi.spyOn(api, 'fetchDatasetValidation').mockResolvedValue(mockValidation);
    vi.spyOn(api, 'fetchClinicalFeatures').mockResolvedValue({
      features: [
        {name: 'Age', field: 'age', type: 'Continuous', range: '18 – 120 years', encoding: 'Standardized', description: 'Patient age', missing_handling: 'Median'},
        {name: 'Sex', field: 'sex', type: 'Categorical', range: '1, 2', encoding: 'One-hot', description: 'Sex', missing_handling: 'Flag'},
        {name: 'Education', field: 'education', type: 'Continuous', range: 'Years', encoding: 'Standardized', description: 'Education', missing_handling: 'Standardized'},
        {name: 'MMSE', field: 'mmse', type: 'Continuous', range: '0 – 30 points', encoding: 'Standardized', description: 'MMSE score', missing_handling: 'Median'},
        {name: 'ADAS-Cog13', field: 'adas_cog13', type: 'Continuous', range: '0 – 85 points', encoding: 'Standardized', description: 'ADAS-Cog13 score', missing_handling: 'Median'},
        {name: 'CDR Global', field: 'cdr_global', type: 'Categorical', range: '0, 0.5, 1, 2, 3', encoding: 'Global rating', description: 'CDR Global score', missing_handling: 'Median'},
        {name: 'APOE4', field: 'apoe4', type: 'Discrete', range: '0, 1, 2 alleles', encoding: 'Carrier indicator', description: 'APOE4 genotype', missing_handling: 'Flag'},
      ],
      privacy_notice: 'Individual subject scores and clinical records are never returned by public APIs.',
    });
    vi.spyOn(api, 'fetchDatasetManifest').mockResolvedValue({
      filename: 'NeuroInsight_300_MRI_PET_download_manifest.csv',
      exists: false,
      expected_subjects: 300,
      mri_image_ids: null,
      pet_image_ids: null,
      validation_status: 'Missing',
      message: 'Manifest file is not present in local workspace.',
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('renders Data Management page with title and layout headers', async () => {
    render(
      <MemoryRouter>
        <DataManagement />
      </MemoryRouter>
    );

    expect(screen.getAllByText('Data Management & Privacy')[0]).toBeDefined();
    await waitFor(() => {
      expect(screen.getByText('PostgreSQL 16 Engine')).toBeDefined();
    });
  });

  it('renders all four Dataset Overview cards distinguishing expected vs actual PostgreSQL counts', () => {
    render(<DatasetOverviewCards overview={mockOverview} loading={false} />);

    expect(screen.getAllByText('Research Subjects')[0]).toBeDefined();
    expect(screen.getAllByText('T1 MRI Records')[0]).toBeDefined();
    expect(screen.getAllByText('18F-AV45 PET Records')[0]).toBeDefined();
    expect(screen.getAllByText('Clinical Records')[0]).toBeDefined();

    // Check truthful telemetry alert
    expect(screen.getByText(/Truthful Telemetry:/i)).toBeDefined();
    expect(screen.getAllByText(/Expected Cohort Targets/i)[0]).toBeDefined();
    expect(screen.getAllByText(/Actual PostgreSQL Records/i)[0]).toBeDefined();
  });

  it('renders Cohort Composition reference distribution chart with 100 CN, 100 MCI, 100 AD and empty DB note', () => {
    render(<CohortCompositionChart actualSubjectsCount={0} />);

    expect(
      screen.getByText('Finalized Research Cohort — Reference Distribution')
    ).toBeDefined();
    expect(screen.getByText('Cognitively Normal')).toBeDefined();
    expect(screen.getByText('Mild Cognitive Impairment')).toBeDefined();
    expect(screen.getByText("Alzheimer's Disease")).toBeDefined();
    expect(screen.getByText(/N = 300 Balanced Cohort/i)).toBeDefined();
    expect(screen.getByText(/starts completely fresh and empty/i)).toBeDefined();
  });

  it('renders PostgreSQL Database Status card with engine and revision information', () => {
    render(<DatabaseStatusCard overview={mockOverview} loading={false} />);

    expect(screen.getByText('Database Status')).toBeDefined();
    expect(screen.getAllByText('PostgreSQL 16').length).toBeGreaterThan(0);
    expect(screen.getByText('9b10e6ef25ca')).toBeDefined();
    expect(screen.getByText('Connected')).toBeDefined();
    expect(screen.getByText('Ready for Submissions')).toBeDefined();
    expect(screen.getByText('SQLAlchemy 2.0')).toBeDefined();
  });

  it('renders Multimodal Availability cards with independent storage verification', () => {
    render(<MultimodalAvailability overview={mockOverview} />);

    expect(screen.getByText('Multimodal Data Availability')).toBeDefined();
    expect(screen.getAllByText('T1-weighted MRI').length).toBeGreaterThan(0);
    expect(screen.getAllByText('18F-AV45 Amyloid PET').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Clinical Metadata').length).toBeGreaterThan(0);
    expect(screen.getByText(/Verification Boundary:/i)).toBeDefined();
  });

  it('renders Dataset Integrity card displaying "Not yet verified" without random percentages', () => {
    render(<DatasetIntegrityCard validation={mockValidation} loading={false} />);

    expect(screen.getByText('Dataset Integrity & Quality Control')).toBeDefined();
    expect(screen.getAllByText('Not yet verified').length).toBeGreaterThan(0);
    expect(screen.getByText('Subject ID Consistency')).toBeDefined();
    expect(screen.getByText('MRI / PET Volumetric Pairing')).toBeDefined();
    expect(screen.getByText(/No random or manufactured completeness percentages/i)).toBeDefined();
  });

  it('renders Clinical Feature Inventory listing all 7 features accurately', () => {
    render(<ClinicalFeatureInventory />);

    expect(screen.getByText('Clinical Feature Inventory & Schema')).toBeDefined();
    expect(screen.getByText('Age')).toBeDefined();
    expect(screen.getByText('Sex')).toBeDefined();
    expect(screen.getByText('Education')).toBeDefined();
    expect(screen.getByText('MMSE')).toBeDefined();
    expect(screen.getByText('ADAS-Cog13')).toBeDefined();
    expect(screen.getByText('CDR Global')).toBeDefined();
    expect(screen.getByText('APOE4')).toBeDefined();
    expect(screen.getByText(/Individual patient scores and raw values are never returned/i)).toBeDefined();
  });

  it('renders Data Privacy & Governance section with verified security controls and honest disclaimer', () => {
    render(<DataPrivacyGovernance />);

    expect(screen.getByText('Data Privacy, Governance & Regulatory Scope')).toBeDefined();
    expect(screen.getByText('Cryptographic Access Control')).toBeDefined();
    expect(screen.getByText('Ephemeral Upload Lifecycle')).toBeDefined();
    expect(screen.getByText('Zero External Telemetry')).toBeDefined();
    expect(screen.getByText('Artifact Security & Whitelisting')).toBeDefined();
    expect(screen.getByText(/Truthful Governance Disclaimer/i)).toBeDefined();
  });

  it('renders Manifest Viewer modal in unavailable state when manifest is missing', () => {
    const mockManifestInfo: DatasetManifestInfo = {
      filename: 'NeuroInsight_300_MRI_PET_download_manifest.csv',
      exists: false,
      expected_subjects: 300,
      mri_image_ids: null,
      pet_image_ids: null,
      validation_status: 'Missing',
      message: 'Manifest file is not present in local workspace.',
    };

    render(
      <ManifestViewerModal
        manifest={mockManifestInfo}
        loading={false}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByText('Dataset Manifest Inspector')).toBeDefined();
    expect(screen.getByText('Missing from Workspace')).toBeDefined();
    expect(screen.getByText('Manifest File Unavailable')).toBeDefined();
    expect(screen.getByText(/Manifest file is not present in local workspace/i)).toBeDefined();
  });

  it('handles backend offline / error state gracefully with retry button', async () => {
    vi.spyOn(api, 'fetchDatasetOverview').mockResolvedValue(null);

    render(
      <MemoryRouter>
        <DataManagement />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Backend Service Offline:/i)).toBeDefined();
      expect(screen.getByText('Retry')).toBeDefined();
    });
  });

  it('triggers refresh and validation actions from UI', async () => {
    render(
      <MemoryRouter>
        <DataManagement />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Refresh Database')).toBeDefined();
    });

    const refreshBtn = screen.getByText('Refresh Database');
    fireEvent.click(refreshBtn);
    expect(api.fetchDatasetOverview).toHaveBeenCalled();

    const validateBtn = screen.getAllByText('Validate Dataset')[0];
    fireEvent.click(validateBtn);
    expect(api.fetchDatasetValidation).toHaveBeenCalled();
  });
});
