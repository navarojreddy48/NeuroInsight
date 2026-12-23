import {render, screen, fireEvent, cleanup, waitFor} from '@testing-library/react';
import {describe, it, expect, afterEach, vi} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import * as api from '../services/api';
import Predict from '../pages/Predict';
import WorkflowStepper from '../components/prediction/WorkflowStepper';
import MRIUploadCard from '../components/prediction/MRIUploadCard';
import PETUploadCard from '../components/prediction/PETUploadCard';
import MedicalImagePreview from '../components/prediction/MedicalImagePreview';
import ClinicalInformationForm from '../components/prediction/ClinicalInformationForm';

describe('Brain Analysis & Prediction Page Unit Tests', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders Predict page with all major sections', () => {
    render(
      <MemoryRouter>
        <Predict />
      </MemoryRouter>
    );

    expect(screen.getByText('Brain Analysis & Prediction')).toBeDefined();
    expect(screen.getByText('Upload Brain Images')).toBeDefined();
    expect(screen.getByText('Upload MRI (T1) Scan')).toBeDefined();
    expect(screen.getByText('Upload PET (18F-AV45) Scan')).toBeDefined();
    expect(screen.getByText('Selected files')).toBeDefined();
    expect(screen.getByText('Clinical Information')).toBeDefined();
    expect(screen.getByRole('button', {name: /Run AI Prediction/i})).toBeDefined();
    expect(screen.getByRole('button', {name: /Clear All/i})).toBeDefined();

    // Verify clinical features are initially cleared
    const ageInput = screen.getByLabelText(/^Age/i) as HTMLInputElement;
    expect(ageInput.value).toBe('');
    const mmseInput = screen.getByLabelText(/MMSE/i) as HTMLInputElement;
    expect(mmseInput.value).toBe('');
    const adasInput = screen.getByLabelText(/ADAS-Cog/i) as HTMLInputElement;
    expect(adasInput.value).toBe('');
    const caseIdInput = screen.getByLabelText(/Subject \/ Case ID/i) as HTMLInputElement;
    expect(caseIdInput.value).toBe('');
  });

  it('renders WorkflowStepper correctly with step progression', () => {
    const {rerender} = render(
      <WorkflowStepper currentStep={1} />
    );
    expect(screen.getByText('Upload Images')).toBeDefined();
    expect(screen.getByText('Enter Clinical Data')).toBeDefined();
    expect(screen.getByText('Run Prediction')).toBeDefined();
    expect(screen.getByText('View Results')).toBeDefined();

    rerender(<WorkflowStepper currentStep={3} />);
    expect(screen.getByText('Run Prediction')).toBeDefined();
  });

  it('renders all required clinical inputs with exact validation constraints', () => {
    const values = {
      caseId: 'ADNI-041-S-6786',
      age: 72,
      sex: '1' as const,
      mmse: 26,
      adasCog: 11.5,
      cdr: '0.5' as const,
      apoe4: '1' as const,
      education: 16,
    };

    render(
      <ClinicalInformationForm
        values={values}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Subject \/ Case ID/i)).toBeDefined();
    expect(screen.getByLabelText(/Age/i)).toBeDefined();
    expect(screen.getByLabelText(/Biological Sex/i)).toBeDefined();
    expect(screen.getByLabelText(/Education/i)).toBeDefined();
    expect(screen.getByLabelText(/MMSE/i)).toBeDefined();
    expect(screen.getByLabelText(/ADAS-Cog/i)).toBeDefined();
    const cdrSelect = screen.getByLabelText(/Clinical Dementia Rating/i) as HTMLSelectElement;
    expect(cdrSelect).toBeDefined();
    const optionTexts = Array.from(cdrSelect.options).map(o => o.text);
    expect(optionTexts).toEqual(['Select CDR', '0', '0.5', '1', '2', '3']);
    expect(optionTexts.some(t => /normal|mci|mild|moderate|severe/i.test(t))).toBe(false);
    expect(screen.getByLabelText(/APOE4/i)).toBeDefined();
  });

  it('prevents submission when imaging pair is missing', () => {
    render(
      <MemoryRouter>
        <Predict />
      </MemoryRouter>
    );

    const runBtn = screen.getByRole('button', {name: /Run AI Prediction/i});
    fireEvent.click(runBtn);

    const alert = screen.getByRole('alert');
    expect(alert.textContent).toContain('Add the required paired volumes');
  });

  it('renders MRI and PET upload cards with drag-and-drop zones', () => {
    render(
      <div className="flex gap-4">
        <MRIUploadCard file={null} onFileSelect={() => {}} />
        <PETUploadCard file={null} onFileSelect={() => {}} />
      </div>
    );

    expect(screen.getByText('Upload MRI (T1) Scan')).toBeDefined();
    expect(screen.getByText('Upload PET (18F-AV45) Scan')).toBeDefined();
  });

  it('shows no file names before a file is chosen', () => {
    render(
      <MedicalImagePreview
        mriFile={null}
        petFile={null}
        onRemoveMri={() => {}}
        onRemovePet={() => {}}
      />
    );

    expect(screen.getAllByText('No file selected').length).toBe(2);
    expect(screen.getByText('MRI (T1)')).toBeDefined();
    expect(screen.getByText('PET (AV45)')).toBeDefined();
  });

  it('refuses picture files and says what to use', () => {
    const onFileSelect = vi.fn();
    const {container} = render(<MRIUploadCard file={null} onFileSelect={onFileSelect} />);
    fireEvent.change(screen.getByLabelText('Upload MRI Scan'), {target: {files: [new File(['x'], 'scan.jpg')]}});
    expect(onFileSelect).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Use a NIfTI file');
    expect(container.textContent).not.toMatch(/JPG|PNG/);
  });

  const fill = () => {
    fireEvent.change(screen.getByLabelText('Upload MRI Scan'), {target: {files: [new File(['x'], 'm.nii')]}});
    fireEvent.change(screen.getByLabelText('Upload PET Scan'), {target: {files: [new File(['x'], 'p.nii')]}});
    const set = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), {target: {value}});
    set(/PET image resolution/, '6');
    set(/^Age/, '70');
    set(/Biological Sex/, '1');
    set(/MMSE/, '27');
    set(/ADAS-Cog/, '12');
    set(/Clinical Dementia Rating/, '0.5');
  };
  const ready = {connected: true, health: {ready: true, message: '', pipeline_id: '', model_sha256: '', retention_hours: 24, raw_scan_preprocessing: true}};
  const job = {id: 'a', case_id: 'C', status: 'queued' as const, stage: '', created: 0, updated: 0, error: null};
  const run = async () => {
    await waitFor(() => expect((screen.getByRole('button', {name: /Run AI Prediction/i}) as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(screen.getByRole('button', {name: /Run AI Prediction/i}));
  };

  it('starts a new analysis when run again after a failure, and names unnamed cases uniquely', async () => {
    vi.spyOn(api, 'fetchHealth').mockResolvedValue(ready);
    const upload = vi.spyOn(api, 'uploadPrediction').mockRejectedValue(new Error('stopped'));
    render(<MemoryRouter><Predict /></MemoryRouter>);
    fill();
    await run();
    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('stopped'));
    await run();
    await waitFor(() => expect(upload).toHaveBeenCalledTimes(2));
    expect(upload.mock.calls[0][1]).not.toBe(upload.mock.calls[1][1]);
    const ids = upload.mock.calls.map((c) => String(c[0].get('case_id')));
    expect(ids[0]).toMatch(/^CASE-\d{8}-\d{4}-[0-9A-F]{3}$/);
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('keeps waiting through a short connection drop', async () => {
    vi.spyOn(api, 'fetchHealth').mockResolvedValue(ready);
    vi.spyOn(api, 'uploadPrediction').mockResolvedValue(job);
    const status = vi.spyOn(api, 'fetchJobStatus').mockRejectedValueOnce(new Error('network')).mockResolvedValue({...job, status: 'running', stage: 'Measuring brain regions'});
    const {container} = render(<MemoryRouter><Predict /></MemoryRouter>);
    fill();
    await run();
    await waitFor(() => expect(container.textContent).toContain('Trying again'), {timeout: 4000});
    await waitFor(() => expect(container.textContent).toContain('Stage 7 of 9: Feature extraction'), {timeout: 6000});
    expect(status.mock.calls.length).toBeGreaterThan(1);
  });
});
