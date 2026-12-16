// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ExamSetup from './ExamSetup';

afterEach(cleanup);

function renderSetup() {
  return render(
    <MemoryRouter>
      <ExamSetup />
    </MemoryRouter>,
  );
}

describe('Mock exam board selection', () => {
  it('offers every exam board, with JAMB chosen by default', () => {
    renderSetup();
    const group = screen.getByRole('group', { name: 'Exam board' });
    const buttons = group.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThanOrEqual(8);
    const jamb = [...buttons].find((b) => b.textContent?.startsWith('JAMB'));
    expect(jamb?.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { name: 'Subjects' })).toBeTruthy();
  });

  it('explains that other boards have no mock yet, and links to their dates', () => {
    renderSetup();
    const group = screen.getByRole('group', { name: 'Exam board' });
    const neco = [...group.querySelectorAll('button')].find((b) => b.textContent?.startsWith('NECO'));
    expect(neco).toBeTruthy();
    fireEvent.click(neco!);
    expect(screen.getByText(/Mock papers for NECO are not available yet/)).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Subjects' })).toBeNull();
    const link = screen.getByRole('link', { name: 'Exam dates' });
    expect(link.getAttribute('href')).toBe('/dates');
  });
});
