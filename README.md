# Raw preprocessing and new-case EAI update (v3)

## Which model gives the result (December 2026)

- **CN / MCI / AD:** the hybrid deep-learning network (`backend/neuroinsight/hybrid.py`, weights in `hybrid_model.npz`). It is the version that uses only the website form's inputs: 173 of 203 held-out participants correct (85.2%). The weights are the locked Colab model, converted by `backend/export_hybrid_model.py`; nothing is trained in the website.
- **Uploaded scans use only these models.** If one cannot run, the analysis stops and nothing is predicted. The regional model's own three-group answer is stored in the record as `baseline_three_class` and is not shown on the site. The older 3D network is used only by the prepared-volume API, which the site does not offer.
- **Grad-CAM** colours are limited to the brain; `gradcam_inside_brain` records the share of each map that lay inside it.
- **CN vs AD:** unchanged (`regional.py`, no cognitive tests), 74 of 82.
- Website numbers come from `export_model_results.py`. The test protocol and results are in `../hybrid_dl_upgrade_v1/final_results`.

The website now has a raw/static-AV45 upload workflow. Read [the v3 raw-pipeline guide](docs/RAW_PIPELINE_V3.md) for current capabilities, external-tool setup, derived-file retention and verification limits. The v2 baseline below describes the prior prepared-input implementation; its statements that raw processing/EAI are not implemented are superseded by v3. Actual raw-patient end-to-end validation remains blocked by missing model assets and processing environments.

---

# NeuroInsight — multimodal research platform

React/TypeScript website and a local FastAPI service for paired full 3D MRI, amyloid PET and clinical assessments. Source: **`D:\NeuroInsight New\NeuroInsight_Web_Portal_v1`**. Original models, training code, dataset, frozen manifests and test imaging are preserved.

## Implementation and verification boundary

Implemented: landing page, prediction workspace, service settings, real job history, status/result pages, research and methodology; React/TypeScript/Vite/Tailwind/Framer Motion/Lucide/React Router/React Hook Form/Zod/Recharts; FastAPI/Pydantic validation, a single background worker, actual stage reporting, PostgreSQL records (SQLAlchemy 2.0 + Alembic + psycopg 3), idempotency and upload cleanup.

The original `training541_tensors_v1/tensor541.py::make_tensors` is imported read-only and SHA256-pinned for reviewed NIfTI preparation. No new normalization or resizing method is introduced. Prepared `.npy` inputs use the original tensor contract.

The existing MRI and clinical members load in the isolated audited runtime. An **actual clinical forward pass** reproduced the frozen reference probabilities. This is not full multimodal integration.

**Full real-model API/browser inference remains unverified:** the local canonical ensemble, required original PET checkpoint and authentic prepared reference MRI/PET files are absent. Hashing all 38 local Keras files found no equivalent canonical export. No alternative model or fake result is substituted. See `AUDIT_REPORT.json`, `MODEL_ARTIFACT_SEARCH.json`, `MEMBER_LOAD_AUDIT.json`, `QA_REPORT_V2.json`.

Raw DICOM conversion, skull stripping, automatic registration and upstream PET smoothing/reference normalization are not connected. The NIfTI route starts after those steps have been reviewed and requires a brain mask and cerebellar ROI. New-case explanations are not generated; existing maps remain bound to their original inputs/model/target. Hosted publication is a private workflow preview, not a public patient service.

## Actual clinical contract

The brief's seven-feature statement differs from the source code. The frozen model takes **six raw fields → 15 encoded values**, confirmed by the loaded clinical model `(None,15)`:

| Raw field / form order | Allowed value |
|---|---|
| age | years, 18–120 |
| sex | original source category 1 or 2; no invented male/female mapping |
| mmse | 0–30 |
| adas_cog13 | 0–85 |
| cdr_global | 0, 0.5, 1, 2, 3; global rating, not sum-of-boxes |
| apoe4 | 0, 1 or 2 ε4 alleles |

Every JSON key is required; unavailable measurements are explicitly `null`. No default clinical scores are invented. Encoded order: four scaled continuous values (age/MMSE/ADAS13/CDR), their four missing flags, sex 1/2 plus unknown, APOE4 0/1/2 plus unknown. Imputation/scaling uses the original training medians/means/stds. Exact values are in `backend/neuroinsight/contract.json` and the Methodology page. Cognitive assessments are diagnostically dependent.

## Structure and request flow

```text
frontend/src/components,layouts,pages,services,test/
frontend/src/model-contract.json     code-derived scientific schema
frontend/public/legacy/              preserved v1 demo
backend/main.py                     ASGI entrypoint
backend/alembic.ini                 Alembic migration configuration
backend/alembic/                    schema version migrations
backend/neuroinsight/
  api.py settings.py schemas.py      API/config/strict metadata
  database.py models.py              SQLAlchemy 2.0 engine, sessions, ORM models
  store.py jobs.py                   PostgreSQL repository / inference worker
  preprocessing.py contract.json    pinned original tensor function
backend/model_adapter.py            original Keras export and parity gate
backend/validation.py                NPY header/numerical validation
backend/app.py                      preserved v1 synchronous API
backend/tests/                      PostgreSQL, controller, preparation tests
dist/                               built website; no model weights or scans
runtime/                            ignored local assets/uploads/history (backup)/logs
Start_Local.ps1
.env.example                        sample database and environment config
```

Browser inputs → backend content/schema/hash checks → queued job → original tensor preparation if needed → frozen clinical encoder → startup-loaded multimodal model → CN/MCI/AD probabilities/provenance → results UI. Upload percentages are actual transferred bytes. Inference stages are reported without invented percentages. A stopped server marks unfinished jobs interrupted; it does not claim automatic resumption of a native model call.

## Installation (PowerShell)

Prerequisites: Node 22.12+ (verified 22.15.0), Python 3.12, sufficient RAM for full 3D inference. Native Windows uses CPU for this TensorFlow version; full-model latency is not measured. An isolated `.venv` has already been installed in this workspace; the global environment was not changed.

```powershell
Set-Location -LiteralPath 'D:\NeuroInsight New\NeuroInsight_Web_Portal_v1'
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt -r backend\requirements-test.txt
npm --prefix frontend ci
npm --prefix frontend run build
```

Scientific pins: TensorFlow 2.21.0, Keras 3.13.2, NumPy 2.1.3. `backend/requirements.lock.txt` records the installed/tested full environment. Use that lock for exact reproduction.

## Import the missing existing assets — no retraining

1. Open `NeuroInsight_Export_WebAssets_DRIVE_CPU.ipynb` in Colab, CPU runtime, and run its two cells. It reads existing files from `MyDrive/NeuroInsight New`, verifies the canonical export and one frozen validation reference, and downloads **`NeuroInsight_Web_ModelAssets.zip`**. No model is trained or executed; no test imaging is read. Existing exports are preserved.
2. Save the ZIP under `D:\NeuroInsight New` and import it:

```powershell
.\.venv\Scripts\python.exe backend\install_assets.py 'D:\NeuroInsight New\NeuroInsight_Web_ModelAssets.zip'
```

The importer verifies pinned hashes, preserves matching prior assets, creates the reference fixture with the original clinical encoder, and writes `runtime/model_assets/PATHS.json`. Review the reference case and preparation record before a browser submission.

The authentic export is `best_models_late_fusion_xai_v2/native_verification/FIXED_PRIMARY_ENSEMBLE.keras`, SHA256 **`6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe`**. Do not substitute the older `final_ensemble_v1/ENSEMBLE.keras`: it has a different hash/architecture.

## Database configuration (PostgreSQL)

The application uses **PostgreSQL 16+** with **SQLAlchemy 2.0**, **Alembic**, and **psycopg 3**.
Legacy SQLite databases in `runtime/platform/history.sqlite3` are retained as static backups and are no longer accessed by active runtime code.

1. Copy the example configuration to `.env` (this file is excluded from Git):
   ```powershell
   Copy-Item .env.example .env
   ```
2. Configure `DATABASE_URL` in `.env`:
   ```env
   DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/neuroinsight_db
   ```
3. Run schema migrations using Alembic:
   ```powershell
   Push-Location backend
   ..\.venv\Scripts\python.exe -m alembic upgrade head
   Pop-Location
   ```

A dedicated test database (`neuroinsight_test_db`) is automatically utilized during Pytest suite runs, ensuring production data isolation.

## Launch locally

Create an operator token in the current PowerShell session; keep it private:

```powershell
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$tokenBytes = New-Object byte[] 32
$rng.GetBytes($tokenBytes)
$env:NEURO_SERVICE_TOKEN = [Convert]::ToBase64String($tokenBytes)
$rng.Dispose()
.\Start_Local.ps1
```

The launcher reads verified `PATHS.json` when present, starts the built website at **`http://127.0.0.1:4173`** and API at **`http://127.0.0.1:8000`**, and binds both to loopback. In Service connection, enter that API origin and your token. Reload/disconnect clears the tab token; reconnect to retrieve actual local history.

Without authentic model assets and a passed startup reference forward pass, health remains explicitly not-ready and submissions return **503**. Never relax these gates to manufacture a result. `backend/.env.example` lists configuration; it is documentation only, not automatically loaded. Manual inference configuration uses `NEURO_ENABLE_PREPARED_INFERENCE=1`, frozen model/package paths, reference path/hash and the pinned preparation ID.

Separate terminal commands, after setting the token:

```powershell
# Frontend development, project root
npm --prefix frontend run dev

# API, project root
Set-Location backend
..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000 --workers 1 --no-access-log
```

Use **one API worker**. Multiple API processes are not supported by this local queue. For a static local build use the launcher; for a development frontend use Vite. The deployed HTTPS preview may be blocked by browser local-network rules when calling loopback HTTP; the local website + local API is the first supported workflow.

## API and input restrictions

All endpoints require `Authorization: Bearer <operator-token>`. Do not put credentials in URLs.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | readiness/capabilities |
| GET | `/api/model-info` | exact model and input schema |
| POST | `/api/predictions` | multipart creation; `Idempotency-Key` required; returns 202/job ID |
| GET | `/api/predictions` | operator's actual recent jobs |
| GET | `/api/predictions/{id}/status` | actual stage/status |
| GET | `/api/predictions/{id}` | status and completed result |
| GET | `/api/predictions/{id}/report` | completed JSON report |
| GET | `/api/preparation-template` | review record template |
| GET | `/api/docs`, `/api/openapi.json` | authenticated API documentation/schema |

For Swagger, send the bearer header on both docs and schema requests using an authenticated client; a plain browser link cannot propagate it automatically. No token is embedded in a docs URL. Previous `/v1/health`, `/v1/predict` and the UI at `/legacy/index.html` remain available.

**Prepared tensors:** `.npy`, C-order float32, `(128,128,128,1)`, finite/nonconstant, ≤8.5 MB each. The backend validates the header before allocating, rejects incompatible dimensions/object data/trailing bytes, and does no extra resizing/normalization.

**Reviewed NIfTI:** `.nii`/`.nii.gz` MRI, already nominal-8-mm/reference-ratio PET, brain mask and cerebellar ROI; ≤70 MiB each; declared 3D images ≤256³ voxels. Original preparation checks common geometry, ROI support and field-of-view margin and preserves LPS/ZYX1 ordering. Dynamic PET conversion/averaging is not implemented here.

Total request ≤290 MiB (including chunked bodies), preparation JSON ≤64 KiB, clinical JSON ≤4 KiB. Review metadata binds case/pipeline IDs, passed review flags and file hashes. A reviewer attestation is not an independently verified digital signature. Matching hashes/geometry cannot establish biological subject identity; upstream paired-subject review is required.

## Retention, security and failure behavior

- Controlled local operator token, not public patient accounts or a multi-tenant clinical service. No regulatory-compliance claim.
- Generated upload paths under `runtime/platform/uploads`; incoming filenames never become directory paths. No raw clinical values or imaging contents in application logs or database.
- Uploads/metadata are removed before completed/failed status is exposed. Restart clears prior uploads and marks unfinished jobs interrupted. Native model calls are serialized, not force-killed unsafely; an operator must restart a hung service.
- PostgreSQL retains study code, timestamps, status, model scores, missing-field names, hashes and preparation metrics for `NEURO_RETENTION_HOURS` (default 24; 720 is 30 days), checked on access/startup. Temporary clinical data resides in worker memory until completion; no forensic memory-wipe claim.
- Connection/status calls have 15-second deadlines; upload admission has a 180-second browser timeout. Accepted jobs continue after browser disconnect. Retry unchanged inputs under the same idempotency key; changed inputs under an old key return 409. Queue capacity: three pending/running jobs.
- Explicit CORS, no cached API results, token in tab memory only. Local ports stay on loopback. Remote deployment requires an appropriate HTTPS compute service and identity/access design; do not expose the development port directly.

## Verification commands

```powershell
npm --prefix frontend test
npm --prefix frontend run build
Push-Location backend
..\.venv\Scripts\python.exe -B -m pytest tests -q
Pop-Location
.\.venv\Scripts\python.exe -B backend\audit_members.py
```

Controller tests use explicitly synthetic volumes and a fixture adapter; they are not model integration evidence. The separate **`test_real_integration.py` uses only the actual model** and skips while its authentic assets are missing. After import, run it, then submit the reference through the browser and compare the report. A skipped test is not a pass.

NIfTI adapter tests compare direct original-function execution to the wrapper on synthetic physical-space images, checking array order and preservation of PET normalization. Exact reproduction from real upstream NIfTI remains pending authentic inputs. Browser screenshots and UI checks are reported separately in the QA report.

## Research boundaries

Actual model: frozen MedicalNet/PCA32-logistic MRI branch, original compact 3D PET CNN, clinical MLP. Fixed probability fusion: 0.1/0.2/0.7. These weights are not causal feature importance.

Historical reused-development results: combined **67/82 = 81.71%, macro-F1 0.80809**; clinical-only **71/82 = 86.59%, macro-F1 0.86315**. The combined model did not outperform clinical-only. Cognitive assessments overlap diagnostic criteria; outputs are uncalibrated research scores, not a diagnosis. No new test evaluation or independent clinical clearance is claimed. No cached explanation is attached to a new case.

## Troubleshooting

- **Model pending/503:** import genuine assets and confirm runtime/reference gates. Do not replace the export or disable integrity checks.
- **401:** use the same strong token in API environment and website connection; never post it in chat.
- **422:** check content/shape, all six explicit clinical keys, case ID, preparation flags/version/hashes.
- **409:** check the existing job/queue; changed inputs need a new request key (the UI generates one when inputs change).
- **CORS:** `127.0.0.1` and `localhost` are different origins. Use the documented origin consistently.
- **Port occupied:** the launcher refuses to replace unrelated listeners. Stop the previous instance or choose other local ports.
- **No native-Windows GPU:** CPU is supported; full-model latency is unmeasured. No system GPU changes are necessary for the preview.

References: [Vite](https://vite.dev/guide/), [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite), [FastAPI background work](https://fastapi.tiangolo.com/tutorial/background-tasks/). A larger multi-user installation needs a separate production execution architecture.
