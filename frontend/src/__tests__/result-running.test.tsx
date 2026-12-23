import {cleanup, render, screen, waitFor} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import Result from '../pages/Result';
import * as api from '../services/api';

const job = {id: 'a', case_id: 'C', status: 'running' as const, stage: 'Registering PET to MRI', created: Date.now()/1000-600, updated: 0, error: null};
const open = () => render(<MemoryRouter initialEntries={['/predictions/a']}><Routes><Route path="/predictions/:id" element={<Result />} /></Routes></MemoryRouter>);

describe('Result page before a result exists', () => {
  afterEach(() => cleanup());

  it('shows the stages of an analysis that is still running, then loads the result', async () => {
    const load = vi.spyOn(api, 'fetchPrediction').mockResolvedValue(job);
    vi.spyOn(api, 'fetchArtifacts').mockResolvedValue([]);
    vi.spyOn(api, 'fetchJobStatus').mockResolvedValueOnce({...job, stage: 'Applying original nominal 8 mm smoothing'}).mockResolvedValue({...job, status: 'completed'});
    const {container} = open();
    await waitFor(() => expect(container.textContent).toContain('Stage 5 of 9: PET–MRI alignment'));
    expect(container.textContent).toMatch(/10:0\d/);   // counted from when the analysis started
    expect(container.textContent).not.toContain('Prediction Unavailable');
    await waitFor(() => expect(container.textContent).toContain('Stage 6 of 9'), {timeout: 4000});
    await waitFor(() => expect(load).toHaveBeenCalledTimes(2), {timeout: 4000});
  });

  it('says why an analysis stopped', async () => {
    vi.spyOn(api, 'fetchPrediction').mockResolvedValue({...job, status: 'failed', updated: job.created+600, stage: 'Registering PET to MRI failed; uploaded volumes cleared', error: 'The PET could not be lined up with the MRI.'});
    const {container} = open();
    await waitFor(() => expect(screen.getByText('Analysis did not finish')).toBeDefined());
    expect(container.textContent).toContain('The PET could not be lined up with the MRI.');
    expect(screen.getByRole('status').textContent).toBe('Stopped at stage 5 of 9: PET–MRI alignment');
    expect(container.textContent).toContain('10:00');   // how long it ran, not the time since
    expect(screen.getAllByText('Completed').length).toBe(4);
    expect(screen.getAllByText('Not run').length).toBe(4);
    expect(container.textContent).not.toContain('retention period');
  });
});
