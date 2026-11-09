# Raw upload → preprocessing → .npy → prediction → EAI

## Implemented flow

The default prediction route now accepts **unregistered / unmasked 3D T1 MRI and static or already averaged attenuation-corrected AV45 PET**. Each modality may be `.nii`, `.nii.gz`, or a ZIP containing exactly one DICOM series. Verified effective PET source resolution must be 6 or 8 mm FWHM; voxel spacing / slice thickness is not treated as resolution. Unknown tracers, unknown resolution and dynamic PET are not silently converted into compatible data.

The worker performs:

1. Content / size / 3D checks. DICOM ZIPs are safely unpacked into generated filenames and converted with hash-pinned dcm2niix. When both DICOM IDs are present their hashes must match; NIfTI pairing relies on explicit researcher attestation.
2. Original SynthStrip MRI mask generation using the configured original script and weights.
3. Original SynthSeg v1 segmentation on the project’s mask-preserving crop with a 16 mm margin. The backend maps the result back to the MRI grid and checks cerebellar labels **8 and 47** against the original mask.
4. Original two-start SimpleITK rigid PET–MRI registration. Quality flags stop automatic prediction instead of declaring successful alignment.
5. Original `training541_preparation_v1/prepare_inputs.py::run`: native-grid Gaussian quadrature to nominal 8 mm, transform into MRI space, accepted cerebellar-ROI reference normalization. No sharpening from 8 to 6 mm.
6. Original `training541_tensors_v1/tensor541.py::make_tensors`: physical 2 mm grid, 128³ full-volume coverage, original MRI P1/P99 clipping and brain z-score, PET preservation and analysis masking. Saves `mri.npy`, `pet.npy` and the exact analysis mask.
7. Actual frozen multimodal model inference with the unchanged six-field / 15-encoded-value clinical vector.
8. When requested: fresh MRI/PET **16-voxel (32 mm) signed reference-occlusion maps**, under smooth and zero references, and exact grouped clinical Shapley with the original 32 training backgrounds / 64 coalitions. These target the current actual predicted class, not a cached example.

Image outputs are three-plane previews of full 3D NPZ maps. Patch responses are coarse and reference-dependent, not additive voxel attributions. New-case independent deletion/insertion controls and clinical/anatomical validation are not claimed. Clinical cognitive diagnostic dependence remains disclosed.

## What is verified versus blocked

The raw route, generated tensors, source-function reuse, artifact authorization and EAI arithmetic have synthetic unit/integration-contract tests. A synthetic aligned case exercises original smoothing/reference normalization and tensor generation. A synthetic model fixture exercises fresh 3D maps, clinical additivity and target binding. **These do not establish real-patient pipeline validity.**

The workstation has the verified canonical ensemble and prepared reference assets. The actual prepared-case API check passed for validation case `041_S_6786`. On Windows, the launcher disables oneDNN for the frozen inference process to satisfy the existing parity check. The separate SynthSeg subprocess uses oneDNN on Windows. SynthStrip and SynthSeg each produced outputs on this validation MRI, and dcm2niix is configured. The raw NIfTI API check for the same validation case completed preprocessing, tensor generation, prediction, and fresh MRI, PET and clinical EAI. See `runtime/real_raw_integration/RAW_VALIDATION_RESULT.json`. This is a single validation case.

Dynamic PET requires its original frame/timing/orientation workflow and is rejected in this release. A DICOM series is not assumed to be static merely because it has one UID; the converted NIfTI must actually be 3D. DICOM PET must contain attenuation-correction metadata. T1 scan selection, source-resolution metadata and pairing still require appropriate study knowledge. Automatic registration cannot establish left/right identity or replace visual review; result provenance explicitly retains `actual_visual_review_completed: false`.

## Configure the existing processing tools

Keep the inference `.venv` unchanged apart from `backend/requirements.txt`. SynthStrip and SynthSeg execute in **separate operator-configured environments**. Do not load legacy SynthSeg into the inference TensorFlow/Keras environment. Use the same original SynthSeg v1 source/model definition used in NeuroInsight. Its `models/synthseg_1.0.h5` must be inside the corresponding source tree. Example configuration: `backend/raw_tools.example.json`.

The following operator CLI creates a hash-pinned profile; use actual already installed tool paths:

```powershell
Set-Location -LiteralPath 'D:\NeuroInsight New\NeuroInsight_Web_Portal_v1'
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
.\.venv\Scripts\python.exe backend\configure_raw_tools.py `
  --synthstrip-python 'C:\PATH\TO\synthstrip_env\python.exe' `
  --synthstrip-script 'D:\NeuroInsight New\TOOLS\mri_synthstrip.py' `
  --synthstrip-model 'D:\NeuroInsight New\TOOLS\synthstrip.1.pt' `
  --synthseg-python 'C:\PATH\TO\original_synthseg_env\python.exe' `
  --synthseg-script 'D:\NeuroInsight New\Colab_registration\reference_region_pilot_v1\SynthSeg_source\scripts\commands\SynthSeg_predict.py' `
  --synthseg-model 'D:\NeuroInsight New\Colab_registration\reference_region_pilot_v1\SynthSeg_source\models\synthseg_1.0.h5' `
  --dcm2niix 'D:\NeuroInsight New\TOOLS\dcm2niix.exe'
```

The output is `runtime/platform/raw_tools.json`. `NEURO_RAW_TOOLS_PROFILE` can select another operator-controlled profile under the project's deployment arrangement. This is never an end-user-uploaded command file. Executables are invoked without a shell. Scripts / model files are hash-checked; tool stdout/stderr is not saved because external tools can print sensitive source metadata. A tool may fail or time out; no substitute mask, ROI, tensor or model result is invented.

Official tool information: [SynthStrip](https://surfer.nmr.mgh.harvard.edu/docs/synthstrip/), [SynthSeg](https://surfer.nmr.mgh.harvard.edu/fswiki/SynthSeg), [dcm2niix](https://github.com/rordenlab/dcm2niix). Reuse the project's validated versions rather than automatically changing model definitions. Tool-profile configuration is not proof that those tools passed a real-case smoke test.

## Model assets and launch

The previous CPU export notebook remains the way to materialize the existing canonical model and reference inputs without retraining:

`NeuroInsight_Export_WebAssets_DRIVE_CPU.ipynb` → `NeuroInsight_Web_ModelAssets.zip` → `backend/install_assets.py`.

Then use `Start_Local.ps1` and the existing operator token procedure in the main setup guide. Startup must pass the actual model reference gate. Raw processing also requires a valid processing-tool profile. The health response separately reports `ready`, `raw_scan_preprocessing` and `new_case_explanations`. Missing prerequisites give an explicit error, not a successful prediction.

## API and retention additions

`POST /api/predictions`: multipart fields `mode=raw`, MRI/PET uploads, case ID, all six clinical keys, `preparation={}`, research acknowledgement, `explain=true` and `raw_metadata`:

```json
{"tracer":"AV45","nominal_fwhm_mm":6,"static_3d":true,"paired_subject":true,"attenuation_corrected":true,"t1_weighted_mri":true}
```

Researchers explicitly confirm these facts in the website. No default resolution is selected. Prepared / reviewed routes remain available; the raw route no longer asks users to create masks or manually upload a preparation JSON.

Authenticated endpoints:

- `GET /api/predictions/{id}/artifacts` lists retained outputs.
- `GET /api/predictions/{id}/artifacts/{name}` serves a whitelisted artifact to the authorized operator.

Original uploads, temporary DICOM extraction and intermediate raw NIfTI files are removed at completion/failure. Derived masked `.npy`, QC previews, EAI 3D arrays and explanation reports are retained locally for **24 hours** alongside the prediction record, then purged on access/startup. These are sensitive research data and remain protected by the local operator token. They are not published with the website.

EAI may require many full 3D forward passes and can take much longer than classification on CPU. Real patch counts and completed patch numbers are reported; no inference completion percentage is fabricated. If EAI fails, the successful prediction is preserved, the explanation is marked failed and incomplete preview maps are removed. No old map is substituted. Interrupted jobs remain explicitly interrupted under the existing restart policy.

## Verification

```powershell
npm --prefix frontend test
npm --prefix frontend run build
Push-Location backend
..\.venv\Scripts\python.exe -B -m pytest tests -q
Pop-Location
```

After configuring the genuine tools and importing the model, run one real paired case, inspect registration/ROI/tensor QC, compare prepared outputs with the established pipeline, and then verify the actual prediction and its EAI input/model/target hashes. This remaining real-case validation is not marked passed by the synthetic tests.
