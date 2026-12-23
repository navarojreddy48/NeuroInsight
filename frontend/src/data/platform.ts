// Descriptive text about the platform. No model output or metric lives here: model results stay in modelResults.json.

export const PLATFORM = {
  title: "NeuroInsight: An Explainable Multimodal AI System for Alzheimer's Disease",
  shortTitle: 'Explainable Multimodal AI',
  department: 'Department of CSE (AI & ML)',
  institution: 'MLR Institute of Technology',
  city: 'Hyderabad, India',
  authors: ['Pulasani Navaroj Reddy', 'Sundu Phanindher Reddy', 'Gottimukkula Yashas', 'Gaddam Yashwanth', 'R. Akhilesh Reddy'],
  indexTerms: ["Alzheimer's Disease", 'Multimodal AI', 'MRI', 'PET', 'Clinical Data', 'Explainable AI', 'Grad-CAM', 'SHAP', 'Multimodal Feature Fusion'],
  summary:
    'NeuroInsight places a person into one of three groups (cognitively normal, mild cognitive impairment or Alzheimer’s disease) from a T1 MRI, an amyloid PET and clinical data, and shows which brain regions and which inputs moved the result. It is a decision-support tool: clinical expertise stays at the centre.',
};

/** The problem NeuroInsight addresses. */
export const PROBLEMS = [
  {title: 'Hard to detect early', text: 'The change from normal ageing to MCI and then to Alzheimer’s disease is gradual. Early changes may not show clearly in one type of data.'},
  {title: 'Too much data to read by hand', text: 'MRI, PET and clinical records are often reviewed separately, which takes time and can miss links between brain structure, amyloid and symptoms.'},
  {title: 'Predictions without reasons', text: 'Many AI models give an answer without showing how they reached it, which makes them hard to trust in clinical research.'},
];

/** How NeuroInsight addresses it. */
export const SOLUTIONS = [
  {title: 'One multimodal assessment', text: 'MRI, amyloid PET and clinical data are combined into one picture of each person before classification.'},
  {title: 'Three clear groups', text: 'Each assessment is placed into CN, MCI or AD, with a probability for every group.'},
  {title: 'Explanations for every result', text: 'Brain maps show which regions mattered, and feature charts show which inputs pushed the result.'},
  {title: 'Built for review', text: 'Inputs, results and explanations are stored so they can be checked later. The output supports, and never replaces, clinical judgement.'},
];

/** The internal workflow, in order. */
export const WORKFLOW = [
  {key: 'auth', title: 'Authentication & data input', text: 'An authorised user signs in, enters the case, uploads the MRI and PET and fills in the clinical form.'},
  {key: 'pre', title: 'Preprocessing', text: 'Quality assessment, spatial standardisation, dimensional consistency checks and intensity normalisation.'},
  {key: 'feat', title: 'Feature extraction', text: 'Structural information is taken from the MRI and amyloid information from the PET, region by region.'},
  {key: 'fuse', title: 'Multimodal feature fusion', text: 'Imaging features are adjusted for age and sex and joined with the clinical data into one patient representation.'},
  {key: 'cls', title: 'Classification', text: 'The model assigns CN, MCI or AD and gives a probability for each group.'},
  {key: 'xai', title: 'Explainability', text: 'Brain maps for MRI and PET, and feature contributions for the clinical inputs.'},
  {key: 'show', title: 'Result display', text: 'Predicted group, class probabilities, scan viewer and explanations on one screen.'},
  {key: 'store', title: 'Storage & review', text: 'Inputs, results, probabilities and explanations are kept for later checking by the user and clinical experts.'},
];

/** Earlier work and how it relates to NeuroInsight. */
export const RELATED_WORK = [
  {study: 'Alzheimer’s disease detection and severity analysis', model: 'DenseNet201, VGG19, AlexNet, custom CNNs', data: 'MRI (OASIS)', relevance: 'Deep-learning classification of disease stages'},
  {study: 'Deep learning for early Alzheimer’s detection', model: 'CNN, Bayesian CNN, U-Net + Grad-CAM', data: 'MRI (OASIS)', relevance: 'Uncertainty and visual explanations'},
  {study: 'Multimodal deep learning for static and dynamic neuroimaging', model: '3D CNN + CNN-LSTM', data: 'MRI + fMRI', relevance: 'Fusion of complementary imaging'},
  {study: 'Hybrid deep-learning ensemble', model: 'ResNet50, NASNet, MobileNet + stacking', data: 'MRI (ADNI)', relevance: 'Ensembles of several models'},
  {study: 'Deep learning and explainable AI on brain MRI', model: 'ResNet18, BC-GCN-SE + Grad-CAM', data: 'MRI (OASIS-3)', relevance: '3D Grad-CAM for brain regions'},
  {study: 'Explainable AI with graph neural networks', model: 'GNN + GNNExplainer', data: 'EEG', relevance: 'Explaining which features drove a result'},
  {study: 'Alzheimer’s prediction with machine learning', model: 'CNN + Random Forest + SVM, SHAP/LIME', data: 'MRI, PET, genetic, clinical', relevance: 'Joining imaging and clinical data'},
  {study: 'Machine learning for Alzheimer’s stages (review)', model: 'SVM, ANN, deep learning, fusion', data: 'MRI + PET', relevance: 'CN / MCI / AD with MRI–PET fusion'},
  {study: 'Early detection from blood biomarkers', model: 'Bi-Transformer', data: 'Plasma proteins (ADNI)', relevance: 'Complementary patient information'},
  {study: 'Multi-view clustering for progression', model: 'CNN + NMF + fuzzy classification', data: 'MRI (ADNI)', relevance: 'Feature fusion across views'},
  {study: 'Uncertainty-aware detection', model: 'Bayesian CNN', data: 'MRI', relevance: 'Trustworthy, confidence-aware output'},
  {study: 'AI and big-data analysis of Alzheimer’s', model: 'Random Forest + SHAP', data: 'Clinical, MRI, PET, CSF (ADNI)', relevance: 'SHAP shows CDR-SB and MMSE as strong signals'},
  {study: 'Early diagnosis with multimodal imaging', model: 'CNN, ResNet18, Vision Transformer', data: 'MRI, CT, PET', relevance: 'Multimodal imaging beats one modality'},
  {study: 'AlzFusionNet', model: 'EfficientNet-B7 + PCA + fusion', data: 'MRI + clinical records', relevance: 'Imaging + clinical fusion'},
  {study: 'Pretrained CNNs with a web application', model: 'VGG19, ResNet101, EfficientNetB3, InceptionV3', data: 'MRI', relevance: 'Deep learning delivered through a web interface'},
];

/** The approach, stage by stage, and how the running system carries out each stage.
 *  "how" describes the current implementation exactly; it must change if the backend models change. */
export const APPROACH = [
  {stage: 'Inputs', does: '3D T1 MRI, 3D 18F-AV45 amyloid PET and clinical data', how: 'T1 MRI and AV45 PET of the same person (NIfTI or one DICOM series each), plus age, sex, education, APOE4, MMSE, ADAS-Cog 13 and global CDR.'},
  {stage: 'Preprocessing', does: 'Quality assessment, spatial standardisation, dimensional consistency checks, intensity normalisation', how: 'Files are checked; SynthStrip outlines the brain; the PET is aligned to the person’s own MRI, smoothed to 8 mm and divided by cerebellar-cortex uptake. Alignment pictures are kept for quality review.'},
  {stage: 'Feature extraction', does: 'Learning modules extract structural (MRI) and metabolic/amyloid (PET) features', how: 'SynthSeg, a deep-learning segmentation network, marks 31 brain areas, joined into 17 regions, giving 18 values per scan. Three small 3D networks per scan type also read the whole MRI and PET and give a score for each group.'},
  {stage: 'Multimodal feature fusion', does: 'Imaging features combined with clinical data into one patient representation', how: 'Region values are compared with cognitively normal people of the same age and sex and joined with the scan networks’ scores. A gated fusion network then learns how much weight to give MRI, PET and clinical data for each person.'},
  {stage: 'Classification', does: 'Deep-learning classification into CN, MCI or AD with class probabilities', how: 'Five gated fusion networks are averaged to give a probability for CN, MCI and AD. A separate model gives CN vs AD from scans and background data only.'},
  {stage: 'Explainability: SHAP', does: 'SHAP shows which clinical and other inputs pushed the decision', how: 'Each input’s SHAP value shows how much it pushed the result towards or away from a group. The values are exact: they add up to the difference from an average person.'},
  {stage: 'Explainability: 3D Grad-CAM', does: '3D Grad-CAM highlights brain regions that mattered, for MRI and PET', how: 'Regional maps on the person’s own MRI explain the CN vs AD result. 3D Grad-CAM maps come from the MRI and PET networks inside the main model and explain those networks’ own answers. The previous 3D model’s maps are shown below them for comparison only.'},
  {stage: 'Result display and storage', does: 'Predicted category, probabilities and explanations shown together, stored for review', how: 'The result page, the MRI/PET viewer (axial, coronal, sagittal), Analysis History and Reports.'},
];
