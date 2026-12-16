// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { EXAM_BOARDS } from '../data/examBoards';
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
    expect(buttons.length).toBe(EXAM_BOARDS.length);
    const jamb = [...buttons].find((b) => b.textContent?.startsWith('JAMB'));
    expect(jamb?.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { name: 'Subjects' })).toBeTruthy();
  });

  it('explains that other boards have no mock yet, and links to their dates', () => {
    renderSetup();
    const group = screen.getByRole('group', { name: 'Exam board' });
    const waec = [...group.querySelectorAll('button')].find((b) => b.textContent?.startsWith('WAEC'));
    expect(waec).toBeTruthy();
    fireEvent.click(waec!);
    expect(screen.getByText(/Mock papers for WAEC are not available yet/)).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Subjects' })).toBeNull();
    const link = screen.getByRole('link', { name: 'Exam dates' });
    expect(link.getAttribute('href')).toBe('/dates');
  });
});
