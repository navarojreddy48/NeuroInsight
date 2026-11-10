"""Backend tests for PostgreSQL-backed Data Management and Dataset API endpoints."""
import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import text

from neuroinsight.database import SessionLocal, get_database_url
from neuroinsight.models import ResearchSubject, ClinicalMetadata, Job, PredictionRecord
from neuroinsight.api import create_app
from neuroinsight.settings import Settings

TEST_TOKEN = "NeuroInsight-Local-Operator-Session-Token-2026-Ready"


@pytest.fixture
def api_client():
    settings = Settings.load()
    settings.token = TEST_TOKEN
    app = create_app(settings=settings, model_factory=lambda: None)
    with TestClient(app) as client:
        yield client


def test_dataset_overview_fresh_db(api_client):
    """Verify that dataset overview reports 300 expected cohort with 0 actual rows in fresh PostgreSQL."""
    resp = api_client.get(
        "/api/dataset/overview",
        headers={"Authorization": f"Bearer {TEST_TOKEN}"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["schema"] == "neuroinsight.dataset.v1"
    
    # Expected cohort definition
    assert data["expected_cohort"]["total_subjects"] == 300
    assert data["expected_cohort"]["cn"] == 100
    assert data["expected_cohort"]["mci"] == 100
    assert data["expected_cohort"]["ad"] == 100
    
    # Fresh database counts must reflect 0
    assert data["database_counts"]["subjects"] == 0
    assert data["database_counts"]["clinical_records"] == 0
    assert data["database_counts"]["prediction_records"] == 0
    assert data["database_counts"]["jobs_total"] == 0
    
    # Modality verification
    assert data["modalities"]["mri"]["expected"] == 300
    assert data["modalities"]["mri"]["verified_files"] == 0
    assert data["modalities"]["mri"]["status"] == "Not Verified"
    
    assert data["modalities"]["pet"]["expected"] == 300
    assert data["modalities"]["pet"]["verified_files"] == 0
    assert data["modalities"]["pet"]["status"] == "Not Verified"
    
    # Database status
    assert data["database_status"]["engine"] == "PostgreSQL 16"
    assert data["database_status"]["connected"] is True
    assert data["database_status"]["ready"] is True
    assert data["database_status"]["migration_revision"] == "9b10e6ef25ca"
    assert "jobs" in data["database_status"]["active_tables"]
    assert "research_subjects" in data["database_status"]["active_tables"]


def test_dataset_manifest_unavailable_state(api_client):
    """Verify manifest endpoint handles missing manifest honestly without fabricating records."""
    resp = api_client.get(
        "/api/dataset/manifest",
        headers={"Authorization": f"Bearer {TEST_TOKEN}"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["filename"] == "NeuroInsight_300_MRI_PET_download_manifest.csv"
    assert data["exists"] is False
    assert data["validation_status"] == "Missing"
    assert data["mri_image_ids"] is None
    assert data["pet_image_ids"] is None
    assert "not present" in data["message"].lower()


def test_dataset_validation_endpoint(api_client):
    """Verify validation endpoint returns 'Not yet verified' rather than fake percentages."""
    resp = api_client.get(
        "/api/dataset/validation",
        headers={"Authorization": f"Bearer {TEST_TOKEN}"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "Not yet verified"
    assert "checks" in data
    assert data["checks"]["subject_id_consistency"]["status"] == "Not yet verified"
    assert data["checks"]["mri_pet_pairing"]["status"] == "Not yet verified"
    assert data["checks"]["missing_clinical_records"]["status"] == "Not yet verified"
    assert data["checks"]["file_existence"]["status"] == "Not yet verified"


def test_clinical_features_inventory(api_client):
    """Verify inventory lists the 7 standardized clinical features with correct ranges."""
    resp = api_client.get(
        "/api/dataset/clinical-features",
        headers={"Authorization": f"Bearer {TEST_TOKEN}"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "features" in data
    assert len(data["features"]) == 7
    feature_names = [f["name"] for f in data["features"]]
    assert "Age" in feature_names
    assert "Sex" in feature_names
    assert "Education" in feature_names
    assert "MMSE" in feature_names
    assert "ADAS-Cog13" in feature_names
    assert "CDR Global" in feature_names
    assert "APOE4" in feature_names
    assert "Individual subject scores and clinical records are never returned" in data["privacy_notice"]


def test_dataset_summary_export(api_client):
    """Verify summary export produces valid JSON download with proper disposition header."""
    resp = api_client.get(
        "/api/dataset/summary-export",
        headers={"Authorization": f"Bearer {TEST_TOKEN}"},
    )
    assert resp.status_code == 200
    assert "attachment" in resp.headers.get("content-disposition", "")
    assert "NeuroInsight_Dataset_Summary.json" in resp.headers.get("content-disposition", "")
    data = resp.json()
    assert data["expected_cohort"]["total_subjects"] == 300
    assert data["database_actual"]["database_engine"] == "PostgreSQL 16"
    assert data["database_actual"]["connected"] is True


def test_dataset_counts_reflect_actual_postgresql_insertions(api_client):
    """Verify dataset overview dynamically reflects actual records stored in PostgreSQL."""
    # Insert one test subject and clinical record directly via SQLAlchemy session
    with SessionLocal() as session:
        sub = ResearchSubject(case_id="SUBJ-PG-TEST", cohort_group="CN")
        session.add(sub)
        session.flush()
        
        clin = ClinicalMetadata(
            case_id="SUBJ-PG-TEST",
            age=72.5,
            sex=1,
            education=16.0,
            mmse=29.0,
            adas_cog13=8.5,
            cdr_global=0.0,
            apoe4=0,
        )
        session.add(clin)
        session.commit()

    resp = api_client.get(
        "/api/dataset/overview",
        headers={"Authorization": f"Bearer {TEST_TOKEN}"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["database_counts"]["subjects"] == 1
    assert data["database_counts"]["clinical_records"] == 1
    assert data["expected_cohort"]["total_subjects"] == 300
