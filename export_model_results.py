"""Copies the aggregate study results into the website. Run again after the result files change. No participant data is exported."""
import json, sys
from pathlib import Path
import numpy as np
HERE = Path(__file__).resolve().parent; SRC = HERE.parent/'new_subject_test_v1'; J = lambda p: json.loads((SRC/p).read_text(encoding='utf-8'))
A, S = J('ABLATION_NEW123.json'), J('SCAN_RESULTS.json')
CV = json.loads((HERE.parent/'threeclass_v1/CV_RESULTS.json').read_text(encoding='utf-8'))['results']
sys.path[:0] = [str(HERE/'backend'), str(SRC), str(HERE.parent/'threeclass_v1')]
FIN = HERE.parent/'hybrid_dl_upgrade_v1/final_results/results'; F = lambda n: json.loads((FIN/n).read_text(encoding='utf-8'))
NET, ALONE = 'hybrid network, set C, MRI+PET+clinical', 'clinical only (reference), set C'; H, HP = F('FINAL_RESULTS.json')['three'], F('FINAL_PREDICTIONS.json')
def network_importance():
    """Average size of each input group's effect in the hybrid network, from its saved scan-network answers. Also checks its saved predictions."""
    import new_data as N; from neuroinsight.hybrid import HybridNetwork; from neuroinsight.regional import features
    net = HybridNetwork(scans=False); s = S['subjects']; c = N.D.clinical(s, N.subjects()[1]); d = N.demographics(s); total, worst = {}, 0
    for i, sid in enumerate(s):
        k = HP['subjects'].index(sid); q = HP['probabilities']; f = J(f'colab_results/{sid}.json'); x = features(f['volumes_mm3'], f['regional_ratio'], net.meta['label_ids']); v = np.array([*d[i], c.mmse.iloc[i], c.adas13.iloc[i], c.cdr_global.iloc[i]], float)
        b = [net._block(0, x[:18], v[:2], np.array(q['MRI network alone'][k])), net._block(1, x[18:36], v[:2], np.array(q['PET network alone'][k])), net._prepare(2, v)]
        p = net.fuse([a[None] for a in b])[0][0]; worst = max(worst, np.abs(p-q[NET][k]).max())
        for r in net.explain(b, int(p.argmax())): total.setdefault(r['name'], []).append(abs(r['value']))
    assert worst < 1e-3, worst; print(f'hybrid network: {len(s)} saved predictions reproduced, largest difference {worst:.1e}')
    return len(s), total
def importance():
    """Average size of each input's effect across the new participants. Averages only; no person's values are exported."""
    import new_data as N; from neuroinsight.regional import RegionalModels
    R = RegionalModels(); s = S['subjects']; c = N.D.clinical(s, N.subjects()[1]); d = N.demographics(s); mri = {}; f = lambda v: None if np.isnan(v) else float(v); n = 0
    for i, sid in enumerate(s):
        q = {'age': f(d[i, 0]), 'sex': f(d[i, 1]), 'education': f(d[i, 2]), 'apoe4': f(d[i, 3]), 'mmse': f(c.mmse.iloc[i]), 'adas_cog13': f(c.adas13.iloc[i]), 'cdr_global': f(c.cdr_global.iloc[i])}
        e = R.predict(J(f'colab_results/{sid}.json'), q)
        if e['status'] != 'completed': continue   # one person has no ADAS-Cog total
        n += 1
        for r in e['explanation']['cn_vs_ad']['mri']: mri.setdefault(r['region'], []).append(abs(r['value']))
    people, net = network_importance()
    top = lambda d, k: [{'name': a, 'value': round(b, 3)} for a, b in sorted(((a, float(np.mean(v))) for a, v in d.items()), key=lambda x: -x[1])[:k]]
    return {'participants': n, 'mriRegions': top(mri, 6), 'threeGroupInputs': top(net, 7), 'threeGroupParticipants': people}
pc = lambda x: round(100*x, 1)
row = lambda r: {'correct': r['correct'], 'n': r['n'], 'accuracy': pc(r['accuracy']), 'low': pc(r['accuracy95'][0]), 'high': pc(r['accuracy95'][1]), 'auc': round(r['auc'], 3)}
main = [{'id': i, 'task': t, 'inputs': d, 'classes': ['CN', 'AD'], **row(S['results'][k]), 'crossValidation': pc(CV[k]['accuracy']), 'confusion': S['results'][k]['confusion']} for i, k, t, d in (
    ('cn-ad', 'cnad_image_demo', 'CN vs AD', 'MRI, PET, age, sex, education and APOE4'),
    )]
# 83.7%: feasibility study, 5-fold cross-validation on the 461 development people (one network trained with missing scans, set C)
main.append({'id': 'three-hybrid', 'task': 'CN vs MCI vs AD', 'inputs': 'Hybrid deep-learning network: MRI, PET and clinical data, with CDR', 'classes': ['CN', 'MCI', 'AD'], **row(H[NET]), 'crossValidation': 83.7, 'confusion': H[NET]['confusion']})
# What each kind of data adds, for the two current models only.
cn = {k: S['results'][m] for k, m in (('MRI', 'mri__wscore'), ('PET', 'pet__wscore'), ('MRI + PET', 'mri_pet__wscore')) if m in S['results']}
cn = [{'inputs': k, 'clinical': False, **row(A['results']['CN vs AD'][k] | ({'accuracy95': cn[k]['accuracy95']} if k in cn and cn[k]['confusion'] == A['results']['CN vs AD'][k]['confusion'] else {})), 'crossValidation': pc(A['results']['CN vs AD'][k]['cv_accuracy'])} for k in ('MRI', 'PET', 'MRI + PET')]
cn.append({'inputs': 'MRI + PET + background', 'clinical': True} | {k: main[0][k] for k in ('correct', 'n', 'accuracy', 'low', 'high', 'auc', 'crossValidation')})
# Cross-validation: feasibility study, one network trained with missing scans, set C, 461 people.
hy = [{'inputs': a, 'clinical': 'Clinical' in a, **row(H['hybrid network, set C, '+k]), 'crossValidation': v} for a, k, v in (('MRI', 'MRI only', 57.9), ('PET', 'PET only', 57.7), ('MRI + PET', 'MRI+PET', 61.4), ('Clinical', 'clinical only', 86.3), ('MRI + Clinical', 'MRI+clinical', 84.8), ('PET + Clinical', 'PET+clinical', 85.2), ('MRI + PET + Clinical', 'MRI+PET+clinical', 83.7))]
out = {'participants': S['class_counts'], 'excluded': len(S['excluded']), 'main': main, 'ablation': {'cn-ad': cn, 'cn-mci-ad': hy},
       'heldOut': {'groups': [sum(x) for x in H[NET]['confusion']], 'clinicalOnly': pc(H[ALONE]['accuracy'])},
       'importance': importance()}
p = HERE/'frontend/src/data/modelResults.json'; p.write_text(json.dumps(out, indent=1)+'\n', encoding='utf-8'); print(p, len(p.read_text()))
