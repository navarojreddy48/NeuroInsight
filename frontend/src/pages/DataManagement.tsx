import {useCallback, useEffect, useState} from 'react';
import {Download, RefreshCw} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import {downloadDatasetSummary, fetchClinicalFeatures, fetchDatasetOverview} from '../services/api';
import type {ClinicalFeatureItem, DatasetOverview} from '../types';

const PRIVACY = [
  'Scans are processed on this computer. Nothing is sent to an outside service.',
  'Uploaded scans are deleted when the analysis finishes or fails.',
  'You need to sign in to see results, and you see only your own.',
  'Use study codes such as 041_S_6786. Never enter a person’s name or contact details.',
  'ADNI data must be used under the ADNI Data Use Agreement.',
  'This is research software. It has no medical, HIPAA or GDPR certification.',
];

const button =
  'inline-flex items-center gap-2 rounded-xl border border-[#CBDDF5] bg-white px-4 py-2.5 text-sm font-bold text-[#142B4E] hover:bg-[#F3F8FF] disabled:opacity-50 cursor-pointer';

function Facts({rows}: {rows: [string, number | string][]}) {
  return (
    <dl className="divide-y divide-slate-200 text-sm">
      {rows.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-4 py-2.5">
          <dt className="text-slate-600">{name}</dt>
          <dd className="font-bold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function DataManagement() {
  const [overview, setOverview] = useState<DatasetOverview | null>(null);
  const [features, setFeatures] = useState<ClinicalFeatureItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const [data, inputs] = await Promise.all([fetchDatasetOverview(), fetchClinicalFeatures()]);
    if (data?.study) setOverview(data);
    else setError('The analysis service could not be reached. Restart it, then refresh.');
    setFeatures(inputs?.features ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const exportSummary = async () => {
    try {
      await downloadDatasetSummary();
    } catch {
      setError('The summary could not be downloaded. Try again.');
    }
  };

  const d = overview?.study.development;
  const card = 'bg-white rounded-2xl border border-[#DFE9F5] p-6';

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6 text-[#142B4E]">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Data and privacy</h1>
            <p className="text-sm text-slate-600 mt-1">What is stored, what the models were built on, and how data is protected.</p>
          </div>
          <div className="flex gap-3">
            <button type="button" className={button} onClick={load} disabled={loading}>
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            <button type="button" className={button} onClick={exportSummary} disabled={!overview}>
              <Download size={16} /> Export summary
            </button>
          </div>
        </header>

        {error && <p role="alert" className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900">{error}</p>}

        {overview && d && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className={card} aria-labelledby="stored">
              <h2 id="stored" className="text-lg font-bold">Stored now</h2>
              <p className="text-sm text-slate-600 mt-1 mb-3">
                Analyses by all users. Results are deleted {overview.retention_hours} hours after they finish. Case IDs stay in the database.
              </p>
              <Facts
                rows={[
                  ['Completed analyses', overview.stored.completed],
                  ['Waiting or running', overview.stored.running],
                  ['Not completed', overview.stored.not_completed],
                  ['Case IDs', overview.stored.case_ids],
                  ['Database', overview.database.connected ? 'Connected' : 'Not connected'],
                ]}
              />
            </section>
            <section className={card} aria-labelledby="study">
              <h2 id="study" className="text-lg font-bold">Study participants</h2>
              <p className="text-sm text-slate-600 mt-1 mb-3">
                All from ADNI. Their records are not in this website’s database.
              </p>
              <Facts
                rows={[
                  ['Used to develop the models', d.total],
                  ['Training, validation, held out', `${d.training}, ${d.validation}, ${d.held_out}`],
                  ['CN, MCI, AD', `${d.cn}, ${d.mci}, ${d.ad}`],
                  ['New people tested with scans', overview.study.new_participants.with_scans],
                  ['New people tested on clinical data', overview.study.new_participants.clinical_only],
                ]}
              />
            </section>
          </div>
        )}

        {features.length > 0 && (
          <section className={card} aria-labelledby="inputs">
            <h2 id="inputs" className="text-lg font-bold">Clinical values used</h2>
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-sm text-left">
                <thead className="text-slate-600">
                  <tr>
                    {['Value', 'Accepted', 'What it is', 'If left empty'].map((h) => (
                      <th key={h} scope="col" className="font-semibold py-2 pr-6 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 align-top">
                  {features.map((f) => (
                    <tr key={f.field}>
                      <th scope="row" className="font-bold py-3 pr-6">{f.name}</th>
                      <td className="py-3 pr-6 whitespace-nowrap">{f.range}</td>
                      <td className="py-3 pr-6 min-w-56">{f.description}</td>
                      <td className="py-3 min-w-56">{f.required ? 'Required' : f.if_missing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className={card} aria-labelledby="privacy">
          <h2 id="privacy" className="text-lg font-bold">Privacy</h2>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-sm text-slate-700 leading-relaxed">
            {PRIVACY.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      </div>
    </AppLayout>
  );
}
