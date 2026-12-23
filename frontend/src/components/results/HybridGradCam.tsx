import {useEffect, useState} from 'react';
import type {ReactNode} from 'react';
import {fetchArtifactBlobUrl} from '../../services/api';
import type {PredictionResult} from '../../types';

type Share = Record<'mri' | 'pet', number>;
const percent = (v: number) => `${Math.round(v * 100)}%`;
const SCAN = {mri: 'MRI', pet: 'PET'};

function CamPanel({jobId, file, title, badge, alt, inside, children}: {
  jobId: string; file: string; title: string; badge: string; alt: string; inside?: Share; children: ReactNode;
}) {
  const [url, setUrl] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    let made: string | null = null;
    fetchArtifactBlobUrl(jobId, file).then((u) => {
      made = u;
      if (active) setUrl(u);
      else if (u) URL.revokeObjectURL(u);
    });
    return () => {
      active = false;
      if (made) URL.revokeObjectURL(made);
    };
  }, [jobId, file]);

  const missing = (['mri', 'pet'] as const).filter((m) => inside && inside[m] < 0.01);   // not coloured by the service (hybrid.py)
  const shares = (['mri', 'pet'] as const).filter((m) => inside && inside[m] >= 0.01).map((m) => `${percent(inside![m])} of the ${SCAN[m]} map`);
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-base font-bold flex flex-wrap items-center gap-2">
          {title}
          <span className="rounded-md bg-[#EEF4FB] px-2 py-0.5 text-xs font-semibold text-slate-700">{badge}</span>
        </h3>
        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{children}</p>
      </div>
      {url ? (
        <img src={url} alt={alt} className="w-full rounded-xl bg-black" />
      ) : (
        <div className="rounded-xl bg-slate-100 px-4 py-10 text-center text-sm text-slate-600">
          {url === undefined ? 'Loading Grad-CAM…' : 'The Grad-CAM picture is not available for this case. The result is not affected.'}
        </div>
      )}
      {missing.length > 0 && (
        <p className="text-sm text-slate-600">
          Almost none of the {missing.map((m) => SCAN[m]).join(' and ')} map lay inside the brain (under 1%), so it has no colour.
        </p>
      )}
      {shares.length > 0 && <p className="text-sm text-slate-600">Inside the brain before the rest was left out: {shares.join(' and ')}.</p>}
    </div>
  );
}

/** 3D Grad-CAM for this person: the current network's, and the previous 3D model's for comparison. */
export default function HybridGradCam({result, jobId}: {result: PredictionResult; jobId: string}) {
  const r = result.regional_models;
  if (r?.status !== 'completed' || r.main_model !== 'hybrid_network' || !r.three_class.scan_networks) return null;
  const nets = r.three_class.scan_networks;
  const before = r.previous_gradcam;

  return (
    <section aria-labelledby="hybrid-cam-title" className="bg-white rounded-2xl border border-[#DFE9F5] p-6 space-y-6 text-[#142B4E]">
      <div className="space-y-3">
        <h2 id="hybrid-cam-title" className="text-lg font-bold">3D Grad-CAM: where the networks looked</h2>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          These maps are coarse and do not mark disease or damage. Only colour inside the brain is shown. Every scan has its own colour
          scale, so colours cannot be compared between scans or between models.
        </p>
        <div className="max-w-sm text-xs text-slate-600">
          <div className="h-2.5 rounded-sm" style={{background: 'linear-gradient(90deg,#30123B,#28BBEC,#A2FC3C,#FB8022,#7A0403)'}} aria-hidden="true" />
          <div className="flex justify-between mt-1"><span>less influence</span><span>more influence</span></div>
        </div>
      </div>
      <div className={`grid grid-cols-1 gap-8 ${before ? '2xl:grid-cols-2' : 'max-w-4xl'}`}>
        <CamPanel jobId={jobId} file="HYBRID_GRADCAM.png" title="Current model" badge="Gave this result" alt="MRI and PET slices with the current model’s Grad-CAM colours" inside={r.gradcam_inside_brain}>
          On its own, its MRI network answered {nets.mri.predicted_class} and its PET network answered {nets.pet.predicted_class}. Each map
          shows what supported that network’s own answer, which can differ from the final result.
        </CamPanel>
        {before?.status === 'completed' && (
          <CamPanel jobId={jobId} file="PREVIOUS_GRADCAM.png" title="Previous model" badge="For comparison only" alt="MRI and PET slices with the previous model’s Grad-CAM colours" inside={before.inside_brain}>
            The previous 3D model answered {before.predicted_class}. Its maps show what supported that answer, in slices through their strongest point. It was not used for this result.
          </CamPanel>
        )}
        {before?.status === 'failed' && <p className="text-sm text-slate-600">The previous model’s Grad-CAM could not be drawn for this case. The result is not affected.</p>}
      </div>
    </section>
  );
}
