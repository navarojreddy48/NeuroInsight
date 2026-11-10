import {render, screen, fireEvent, cleanup} from '@testing-library/react';
import {describe, it, expect, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import Predict from '../pages/Predict';
import WorkflowStepper from '../components/prediction/WorkflowStepper';
import MRIUploadCard from '../components/prediction/MRIUploadCard';
import PETUploadCard from '../components/prediction/PETUploadCard';
import MedicalImagePreview from '../components/prediction/MedicalImagePreview';
import ClinicalInformationForm from '../components/prediction/ClinicalInformationForm';

describe('Brain Analysis & Prediction Page Unit Tests', () => {
  afterEach(() => {
    cleanup();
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
    expect(screen.getByText('Uploaded Images (Preview)')).toBeDefined();
    expect(screen.getByText('Clinical Information (Optional)')).toBeDefined();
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
    expect(screen.queryByLabelText(/Education/i)).toBeNull();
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

  it('renders MedicalImagePreview with axial MRI and PET colormap slices', () => {
    render(
      <MedicalImagePreview
        mriFile={null}
        petFile={null}
        onRemoveMri={() => {}}
        onRemovePet={() => {}}
      />
    );

    expect(screen.getByText('Uploaded Images (Preview)')).toBeDefined();
    expect(screen.getByText('MRI (T1)')).toBeDefined();
    expect(screen.getByText('PET (AV45)')).toBeDefined();
  });
});
