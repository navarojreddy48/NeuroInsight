"""Developer tool: turns the frozen scikit-learn models into plain numbers for the website, and proves both give the same answers.
Run with the scikit-learn version that trained the models (1.10.0). The website itself needs only NumPy."""
import hashlib, json, sys
from pathlib import Path
import joblib, numpy as np
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[1]; T = ROOT/'threeclass_v1'; S = ROOT/'new_subject_test_v1'; sys.path[:0] = [str(T), str(S), str(HERE)]
import models3, new_data as N
from neuroinsight import regional
D, F = N.D, N.F; rd = lambda p: json.loads(Path(p).read_text(encoding='utf-8')); lst = lambda a: np.asarray(a, float).tolist()
def pipe(g):
    p = g.best_estimator_; i, s, c = p['impute'], p['scale'], p['clf']; ind = getattr(i, 'indicator_', None)
    assert len(i.statistics_) == i.n_features_in_ and np.isfinite(i.statistics_).all()
    return {'median': lst(i.statistics_), 'missing_columns': [int(v) for v in ind.features_] if ind is not None else [], 'mean': lst(s.mean_), 'scale': lst(s.scale_), 'coef': lst(c.coef_), 'intercept': lst(c.intercept_)}
def image(m): return {'age_sex_median': lst(m.imp_.statistics_), 'norm_coef': lst(m.norm_.coef_), 'norm_intercept': lst(m.norm_.intercept_), 'norm_sd': lst(m.sd_), 'pipe': pipe(m.model_)}
cv = rd(T/'CV_RESULTS.json'); test = rd(S/'PORTAL_MODEL_RESULTS.json'); out = {'schema': 'neuroinsight.regional.v1', 'label_ids': rd(next((S/'colab_results').glob('*.json')))['label_ids'], 'models': {}}; raw = {}
for key, name, inputs in (('cn_ad', 'cnad_image_demo', 'MRI, PET, age, sex, education and APOE4'), ('three_cdr', 'all_cdr__ref', 'MRI, PET, age, sex, education, APOE4, MMSE, ADAS-Cog13 and CDR')):
    f = T/'models'/(name+'.joblib'); h = hashlib.sha256(f.read_bytes()).hexdigest(); assert h == cv['model_sha256'][name]; m = raw[key] = joblib.load(f); t = test[name]
    e = {'kind': 'image'} | image(m) if key == 'cn_ad' else {'kind': 'stack', 'image': image(m.image_), 'pipe': pipe(m.final_)}
    out['models'][key] = e | {'name': name, 'source_sha256': h, 'classes': ['CN', 'AD'] if key == 'cn_ad' else ['CN', 'MCI', 'AD'], 'inputs': inputs, 'tested_on': {'correct': t['correct'], 'n': t['n'], 'accuracy': t['accuracy'], 'accuracy95': t['accuracy95']}}
p = HERE/'neuroinsight/regional_models.json'; p.write_text(json.dumps(out), encoding='utf-8')
# Parity on the 123 people, with and without missing values.
fs = [rd(q) for q in sorted((S/'colab_results').glob('*.json'))]; s = [f['subject_id'] for f in fs]; _, a = N.subjects(); c = D.clinical(s, a); de = N.demographics(s); im = np.hstack([F.mri_features([f['volumes_mm3'] for f in fs], fs[0]['label_ids']), F.pet_features([f['regional_ratio'] for f in fs], fs[0]['label_ids'])])
mine = np.array([regional.features(f['volumes_mm3'], f['regional_ratio'], f['label_ids']) for f in fs]); assert np.allclose(mine, im, rtol=0, atol=1e-12); worst = 0; rng = np.random.default_rng(0); R = regional.RegionalModels(p)
for key, cols in (('cn_ad', []), ('three_cdr', ['mmse', 'adas13', 'cdr_global'])):
    X = np.hstack([im, de, c[cols].to_numpy(float)])
    for drop in (0, .3):
        Z = X.copy(); Z[:, 36:][rng.random(Z[:, 36:].shape) < drop] = np.nan; worst = max(worst, float(abs(raw[key].predict_proba(Z)-np.array([R.raw(key, z) for z in Z])).max()))
assert worst < 1e-9, worst; print('largest probability difference', worst, '| file sha256', hashlib.sha256(p.read_bytes()).hexdigest(), p.stat().st_size)
