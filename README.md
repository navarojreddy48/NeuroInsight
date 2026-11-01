# NeuroInsight research web portal

First browser-based workflow for researchers and clinicians using paired MRI/PET plus clinical assessments. All source is in `D:\NeuroInsight New\NeuroInsight_Web_Portal_v1`. Existing models, images and frozen manifests are unchanged.

## What is ready

- Responsive web interface: imaging, clinical entry, preparation-record review, service connection, result display and JSON report download.
- Authentic saved example: CN 0.6410650015, MCI 0.2953813374, AD 0.0635536760 from the previously verified prepared research case. It is labelled as an example and never substituted for a submitted case.
- FastAPI controller: token authentication before multipart parsing, request/file limits, explicit CORS, strict full-volume/clinical checks, preparation hashes, one inference at a time, no response caching and no stored patient history.
- Frozen Keras model adapter with exact software/model/encoder checks and a real reference-case parity requirement before readiness. No training or custom per-request model deserialization.
- Local workstation launcher and isolated-environment setup. The default launcher binds both services to loopback only.

## What is not completed

Actual model execution through the new API has NOT run. It requires the original frozen model, original software package, prepared reference inputs, isolated audited runtime and an operator-approved preparation pipeline. New raw DICOM/NIfTI conversion, registration, masking and PET normalization are not implemented by this website. New-case explanations are not generated. The existing nine-case demo and explanations are not a new-patient pipeline.

The initial hosted website is owner-private. It is a workflow preview, not a public clinical prediction service. Local access tokens are a controlled operator mechanism, not a multi-user account system. Patient-facing deployment would still require authenticated user accounts/roles, study-specific governance, encrypted transport, operational monitoring and prospective validation.

## Local workstation setup (PowerShell)

Use a separate virtual environment; do not modify the existing project environment:

```powershell
Set-Location -LiteralPath 'D:\NeuroInsight New\NeuroInsight_Web_Portal_v1'
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
```

Get the existing files from your Drive `NeuroInsight New` folder; preserve originals:

1. `best_models_late_fusion_xai_v2/native_verification/FIXED_PRIMARY_ENSEMBLE.keras` (SHA256 `6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe`).
2. The verified extracted `NeuroInsight_CombinedModel_XAI_v2_Package.zip` software package, including `PAYLOAD_SHA256.json`, `LEGACY_CLINICAL_ENCODER.json`, `VALIDATION82_MANIFEST.json`, `clinical_encoder.py`, and every payload-listed file. The model export is separate from this package.
3. Existing prepared MRI/PET reference tensors for frozen case `041_S_6786`, at the relative paths in the frozen manifest. Copy them beneath a local project base without editing them.

Build the parity fixture with the existing prepared files (no model is run by this command):

```powershell
.\.venv\Scripts\python.exe backend\prepare_reference.py --base 'D:\NeuroInsight New' --package 'D:\NeuroInsight New\YOUR_EXTRACTED_ORIGINAL_PACKAGE' --out 'D:\NeuroInsight New\NeuroInsight_Web_Portal_v1\runtime\verified_reference.npz'
```

Set configuration in the current PowerShell session, using actual paths and the SHA printed above. Do not put real tokens in source control or send them in chat. `backend/.env.example` lists all variables; environment files are not automatically loaded.

```powershell
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$tokenBytes = New-Object byte[] 32
$rng.GetBytes($tokenBytes)
$env:NEURO_SERVICE_TOKEN = [Convert]::ToBase64String($tokenBytes)
$rng.Dispose()
$env:NEURO_MODEL_PATH = 'D:\NeuroInsight New\YOUR_MODEL_FOLDER\FIXED_PRIMARY_ENSEMBLE.keras'
$env:NEURO_MODEL_PACKAGE = 'D:\NeuroInsight New\YOUR_EXTRACTED_ORIGINAL_PACKAGE'
$env:NEURO_REFERENCE_NPZ = 'D:\NeuroInsight New\NeuroInsight_Web_Portal_v1\runtime\verified_reference.npz'
$env:NEURO_REFERENCE_SHA256 = 'THE_SHA256_PRINTED_BY_PREPARE_REFERENCE'
$env:NEURO_APPROVED_PIPELINE_ID = 'YOUR_REVIEWED_PREPARATION_PIPELINE_ID'
# Enable only after the upstream preparation pipeline has been reviewed for these inputs.
$env:NEURO_ENABLE_PREPARED_INFERENCE = '1'
.\Start_Local.ps1
```

Open `http://127.0.0.1:4173` in the SAME workstation's browser. In Service connection, use `http://127.0.0.1:8000` and your local token. The token is kept only in that tab's memory and cleared on disconnect/reload. If startup checks fail, health remains not-ready and submissions return 503. Inspect `runtime/api.err.log` locally; do not publish logs with private paths or credentials. CPU execution is supported; latency and memory use are unmeasured. This release must not be launched with multiple API workers.

The deployed HTTPS preview may encounter browser restrictions when contacting a loopback HTTP service. The local browser workflow above is the first supported path. Remote users require a separately hosted HTTPS service and an appropriate identity/access design; do not expose the local development port directly.

## Input requirements

MRI and PET: **full 3D** C-order float32 arrays shaped `(128,128,128,1)`, saved as `.npy`, finite and nonconstant, exactly prepared by the approved pipeline. Header/numerical tests do NOT establish spatial alignment, normalization correctness or biological identity. Those require upstream review. The preparation JSON binds case ID, pipeline ID and actual file hashes; it is a documented reviewer attestation, not a digital signature or independent QC.

Clinical raw fields: `age`, `sex`, `mmse`, `adas_cog13`, `cdr_global`, `apoe4`. A blank maps to null and the original frozen encoder's training-fitted imputation/missing flags. Sex uses the original numeric source categories 1/2; no unverified male/female mapping is invented. Clinical values must be recorded for the intended assessment context. The model's clinical branch contains 15 encoded inputs. Review all-missing or unusual clinical input patterns scientifically; form range checks do not establish distributional validity.

Use `dist/preparation-record.example.json` as a template; placeholder hashes/pipeline IDs are rejected. Hash files with `Get-FileHash -Algorithm SHA256`, then enter lowercase hashes. Both scans must belong to the same de-identified case; files named similarly are not sufficient evidence.

## Model and evidence

Actual frozen architecture: MRI MedicalNet features/PCA-logistic head, compact 3D PET CNN, clinical MLP; fixed probability fusion 0.1/0.2/0.7. This is not the earlier proposed ResNet50/CBAM/Swin design.

Combined accuracy 67/82 = 81.71%; clinical-only 71/82 = 86.59% on a heavily reused development partition. These are historical development results, not independent new-user validation. Cognitive inputs MMSE/ADAS-Cog/CDR are diagnostically dependent. Scores are not calibrated clinical risk. A downloaded report is a research model output, not a diagnosis.

The website never reuses a saved MRI/PET attribution map for a new case. Its result explicitly reports `explanations.status = not_generated`.

## Checks

```powershell
node test_frontend.mjs
Push-Location backend
python -B -m unittest test_backend.py -v
Pop-Location
```

Controller tests use synthetic tensors and a labelled fixture model. They do not execute the frozen model or demonstrate medical performance. See `QA_REPORT.json` for actual checks and pending deployment/inference steps.

Technical implementation references: [FastAPI multipart files](https://fastapi.tiangolo.com/tutorial/request-files/) and [explicit CORS origins](https://fastapi.tiangolo.com/tutorial/cors/).
