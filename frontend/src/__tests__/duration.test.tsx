import {render, screen} from '@testing-library/react';
import {expect, it} from 'vitest';
import {MemoryRouter} from 'react-router-dom';
import HistoryHeader from '../components/history/HistoryHeader';
import {duration} from '../lib/duration';

it('says how long results are kept in plain words', () => {
  expect(duration(24)).toBe('24 hours');
  expect(duration(720)).toBe('30 days');
  render(
    <MemoryRouter>
      <HistoryHeader totalCount={1} completedCount={1} loading={false} onRefresh={() => {}} keepHours={720} />
    </MemoryRouter>,
  );
  expect(screen.getByText(/30 days after they finish/)).toBeDefined();
});
