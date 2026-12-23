import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import ModelResults from '../pages/ModelResults';
import results from '../data/modelResults.json';

const show = () => render(<MemoryRouter initialEntries={['/model-results']}><ModelResults /></MemoryRouter>);

afterEach(cleanup);

describe('Model results page', () => {
  it('shows the two current models, the clinical-only comparison and no older model', () => {
    const {container} = show();
    for (const text of ['90.2%', '85.2%', '173 of 203', '87.7%']) expect(container.textContent).toContain(text);
    expect(container.textContent).not.toMatch(/baseline|ensemble|earlier/i);
  });

  it('shows no results without CDR', () => {
    const {container} = show();
    fireEvent.click(screen.getByRole('button', {name: 'CN vs MCI vs AD'}));
    for (const text of ['69.9%', '63.1%', '72.4%', '68.3%', 'without CDR']) expect(container.textContent).not.toContain(text);
    expect(results.ablation['cn-mci-ad'].length).toBe(7);
  });

  it('switches the comparison and confusion matrices between tasks', () => {
    const {container} = show();
    expect(container.textContent).toContain('92.7%');
    fireEvent.click(screen.getByRole('button', {name: 'CN vs MCI vs AD'}));
    expect(container.textContent).not.toContain('92.7%');
    expect(container.textContent).toContain('82.8%');
    expect(container.querySelectorAll('caption').length).toBeGreaterThan(0);
  });

  it('has confusion counts that agree with the reported totals', () => {
    for (const m of results.main) {
      expect(m.confusion.flat().reduce((a, b) => a + b, 0)).toBe(m.n);
      expect(m.confusion.reduce((a, row, i) => a + row[i], 0)).toBe(m.correct);
    }
  });
});
