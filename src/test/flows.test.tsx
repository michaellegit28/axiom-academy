// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { STORAGE_KEYS, loadAttempts } from '../lib/storage';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  // jsdom does not implement scrolling; the layout calls it on navigation.
  window.scrollTo = () => {};
});

afterEach(() => {
  cleanup();
});

describe('practice flow', () => {
  it('answers a question, reveals the explanation, and saves the attempt on finish', async () => {
    renderAt('/practice/english');

    fireEvent.click(await screen.findByRole('button', { name: /start practice/i }));
    expect(await screen.findByText(/Question 1 of/i)).toBeTruthy();

    // In instant-feedback mode, choosing an option reveals the explanation.
    const options = document.querySelectorAll<HTMLButtonElement>('.question .option');
    expect(options.length).toBe(4);
    fireEvent.click(options[0] as HTMLButtonElement);
    expect(await screen.findByRole('status')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /end & see results/i }));

    await waitFor(() => expect(loadAttempts()).toHaveLength(1));
    const [saved] = loadAttempts();
    expect(saved?.mode).toBe('practice');
    expect(saved?.subjects).toEqual(['english']);
    expect(saved?.answers.filter((a) => a.selected !== null)).toHaveLength(1);
    expect(await screen.findByRole('heading', { level: 1 })).toBeTruthy();
  });
});

describe('mock exam flow', () => {
  it('starts an exam, answers one question, submits, and records a scored result', async () => {
    renderAt('/exam');

    // English is compulsory and already selected; start with the default 60-minute limit.
    fireEvent.click(await screen.findByRole('button', { name: /start mock exam/i }));

    // Exam runner is full-screen and shows the countdown timer.
    expect(await screen.findByRole('timer', { name: /time remaining/i })).toBeTruthy();

    // Answer the first question, then submit and confirm.
    const runnerOptions = document.querySelectorAll<HTMLButtonElement>('.exam__main .option');
    expect(runnerOptions.length).toBe(4);
    fireEvent.click(runnerOptions[0] as HTMLButtonElement);

    fireEvent.click(screen.getByRole('button', { name: /^submit$/i }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/unanswered question/i)).toBeTruthy();

    fireEvent.click(within(dialog).getByRole('button', { name: /submit now/i }));

    await waitFor(() => expect(loadAttempts()).toHaveLength(1));
    const [saved] = loadAttempts();
    expect(saved?.mode).toBe('mock');
    expect(saved?.answers.some((a) => a.selected !== null)).toBe(true);
    expect(window.localStorage.getItem(STORAGE_KEYS.mockDraft)).toBeNull();
  });
});

describe('results screen', () => {
  it('shows a friendly not-found state for an unknown attempt', async () => {
    renderAt('/results/does-not-exist');
    expect(await screen.findByText(/this result is not available/i)).toBeTruthy();
  });
});

describe('navigation', () => {
  it('renders the home page with the brand and primary call to action', async () => {
    renderAt('/');
    expect(await screen.findByRole('link', { name: /start a mock exam/i })).toBeTruthy();
    expect(document.title).toContain('Gen 300+');
  });

  it('shows a not-found page for unknown routes', async () => {
    renderAt('/no-such-page');
    expect(await screen.findByText(/page not found/i)).toBeTruthy();
  });
});
