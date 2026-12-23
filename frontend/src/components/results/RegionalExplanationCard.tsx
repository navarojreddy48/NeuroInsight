import {useEffect, useState} from 'react';
import {fetchArtifactBlobUrl} from '../../services/api';
import type {PredictionResult, RegionEffect} from '../../types';
import EffectBars from './EffectBars';

const GROUP = {CN: 'CN', MCI: 'MCI', AD: 'AD'};
/** Fluid spaces carry no tracer, and the cerebellar cortex is the PET reference, so its value is always about 1. */
const NOT_PET = ['Lateral ventricles', 'Temporal horns', 'Third ventricle', 'Fourth ventricle', 'Cerebellar cortex'];
const largest = (rows: RegionEffect[]) =>
  [...rows].sort((a, b) => Math.abs(b.value) - Math.abs(a.value)).slice(0, 6).map((r) => ({name: r.region, value: r.value}));

function Scale({from, to, middle, gradient}: {from: string; to: string; middle: string; gradient: string}) {
  return (
    <div className="max-w-sm mx-auto text-xs text-slate-600">
      <div className="h-2.5 rounded-sm" style={{background: gradient}} aria-hidden="true" />
      <div className="flex justify-between mt-1"><span>{from}</span><span>{middle}</span><span>{to}</span></div>
    </div>
  );
}

function BrainMap({url, alt}: {url: string | null | undefined; alt: string}) {
  if (url) return <img src={url} alt={alt} className="w-full rounded-xl bg-black" />;
  return (
    <div className="rounded-xl bg-slate-100 px-4 py-10 text-center text-sm text-slate-600">
      {url === undefined ? 'Loading brain map…' : 'The brain map is not available for this case. The values beside it are still correct.'}
    </div>
  );
}

export default function RegionalExplanationCard({result, jobId}: {result: PredictionResult; jobId: string}) {
  const r = result.regional_models;
  const explanation = r?.status === 'completed' ? r.explanation : undefined;
  const [maps, setMaps] = useState<{mri?: string | null; pet?: string | null}>({});

  useEffect(() => {
    if (!explanation) return;
    let active = true;
    const made: string[] = [];
    const load = (key: 'mri' | 'pet', file: string) =>
      fetchArtifactBlobUrl(jobId, file).then((url) => {
        if (url) made.push(url);
        if (active) setMaps((m) => ({...m, [key]: url}));
        else if (url) URL.revokeObjectURL(url);
      });
    load('mri', 'REGION_MAP_MRI.png');
    load('pet', 'REGION_MAP_PET.png');
    return () => {
      active = false;
      made.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [jobId, explanation]);

  if (!explanation || r?.status !== 'completed') return null;
  const {cn_vs_ad: two, three_class: three} = explanation;
  const mri = largest(two.mri);
  const pet = largest(two.pet.filter((x) => !NOT_PET.includes(x.region)));
  const others = (['CN', 'MCI', 'AD'] as const).filter((k) => k !== three.towards).map((k) => GROUP[k]).join(' or ');

  return (
    <section aria-labelledby="why-title" className="bg-white rounded-2xl border border-[#DFE9F5] p-6 space-y-8 text-[#142B4E]">
      <div>
        <h2 id="why-title" className="text-lg font-bold">Why the models gave these results</h2>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
          Longer bars moved the score more. These charts show what the models used. They do not mark disease, damage or cause.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h3 className="text-sm font-bold">CN vs MCI vs AD: what pointed to {GROUP[three.towards]}</h3>
          <EffectBars rows={three.totals} right={GROUP[three.towards]} left={others} positive="bg-[#0874D1]" negative="bg-slate-500" />
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-bold">CN vs AD: total effect of each input</h3>
          <EffectBars rows={two.totals} right="AD" left="CN" />
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6 space-y-4">
        <div>
          <h3 className="text-base font-bold">Brain size (MRI)</h3>
          <p className="text-sm text-slate-600 mt-0.5">How much each region’s size moved the CN vs AD score.</p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-6 items-center">
          <div className="space-y-3">
            <BrainMap url={maps.mri} alt={`MRI slices coloured by effect on the CN vs AD score. Largest: ${mri[0].name}, ${mri[0].value.toFixed(2)}.`} />
            <Scale from="towards CN" middle="no effect" to="towards AD" gradient="linear-gradient(90deg,#053061,#4393C3,#F7F7F7,#D6604D,#67001F)" />
          </div>
          <EffectBars rows={mri} right="AD" left="CN" />
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6 space-y-4">
        <div>
          <h3 className="text-base font-bold">Amyloid uptake (PET)</h3>
          <p className="text-sm text-slate-600 mt-0.5 max-w-3xl leading-relaxed">
            How far uptake is from healthy people of the same age and sex, in standard deviations (SD). This compares the person
            with others. It is not each region’s effect on the score, because PET regions rise and fall together.
          </p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-6 items-center">
          <div className="space-y-3">
            <BrainMap url={maps.pet} alt={`MRI slices coloured by PET uptake compared with healthy people. Furthest from typical: ${pet[0].name}, ${pet[0].value.toFixed(1)} SD.`} />
            <Scale from="4 SD lower" middle="typical" to="4 SD higher" gradient="linear-gradient(90deg,#2D004B,#8073AC,#F7F7F7,#E08214,#7F3B08)" />
          </div>
          <EffectBars rows={pet} right="higher" left="lower" positive="bg-[#B35806]" negative="bg-[#542788]" />
        </div>
      </div>
    </section>
  );
}
