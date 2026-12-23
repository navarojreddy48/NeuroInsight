import {render, screen, cleanup} from '@testing-library/react';
import {describe, it, expect, afterEach} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import ResearchMethodology from '../pages/ResearchMethodology';
import ClassificationOverview from '../components/research-methodology/ClassificationOverview';
import ResearchSignificance from '../components/research-methodology/ResearchSignificance';

describe('Research & Methodology Page Unit Tests', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders Research & Methodology page with hero and titles', () => {
    render(
      <MemoryRouter>
        <ResearchMethodology />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Research & Methodology:/i)[0]).toBeDefined();
    expect(
      screen.getByText(/Explainable Multimodal AI for Alzheimer’s Disease/i)
    ).toBeDefined();
    expect(screen.getByText('How the main results are made')).toBeDefined();
    expect(screen.getByText('Technical details of the current models')).toBeDefined();
  });

  it('strictly excludes cohort population counts and performance figures (300, 100 CN, 82-case, 81.71%, 86.59%)', () => {
    const {container} = render(
      <MemoryRouter>
        <ResearchMethodology />
      </MemoryRouter>
    );

    const textContent = container.textContent || '';
    // Verify no cohort population count claims appear
    expect(textContent).not.toMatch(/300 subjects/i);
    expect(textContent).not.toMatch(/100 CN/i);
    expect(textContent).not.toMatch(/100 MCI/i);
    expect(textContent).not.toMatch(/100 AD/i);
    expect(textContent).not.toMatch(/cohort composition/i);
    expect(textContent).not.toMatch(/Finalized Research Cohort/i);
    // Verify no subject-count or performance figures appear
    expect(textContent).not.toMatch(/82-case/i);
    expect(textContent).not.toMatch(/81\.71%/i);
    expect(textContent).not.toMatch(/86\.59%/i);
    expect(textContent).not.toMatch(/67\/82/i);
    expect(textContent).not.toMatch(/71\/82/i);
  });

  it('renders ClassificationOverview with CN, MCI, AD and regulatory disclaimer without performance figures', () => {
    const {container} = render(<ClassificationOverview />);

    expect(screen.getByText('Cognitively Normal')).toBeDefined();
    expect(screen.getByText('Mild Cognitive Impairment')).toBeDefined();
    expect(screen.getByText("Alzheimer's Disease")).toBeDefined();
    expect(screen.getByText(/Investigational Use Notice:/i)).toBeDefined();
    expect(container.textContent).not.toMatch(/accuracy|82-case|81\.71%|86\.59%/i);
  });

  it('renders ResearchSignificance with academic limitations and ADNI attribution', () => {
    render(<ResearchSignificance />);

    expect(screen.getByText('Tri-Modality Complementarity')).toBeDefined();
    expect(screen.getByText('Models are fixed and checked')).toBeDefined();
    expect(screen.getByText('Documented Methodological Limitations')).toBeDefined();
    expect(screen.getByText('ADNI Consortium')).toBeDefined();
  });
});
