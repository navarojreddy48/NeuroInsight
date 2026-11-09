# NeuroInsight Project Technical Analysis

**Evidence-based implementation and research report**  
**Project:** NeuroInsight local research portal  
**Reviewed:** 2026-11-09  
**Scope:** Local source checkout and available runtime artifacts. This report documents the implementation; it does not claim clinical validation or cohort-level model performance.

## Abstract

NeuroInsight is a private, local-first research application for processing paired structural MRI and static amyloid PET, combining the resulting imaging inputs with structured clinical variables, producing a frozen three-class CN/MCI/AD model output, and optionally generating coarse input-attribution explanations. The inspected V3 implementation includes a FastAPI service, React/TypeScript client, SQLite job tracking, raw NIfTI/DICOM preprocessing, reviewed/prepared-input paths, and a frozen ensemble. A raw-data integration artifact documents one completed case, including successful preprocessing, inference, explanations, and checksummed outputs. This is an integration result for one case, not a validation study. The available sources do not establish independent test performance, clinical utility, or generalization to new populations. The report describes what is implemented, identifies evidence gaps, and provides a publication outline that avoids unsupported claims.

**Keywords:** Alzheimer's disease, multimodal learning, MRI, PET, clinical data, explainable AI, research software, data provenance.

## 1. Introduction

Alzheimer's disease research commonly combines structural and molecular imaging with cognitive and demographic measurements. The project aims to provide a local research workflow that accepts paired MRI/PET inputs, applies documented preprocessing, and returns model probabilities for cognitively normal (CN), mild cognitive impairment (MCI), and Alzheimer's disease (AD). The intended first users are researchers or clinicians submitting paired scans. The current deployment target is a local research workstation; the hosted private site is frontend-only and is not evidence of a publicly deployed inference service.

The central engineering problem is reproducibility across upload, conversion, registration, masking, tensor construction, inference, and explanation. A prediction is only interpretable when these steps preserve modality alignment and when the clinical feature transformation exactly matches the frozen model. The portal therefore maintains separate raw, prepared-array, and reviewed-image input routes, attaches processing status to a job, and preserves checksummed artifacts for audit.

### Objectives and reported contributions

The implemented objectives supported by source evidence are:

1. Provide an authenticated local API and browser workflow for a research case.
2. Accept paired 3D T1 MRI and static/already averaged attenuation-corrected AV45 PET, with documented preprocessing for raw inputs.
3. Construct masked 128×128×128 float32 MRI and PET tensors and a clinical vector compatible with the frozen ensemble.
4. Produce three-class probabilities and optionally generate MRI/PET and clinical attribution artifacts.
5. Retain job state, status, errors, result references, and idempotency metadata in a local SQLite database.

These are software capabilities, not evidence that the model diagnoses disease or meets a target accuracy.

## 2. Related-work framing

The project sits at the intersection of multimodal neuroimaging classification, clinical-feature fusion, reproducible medical-image preprocessing, and post-hoc explanation. A manuscript should review (a) MRI-based structural classification, (b) amyloid PET classification and MRI/PET fusion, (c) cognitive/demographic predictors and diagnostic-label dependence, (d) external validation and subject-level splitting, and (e) faithfulness and stability limitations of saliency and feature attribution.

No bibliography was verified as part of this source inspection. Therefore, this report does not invent citations or state a literature-derived novelty claim. Before submission, identify and cite primary peer-reviewed sources for each method, the exact frozen model backbones, the imaging preprocessing tools, and the selected explanation algorithms. Distinguish a software integration contribution from a new model or clinical finding.

## 3. Existing and proposed system

### Existing workflow

The project history includes earlier V2 material and a later V3 raw-input implementation. The current V3 status record and raw validation report are the strongest evidence for implemented behavior. Some README paragraphs retain older status statements that say raw processing or full-model integration is unverified; those statements conflict with the V3 status and runtime artifacts and should be treated as historical/stale documentation, not as current runtime evidence.

### Current system

The user submits a de-identified case code, paired imaging inputs, clinical variables, and a modality-specific clinical-target/dependence acknowledgement. The API creates or resumes a local job, validates inputs, runs the applicable conversion/preprocessing route, invokes the frozen model adapter, and stores the result/status. For eligible raw or reviewed inputs, the service can produce MRI/PET occlusion and clinical grouped-attribution artifacts. Prepared `.npy` input has a separate route and does not generate the same fresh explanation outputs.

### Intended deployment boundary

The implemented inference service is local-first. The available status record marks public service readiness false. The report and model artifacts are not to be published or uploaded. Any future network deployment requires a separate security, privacy, reliability, and clinical-governance review.

## 4. Technology stack and components

| Layer | Observed implementation | Role |
|---|---|---|
| User interface | React, TypeScript, Vite, Tailwind | Case submission, input mode, clinical fields, job status and results |
| API | Python FastAPI | Authenticated health/model metadata, jobs, prediction, reports and artifacts |
| Persistence | SQLite | Job ownership, idempotency key, request fingerprint, case ID, lifecycle state, result/error metadata |
| Imaging | NIfTI handling, pydicom, dcm2niix, SynthStrip, SynthSeg and project registration/smoothing utilities | Conversion, brain mask/segmentation, MRI/PET alignment and tensor preparation |
| Model runtime | Isolated Python environment; PyTorch model artifacts; NumPy arrays | Frozen ensemble inference and explanation calculations |
| Storage | Local project/runtime directories | Inputs and generated artifacts; checksums recorded for validated raw case |

The local runtime report records TensorFlow/Keras versions for parts of the environment, but the frozen model artifact and pipeline include PyTorch components. The exact runtime for each subtool is isolated; a paper should report the environment lockfiles and versions per process rather than describing a single undifferentiated ML stack.

## 5. System architecture

### 5.1 High-level architecture

```mermaid
flowchart LR
  U[Research user] --> UI[React and TypeScript client]
  UI -->|Bearer-authenticated API| API[FastAPI service]
  API --> JOB[Job orchestration and validation]
  JOB --> DB[(SQLite jobs)]
  JOB --> PRE[Raw or prepared preprocessing]
  PRE --> ART[(Local case artifacts)]
  PRE --> MODEL[Frozen MRI PET clinical ensemble]
  MODEL --> PRED[CN MCI AD probabilities]
  MODEL --> XAI[Optional imaging and clinical attribution]
  PRED --> DB
  XAI --> ART
  DB --> API
  ART --> API
  API --> UI
```

### 5.2 Raw imaging data flow

```mermaid
flowchart TD
  A[Paired MRI and static averaged AV45 PET] --> B{Input format}
  B -->|NIfTI| C[Validate finite 3D volume]
  B -->|DICOM ZIP| D[Check one series and convert with dcm2niix]
  C --> E[MRI brain mask and segmentation]
  D --> E
  E --> F[Map cerebellar reference labels and assess coverage]
  F --> G[Two-start rigid PET to MRI registration]
  G --> H[Registration and PET FOV checks]
  H --> I[Nominal 8 mm PET smoothing and reference normalization]
  I --> J[Physical 2 mm grid and 128 cubed tensor policy]
  J --> K[Masked float32 MRI and PET arrays plus analysis mask]
  K --> L[Frozen inference]
  L --> M[Prediction]
  L --> N[Optional fresh explanations]
```

The raw contract rejects dynamic 4D PET. PET FWHM is a declared effective acquisition/reconstruction property (6 or 8 mm); voxel spacing is not treated as FWHM. The documented pipeline uses the original nominal 8 mm smoothing policy, and any input conversion must preserve rather than silently reinterpret this setting.

### 5.3 API and persistence

The service exposes authenticated `/api` routes and the retained `/v1` compatibility route. Health endpoints are separately exposed as `/api/health` and `/v1/health`. Observed route groups include model metadata, prediction submission, job history/status/result/report/artifacts, and a template endpoint. API documentation/OpenAPI paths are also present. Authentication is bearer-token based; secrets are intentionally omitted from this report.

The SQLite `jobs` table records an ID, owner, idempotency key, request fingerprint, case ID, status, stage, created/updated times, result metadata, and error information. A unique owner-plus-idempotency constraint supports safe retries. The inspected schema does not store clinical variables as a separate normalized table; report only what is persisted by the current implementation and verify retention/deletion policy before real-world use.

### 5.4 Execution sequence

```mermaid
sequenceDiagram
  actor User
  participant UI as Browser UI
  participant API as FastAPI
  participant DB as SQLite
  participant Pipe as Preprocessor
  participant M as Frozen model
  User->>UI: Submit case, paired scans, clinical inputs
  UI->>API: Authenticated prediction request
  API->>API: Validate and fingerprint request
  API->>DB: Create or resolve idempotent job
  API->>Pipe: Convert and preprocess applicable inputs
  Pipe-->>API: Masked 3D arrays and QC metadata
  API->>M: Run frozen three-class inference
  M-->>API: Class probabilities
  opt Eligible explanation mode
    API->>M: Generate imaging and clinical attribution
    M-->>API: Attribution maps and summary
  end
  API->>DB: Persist stage and result/error metadata
  API-->>UI: Job status and result references
```

## 6. Data and preprocessing

### 6.1 Imaging inputs

The V3 raw pipeline accepts full 3D T1 MRI and static/already averaged, attenuation-corrected AV45 PET. Accepted raw formats include NIfTI and a ZIP containing one DICOM series for a modality. It rejects dynamic 4D PET. It validates finite values and bounded volume inputs, converts DICOM with dcm2niix, estimates the brain mask using the original SynthStrip path, and runs SynthSeg v1 on a mask-preserving 16 mm crop. Cerebellar cortex labels 8 and 47 are mapped back to MRI space for the reference region and coverage checks.

PET-to-MRI registration uses two rigid starts. Disagreement and field-of-view checks can flag a case for review. Smoothing and reference normalization follow the documented original policy. The resulting arrays follow a 2 mm, 128-cubed tensor policy, are float32 with trailing singleton channel in ZYX order, and are zero outside the exact analysis mask. The raw case report records array shape, finiteness, masking, registration checks, and output checksums.

### 6.2 Clinical variables

The browser collects six fields: age, sex, MMSE, ADAS-Cog13, global CDR, and APOE4 allele count. The model's preprocessing expands these into 15 encoded features. Sex uses the documented raw categories 1/2; CDR refers to global CDR, not CDR sum-of-boxes. The inspected UI enforces completeness/target checks and asks the submitter to acknowledge diagnostic dependence.

MMSE, ADAS-Cog13, and CDR are cognitively meaningful and can be closely related to the diagnostic label. Consequently, clinical-inclusive metrics must be labeled as diagnostic-assessment-dependent and should not be interpreted as imaging-only prediction or as an early screening result. A defensible study should report imaging-only, demographic/genetic-only, cognitive-only, and combined results; define prediction time; audit each field for label leakage; and report missingness, encoding, scaling/imputation fit, and training-only preprocessing. The current report does not infer those cohort-level details without the manifest and training pipeline evidence.

### 6.3 Pairing and partition integrity

The application validates a single submitted case's modality inputs and records a case identifier. This is not evidence of cohort-wide alignment or subject-level train/validation/test independence. The actual frozen training manifest, split assignments, exclusion accounting, and duplicate-subject audit must be included in a research paper before generalization claims are made.

## 7. Frozen model and explainability

### 7.1 Model composition

The inspected frozen artifact has SHA-256 `6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe` and 14,787,489 parameters. It combines three separately developed predictors: an MRI MedicalNet 3D feature extractor with PCA-32/logistic head, a Compact3D PET CNN, and a legacy clinical MLP. The documented ensemble weights are MRI 0.1, PET 0.2, clinical 0.7. The final output is a three-class probability vector for CN, MCI, and AD.

This weighted combination is the deployed frozen predictor, not a newly trained end-to-end joint network. The ensemble's clinical-heavy weighting makes the clinical dependence especially important to disclose and evaluate. The source evidence does not justify a claim that the fused model outperforms each component on an independent test set.

```mermaid
flowchart LR
  MRI[128 cubed MRI] --> ME[MedicalNet 3D features]
  ME --> PCA[PCA-32 and logistic head]
  PET[128 cubed PET] --> PE[Compact3D PET CNN]
  C[6 raw clinical fields] --> CE[15 encoded features]
  CE --> CL[Legacy clinical MLP]
  PCA --> F[Weighted probability ensemble]
  PE --> F
  CL --> F
  F --> O[CN MCI AD probabilities]
  MRI --> GM[3D occlusion attribution]
  PET --> GP[3D occlusion attribution]
  C --> SH[Grouped clinical Shapley attribution]
```

### 7.2 Explanation methods and limits

The current explanation route uses signed 16-voxel (32 mm at the 2 mm grid) patch occlusion for imaging, with fresh per-case evaluations, plus grouped clinical Shapley attribution using a 32-subject background and 64 coalitions. The raw validation artifact reports 93 patches per imaging baseline. These are coarse, reference-dependent perturbation explanations; they do not establish causal importance or clinical reasoning. The raw route may generate explanations; prepared-array input intentionally does not generate the same fresh explanation outputs. Visual anatomical review is a separate action and is not marked complete in the recorded raw run.

Claims of explanation faithfulness require independent perturbation, stability, and anatomical plausibility analyses. Explanations should always be described as model-behavior summaries, not causal mechanisms.

## 8. Functional modules

| Module | Responsibility | Evidence / boundary |
|---|---|---|
| Input and consent UI | Case code, input mode, paired scans, six clinical fields, acknowledgement | `frontend/src/pages/Predict.tsx` |
| Auth/API layer | Bearer-authenticated endpoints, input validation, orchestration | `backend/neuroinsight/api.py` |
| Raw conversion | DICOM-series validation and NIfTI conversion | `docs/RAW_PIPELINE_V3.md` |
| MRI preprocessing | Brain mask, SynthSeg labels, cerebellar reference | Original toolchain; version/environment should be pinned in publication |
| PET alignment/QC | Two-start rigid registration, disagreement and FOV flags | Automatic checks do not substitute for visual QC |
| Tensor builder | Physical grid, normalization, mask, float32 arrays | Raw validation report for one case |
| Model adapter | Frozen three-member weighted prediction | Artifact hash and parameter count recorded |
| EAI | Image patch occlusion and clinical grouped Shapley | Fresh explanation coverage limited to eligible modes |
| Job store | Lifecycle, idempotency, result/error metadata | SQLite schema in `backend/neuroinsight/store.py` |
| Local artifacts | Reports, arrays, maps, checksums | Runtime case directory; local retention policy needs definition |

## 9. Evidence and observed results

### 9.1 Verified integration evidence

The available raw validation report documents one case, `041_S_6786`, for which the raw NIfTI path completed through preprocessing, model prediction, and explanation generation. Recorded values include PET field-of-view coverage `0.999904184`, registration-start disagreement `0.028699 mm`, and no automatic hold flags. MRI/PET arrays are finite float32 of shape `(128, 128, 128, 1)` and are zero outside the exact analysis mask. The report records 12 checksummed artifacts and marks the model output as non-mock. The associated prepared integration record reports probabilities CN `0.64106297`, MCI `0.29538316`, AD `0.06355383` for that case.

The raw report explicitly records `actual_visual_review_completed: false`. The available record says the test partition was not accessed for this case, but that fact alone does not establish how the model or pipeline was trained or validated. One case demonstrates an integration path only; it cannot establish model accuracy, calibration, sensitivity, specificity, fairness, clinical safety, or generalization.

### 9.2 Checks and runtime status

The project status record marks the V3 single-case raw NIfTI path as verified and public-service readiness as false. Earlier recorded automated QA includes 16 backend tests (one deprecation warning), nine frontend tests, and a successful production build. Those are prior QA records, not rerun as part of this report. An older QA summary is stale relative to the raw V3 run and must not be used to override the current raw evidence.

### 9.3 Results that are not established

The current inspected evidence does **not** provide: a full-cohort performance report; an untouched test-set metric table for the deployed ensemble; an audited subject-level split; confidence intervals; multi-site/external validation; calibration results; demographic subgroup performance; a completed visual review for the example; or evidence of public-service readiness. Historical development accuracy figures flagged as non-independent are not test-set performance and must not be presented as such.

## 10. Security, privacy, and operational considerations

The deployment intent is a local workstation and the service requires bearer authentication on prediction/job APIs. The reviewed report omits credentials and user-specific contact data. Before real use, document local file permissions, token issuance/rotation, request-size limits, audit-log exposure, retention/deletion, backup, encryption at rest, software supply-chain pins, and failure recovery. De-identified study codes should be used; avoid placing direct identifiers in case names or logs. No public deployment or external upload is supported by the reviewed status.

## 11. Limitations

1. Only one raw case is evidenced end-to-end; no cohort-level or external validation is established.
2. The frozen ensemble is clinical-heavy (weights 0.7 clinical, 0.2 PET, 0.1 MRI), so cognitive assessment may carry diagnostic dependence.
3. The MRI, PET, and clinical members were separately developed; the inspected evidence does not show end-to-end joint multimodal training.
4. Clinical encoding and 15-feature expansion are documented, but cohort-wide missingness/imputation and split-fitted transformation evidence must be tied to training artifacts.
5. Automatic registration metrics cannot replace qualified visual QC; the one raw case's visual review is explicitly incomplete.
6. Patch occlusion and grouped Shapley values are coarse and background/reference-dependent; no causal interpretation follows.
7. Several README passages are stale relative to V3 status artifacts; documentation should be reconciled before release.
8. Public-service readiness is false; the local research portal must not be represented as a clinically deployed diagnostic service.

## 12. Conclusion and future work

NeuroInsight currently has a documented local research portal and a verified single-case raw NIfTI-to-output integration path around a frozen MRI/PET/clinical ensemble. The strongest next steps are to reconcile stale documentation, complete and record visual QC for the demonstrated case, retrieve and audit the frozen cohort manifest and split construction, and run a prespecified evaluation on an untouched independent test set. Report imaging and clinical ablations with explicit cognitive-assessment dependence, then evaluate calibration, confidence intervals, subgroup behavior, and external generalization. Only after those steps should the team consider broader release or clinical claims.

## 13. IEEE-style manuscript outline

1. **Title:** A Local Multimodal MRI, PET, and Clinical Research Pipeline for Explainable CN/MCI/AD Classification (revise to match actual study claims).
2. **Abstract:** State design, cohort, split, methods, measured results, and limitations; do not use the one-case integration output as performance evidence.
3. **Index Terms:** Alzheimer's disease, multimodal learning, MRI, PET, clinical assessment, explainable AI.
4. **Introduction:** Research problem, intended workflow, contributions and non-clinical scope.
5. **Related Work:** MRI, PET, multimodal fusion, cognitive assessments, validation, explainability; cite verified primary sources.
6. **Materials and Methods:** Cohort/provenance, inclusion criteria, labels, preprocessing, clinical variables, split independence, frozen member models, fusion rule, explanation algorithms, software/hardware.
7. **Experimental Design:** Training/validation/test protocol, baselines and ablations, leakage controls, prespecified metrics, confidence intervals, calibration and subgroup analyses.
8. **Results:** Cohort flow and QC, class counts, ablation table, confusion matrices, per-class metrics, calibration, explanation stability; include only executed experiments.
9. **Discussion:** Interpretation, cognitive-label dependence, comparison with cited work, limitations, deployment boundary.
10. **Conclusion:** Evidence-bounded summary and next studies.
11. **Declarations:** Data availability, code/model availability, ethics/consent, conflicts, funding, and limitations as applicable.

## 14. Missing evidence and actions before a defensible paper

| Needed item | Why it matters | Status in inspected evidence |
|---|---|---|
| Frozen training manifest and subject-level split | Proves cohort size, alignment, and split independence | Not established by current runtime case record |
| Cohort flow and exclusions | Reproducible denominators and QC accounting | Missing here |
| Exact member-model training configs/checkpoints | Reproducibility and lineage | Frozen inference artifact identified; full lineage not established here |
| Training-only clinical preprocessing | Prevents leakage from imputation/scaling/encoding | Must verify in training artifacts |
| Independent untouched test metrics | Measures generalization | Not present in reviewed evidence |
| Baseline/ablation metrics for the frozen ensemble | Establishes incremental modality value | Not present here |
| Visual QC completion and reviewer record | Confirms anatomical alignment | Example raw case says incomplete |
| Explanation faithfulness/stability | Supports attribution claims | Not established by the integration run |
| Current dependency lockfiles and per-tool versions | Reproducibility and security | Isolated environments noted; final paper table needed |
| Retention/deletion and security policy | Research data governance | Needs documented operational policy |
| Verified bibliography | Scholarly context | Not inspected; no citations fabricated |

## 15. Source map

- `README.md` — project entry point; includes both current V3 information and older V2 text, so read with status records.
- `PROJECT_STATUS.json` — current implementation flags and deployment boundary.
- `docs/RAW_PIPELINE_V3.md` — raw input contract, processing steps, tensor policy, and EAI limitations.
- `backend/neuroinsight/api.py` — FastAPI routes, auth, and request orchestration.
- `backend/neuroinsight/store.py` — SQLite job persistence and idempotency schema.
- `frontend/src/pages/Predict.tsx` — input modes and clinical fields.
- `REAL_MODEL_INTEGRATION.json` — prepared one-case prediction record.
- `runtime/real_raw_integration/RAW_VALIDATION_RESULT.json` — raw one-case validation, QC flags, explanation status, and artifact checksums.

**Evidence rule:** Values in this report are taken from the identified local source/runtime artifacts. Where those artifacts do not establish a result, the report labels it unverified instead of inferring or fabricating it.
