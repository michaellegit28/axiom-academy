// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { STORAGE_KEYS, loadAttempts } from '../lib/storage';
import { englishSetQuestions } from '../data/questions';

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

    fireEvent.click(await screen.findByRole('button', { name: /^start \d+ questions?$/i }));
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

    // English is compulsory. The JAMB format needs exactly three electives before the exam can start.
    fireEvent.click(await screen.findByRole('button', { name: /mathematics/i }));
    fireEvent.click(screen.getByRole('button', { name: /physics/i }));
    fireEvent.click(screen.getByRole('button', { name: /chemistry/i }));
    fireEvent.click(await screen.findByRole('button', { name: /^start mock exam$/i }));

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

describe('English sets', () => {
  it('builds the mock exam from the English set the student picks', async () => {
    renderAt('/exam');
    fireEvent.click(await screen.findByRole('button', { name: /^set 4$/i }));
    fireEvent.click(screen.getByRole('button', { name: /mathematics/i }));
    fireEvent.click(screen.getByRole('button', { name: /physics/i }));
    fireEvent.click(screen.getByRole('button', { name: /chemistry/i }));
    fireEvent.click(await screen.findByRole('button', { name: /^start mock exam$/i }));

    await screen.findByRole('timer', { name: /time remaining/i });
    const draft = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.mockDraft) ?? '{}') as {
      englishSet: number;
      questionIds: string[];
    };
    expect(draft.englishSet).toBe(4);
    const set4 = new Set(englishSetQuestions(4).map((question) => question.id));
    const englishIds = draft.questionIds.filter((id) => set4.has(id));
    expect(englishIds).toHaveLength(60);
    expect(draft.questionIds).toHaveLength(180);
  });

  it('practises only the English set the student picks', async () => {
    renderAt('/practice/english');
    fireEvent.click(await screen.findByRole('button', { name: /^set 2$/i }));
    fireEvent.click(await screen.findByRole('button', { name: /^start \d+ questions?$/i }));
    await screen.findByText(/Question 1 of/i);

    fireEvent.click(screen.getByRole('button', { name: /end & see results/i }));
    await waitFor(() => expect(loadAttempts()).toHaveLength(1));
    const [saved] = loadAttempts();
    const set2 = new Set(englishSetQuestions(2).map((question) => question.id));
    expect(saved?.answers.length).toBeGreaterThan(0);
    expect(saved?.answers.every((answer) => set2.has(answer.questionId))).toBe(true);
  });
});

describe('name entry', () => {
  it('asks for a name on first visit and greets the student by name afterwards', async () => {
    renderAt('/');
    const input = await screen.findByLabelText(/your name/i);
    fireEvent.change(input, { target: { value: 'Ada Okafor' } });
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));

    expect(window.localStorage.getItem(STORAGE_KEYS.name)).toBe('Ada Okafor');
    expect(await screen.findByText(/Ada/, { selector: '.hero .eyebrow' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: /what should we call you/i })).toBeNull();
  });

  it('rejects an empty or invalid name with a message and saves nothing', async () => {
    renderAt('/');
    const input = await screen.findByLabelText(/your name/i);
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(window.localStorage.getItem(STORAGE_KEYS.name)).toBeNull();
  });
});

describe('calculator', () => {
  it('opens, evaluates a typed sum from the keyboard, and does not answer a question', async () => {
    renderAt('/practice/mathematics');
    fireEvent.click(await screen.findByRole('button', { name: /^start \d+ questions?$/i }));
    await screen.findByText(/Question 1 of/i);

    fireEvent.click(screen.getByRole('button', { name: /^calculator$/i }));
    const panel = await screen.findByRole('dialog', { name: /calculator/i });

    fireEvent.keyDown(panel, { key: '2' });
    fireEvent.keyDown(panel, { key: '+' });
    fireEvent.keyDown(panel, { key: '3' });
    fireEvent.keyDown(panel, { key: 'Enter' });

    expect(panel.querySelector('.calc__result')?.textContent).toBe('5');
    // The digits typed into the calculator must not have answered the question.
    const selected = document.querySelectorAll('.question .option.is-selected');
    expect(selected.length).toBe(0);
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
