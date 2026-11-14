# NeuroInsight proposed architecture, v1
This is a new implementation of the supplied diagram, not recovered V5 code. MRI and PET use independent 3D ResNet-50 bottleneck branches (3,4,6,3), GroupNorm for batch size 1, final CBAM, 2048-to-192 channel projection and two 3D Swin blocks (window 2, shift 0 then 1, 6 heads, relative-position bias and cyclic boundary mask). Each 128-cubed input gives a 4-cubed feature grid. This is a hybrid Swin stage after ResNet, not a standalone hierarchical Swin backbone. Imaging features are pooled and concatenated with a 64-dimensional clinical encoder before a three-class head.

CDR means CDR GLOBAL. The supplied diagram did not distinguish CDR global/CDR-SB; global is the verified available field. ADAS-Cog means ADAS-Cog13. Sex and APOE4 are categorical codes; continuous fields are age, MMSE, ADAS-Cog13, CDR global. Median imputation, mean/std and category vocabulary are fitted only on the 379 training records; missing indicators and unknown-category slots are included. No MMSE/ADAS/CDR label reconstruction occurs. These predictors overlap with diagnosis assessment, so an imaging-only ablation uses identical splits and separate outputs. All labels remain inherited cohort labels, not independently date-adjudicated diagnoses.

No images are reprocessed. PET remains the prepared MRI-derived cerebellar-gray reference ratio at nominal8mm target. Proprietary ADNI reference equivalence and measured scanner PSF equality are not claimed. 2mm is voxel spacing, not PET resolution. The tensor array order ZYX is retained throughout.

## Run
1. Upload NeuroInsight_Proposed541_SMOKE_GPU.ipynb to Colab. Select GPU. Run all; choose NeuroInsight_Proposed541_Package.zip when prompted.
2. Return SMOKE_RESULT.json before a long training run. The smoke performs one real 128-cubed forward/backward/optimizer update on a training subject, discards those weights, and reports GPU peak memory.
3. After the smoke passes, NeuroInsight_Proposed541_TRAIN_GPU.ipynb launches training from scratch (or resumes LAST.pt). Same ZIP required in a new runtime. Training rehashes all 461 train/validation image pairs, reads no test images, logs progress, and checkpoints each completed epoch.
4. Hyperparameters are explicit starting choices, not optimized settings: AdamW 1e-4, weight decay1e-4, batch1, accumulation4, mixed precision, gradient clipping1, max50epochs, patience10. Class weights use train counts only. BEST.pt is selected by validation macro F1. LAST.pt resumes at the next epoch with optimizer, scaler and RNG state. If disconnected mid-epoch, that epoch repeats.
5. No automatic held-out test evaluation is supplied. Lock the training/model selection protocol before final test evaluation. Do not tune preprocessing or models using the test set.
6. Optional imaging-only comparison has a separate notebook and output directory; report results alongside the multimodal model.
7. Optional explain.py produces MRI/PET Grad-CAM and clinical SHAP for validation subjects only after training. Install shap only for this step. SHAP background uses training clinical rows and holds this subject's imaging features fixed. Grad-CAM is coarse attribution, not anatomical segmentation or a causal explanation.

The compact notebooks contain launch code; all implementation code is in the small ZIP. Source and generated files are under NeuroInsight New. Drive runtime outputs go to NeuroInsight New/training541_proposed_model_v1/{multimodal,imaging_only}. Preserve source tensors and historical models. Checkpoint files may occupy multiple GB; ensure available Drive storage.

## Verification
Local CPU checks cover attention window reversal, shifted masks, no cyclic wrap, train-only clinical fit, true ResNet stage counts, and actual dual-branch64-cubed forward. Full128-cubed GPU memory, smoke optimization, Colab execution, training and explanation execution remain unverified until their runs complete.

References: https://arxiv.org/abs/2103.14030 ; https://docs.pytorch.org/docs/stable/checkpoint.html
