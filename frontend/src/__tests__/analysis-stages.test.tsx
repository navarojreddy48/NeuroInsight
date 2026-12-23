import {readFileSync} from 'node:fs';
import {cleanup, render, screen, within} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import PredictionProcessing from '../components/prediction/PredictionProcessing';
import {ANALYSIS_STAGES, stageIndex, stageText} from '../data/analysisStages';

const states = () => within(screen.getByRole('list', {name: 'Analysis stages'})).getAllByRole('listitem').map((li) => li.textContent!.match(/Completed|In progress|Waiting/)![0]);
const expected = (done: number, running: boolean) => ANALYSIS_STAGES.map((_, i) => (i < done ? 'Completed' : running && i === done ? 'In progress' : 'Waiting'));

describe('Analysis stages', () => {
  afterEach(() => cleanup());

  it('knows every step the service reports, in the order it runs them', () => {
    const steps = ['raw_pipeline.py', 'jobs.py'].flatMap((f) =>
      [...readFileSync(`../backend/neuroinsight/${f}`, 'utf8').matchAll(/\bstage\('([^']+)'\)/g)].map((m) => m[1]));
    expect(steps.length).toBeGreaterThan(10);
    const order = steps.map(stageIndex);
    expect(steps.filter((_, i) => order[i] < 0)).toEqual([]);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(new Set(order).size).toBe(ANALYSIS_STAGES.length - 1);   // every stage after the upload is really reported
    for (const s of ['Prediction complete; generating 3D Grad-CAM explanations', 'Computing MRI 3D Grad-CAM', 'Computing exact clinical grouped Shapley: 64 coalitions / 32 backgrounds']) {
      expect(stageIndex(s)).toBe(ANALYSIS_STAGES.length - 1);
    }
  });

  it('shows the upload, the wait and each stage as completed, in progress or waiting', () => {
    const {rerender} = render(<PredictionProcessing uploadProgress={40} />);
    expect(states()).toEqual(expected(0, true));
    expect(screen.getByText(/In progress 40%/)).toBeDefined();
    rerender(<PredictionProcessing jobId="a" stage="Queued for the local inference worker" uploadProgress={null} />);
    expect(states()).toEqual(expected(1, false));
    rerender(<PredictionProcessing jobId="a" stage="Registering PET to MRI using the original two-start rigid method" />);
    expect(states()).toEqual(expected(4, true));
    expect(screen.getByRole('status').textContent).toContain('Stage 5 of 9: PET–MRI alignment');
  });

  it('never moves backwards when the stage text is unknown or the connection drops', () => {
    const {rerender} = render(<PredictionProcessing jobId="a" stage="Measuring brain regions for the regional models" />);
    rerender(<PredictionProcessing jobId="a" stage="Something new" connectionLost />);
    expect(states()).toEqual(expected(6, true));
    expect(screen.getByRole('alert').textContent).toContain('Trying again');
  });

  it('gives saved analyses readable stage text', () => {
    expect(stageText('Running the earlier deep-learning model', 'running')).toBe('Fusion and classification');
    expect(stageText('Registering PET to MRI failed; uploaded volumes cleared', 'failed')).toBe('Stopped at: PET–MRI alignment');
    expect(stageText('Completed; uploaded volumes cleared', 'completed')).toBe('Completed');
  });
});
