import {cleanup, render, screen, waitFor} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import DataManagement from '../pages/DataManagement';
import * as api from '../services/api';

const overview = {
  schema: 'neuroinsight.dataset.v2',
  study: {development: {total: 541, training: 379, validation: 82, held_out: 80, cn: 177, mci: 176, ad: 188}, new_participants: {with_scans: 123, clinical_only: 586}},
  stored: {completed: 4, running: 0, not_completed: 2, case_ids: 5},
  database: {connected: true},
  retention_hours: 24,
};
const show = () => render(<MemoryRouter><DataManagement /></MemoryRouter>);

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Data and privacy page', () => {
  it('shows the real study size, and failed analyses separately', async () => {
    vi.spyOn(api, 'fetchDatasetOverview').mockResolvedValue(overview);
    vi.spyOn(api, 'fetchClinicalFeatures').mockResolvedValue({features: [{name: 'APOE4', field: 'apoe4', range: '0, 1 or 2', description: 'x', required: false, if_missing: 'A typical training value is used.'}]});
    const {container} = show();
    await waitFor(() => expect(screen.getByText('541')).toBeDefined());
    expect(screen.getByText('Not completed').parentElement?.textContent).toContain('2');
    expect(screen.getByText('A typical training value is used.')).toBeDefined();
    expect(container.textContent).not.toMatch(/\b300\b|MRI Records/);
  });

  it('says so when the service cannot be reached', async () => {
    vi.spyOn(api, 'fetchDatasetOverview').mockResolvedValue(null);
    vi.spyOn(api, 'fetchClinicalFeatures').mockResolvedValue(null);
    show();
    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('could not be reached'));
  });
});
