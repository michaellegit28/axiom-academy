// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { STORAGE_KEYS, loadAttempts } from '../lib/storage';
import { mockQuestions } from '../data/questions';
import { listTopics } from '../lib/study';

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

describe('Gen Mock selection', () => {
  it('builds the mock exam from the English Gen Mock the student picks', async () => {
    renderAt('/exam');
    const english = await screen.findByRole('combobox', { name: /gen mock for english/i });
    fireEvent.change(english, { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: /mathematics/i }));
    fireEvent.click(screen.getByRole('button', { name: /physics/i }));
    fireEvent.click(screen.getByRole('button', { name: /chemistry/i }));
    fireEvent.click(await screen.findByRole('button', { name: /^start mock exam$/i }));

    await screen.findByRole('timer', { name: /time remaining/i });
    const draft = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.mockDraft) ?? '{}') as {
      mocks: Record<string, number>;
      questionIds: string[];
    };
    expect(draft.mocks.english).toBe(4);
    const englishGenMock4 = new Set(mockQuestions('english', 4).map((question) => question.id));
    const englishIds = draft.questionIds.filter((id) => englishGenMock4.has(id));
    expect(englishIds).toHaveLength(60);
    expect(draft.questionIds).toHaveLength(180);
  });

  it('lets each elective have its own Gen Mock', async () => {
    renderAt('/exam');
    fireEvent.click(await screen.findByRole('button', { name: /mathematics/i }));
    fireEvent.click(screen.getByRole('button', { name: /physics/i }));
    fireEvent.click(screen.getByRole('button', { name: /chemistry/i }));
    fireEvent.change(await screen.findByRole('combobox', { name: /gen mock for physics/i }), { target: { value: '3' } });
    fireEvent.change(screen.getByRole('combobox', { name: /gen mock for chemistry/i }), { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button', { name: /^start mock exam$/i }));

    await screen.findByRole('timer', { name: /time remaining/i });
    const draft = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.mockDraft) ?? '{}') as {
      mocks: Record<string, number>;
    };
    expect(draft.mocks).toMatchObject({ english: 1, physics: 3, chemistry: 5 });
  });

  it('practises only the Gen Mock the student picks', async () => {
    renderAt('/practice/english');
    fireEvent.change(await screen.findByRole('combobox', { name: /^gen mock$/i }), { target: { value: '2' } });
    fireEvent.click(await screen.findByRole('button', { name: /^start \d+ questions?$/i }));
    await screen.findByText(/Question 1 of/i);

    fireEvent.click(screen.getByRole('button', { name: /end & see results/i }));
    await waitFor(() => expect(loadAttempts()).toHaveLength(1));
    const [saved] = loadAttempts();
    const mock2 = new Set(mockQuestions('english', 2).map((question) => question.id));
    expect(saved?.answers.length).toBeGreaterThan(0);
    expect(saved?.answers.every((answer) => mock2.has(answer.questionId))).toBe(true);
  });
});

describe('Gen Mock checklist', () => {
  it('shows every subject’s five Gen Mocks on Progress, even before any session', async () => {
    renderAt('/progress');
    const checklist = await screen.findByRole('list', { name: /english.*gen mocks/i });
    expect(within(checklist).getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByRole('list', { name: /physics gen mocks/i })).toBeTruthy();
    expect(screen.getAllByText(/0 of 5 complete/i)).toHaveLength(5);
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

describe('topic study flow', () => {
  const englishTopic = listTopics('english')[0];
  if (!englishTopic) throw new Error('expected an English topic');
  const { slug, topic } = englishTopic;

  it('finds a topic from the study list and opens it', async () => {
    renderAt('/study?subject=english');
    const link = await waitFor(() => {
      const found = document.querySelector<HTMLAnchorElement>(`a[href="/study/english/${slug}"]`);
      expect(found).not.toBeNull();
      return found as HTMLAnchorElement;
    });
    fireEvent.click(link);
    // The lesson comes first: the topic opens on its teaching, not on questions.
    expect(await screen.findByRole('heading', { level: 1, name: topic })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Key ideas' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Worked examples' })).toBeTruthy();
    expect(screen.queryByRole('radio', { name: 'Learn' })).toBeNull();
  });

  it('moves from the lesson to practice only when the student asks for it', async () => {
    renderAt(`/study/english/${slug}`);
    expect(await screen.findByRole('heading', { level: 2, name: 'Rules to remember' })).toBeTruthy();
    expect(screen.queryByRole('radio', { name: 'Learn' })).toBeNull();

    fireEvent.click(screen.getByRole('link', { name: /practise this topic/i }));
    expect(await screen.findByRole('radio', { name: 'Learn' })).toBeTruthy();
  });

  it('shows the working for a worked example only when asked', async () => {
    renderAt(`/study/english/${slug}`);
    const reveal = (await screen.findAllByRole('button', { name: 'Show the working' }))[0] as HTMLButtonElement;
    expect(document.querySelector('.example__working')).toBeNull();
    fireEvent.click(reveal);
    expect(document.querySelector('.example__working')).not.toBeNull();
    expect(document.querySelector('.example__option.is-answer')).not.toBeNull();
  });

  it('offers a lesson download from the lesson page', async () => {
    renderAt(`/study/english/${slug}`);
    expect(await screen.findByRole('button', { name: /download lesson/i })).toBeTruthy();
  });

  it('learns a topic with the answer shown after each question, and saves a topic study session', async () => {
    renderAt(`/study/english/${slug}/practise`);

    fireEvent.click(await screen.findByRole('button', { name: /start learning/i }));
    expect(await screen.findByText(/Question 1 of/i)).toBeTruthy();

    const options = document.querySelectorAll<HTMLButtonElement>('.question .option');
    expect(options.length).toBe(4);
    fireEvent.click(options[0] as HTMLButtonElement);
    expect(await screen.findByRole('status')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /end & see results/i }));

    await waitFor(() => expect(loadAttempts()).toHaveLength(1));
    const [saved] = loadAttempts();
    expect(saved?.mode).toBe('practice');
    expect(saved?.topic).toBe(topic);
    expect(saved?.subjects).toEqual(['english']);
    expect((await screen.findAllByText('Topic study')).length).toBeGreaterThan(0);
  });

  it('tests a topic with answers hidden until the end, and saves a topic test', async () => {
    renderAt(`/study/english/${slug}/practise`);

    fireEvent.click(await screen.findByRole('radio', { name: 'Test yourself' }));
    fireEvent.click(screen.getByRole('button', { name: /start test/i }));
    expect(await screen.findByText(/Question 1 of/i)).toBeTruthy();

    const options = document.querySelectorAll<HTMLButtonElement>('.question .option');
    fireEvent.click(options[0] as HTMLButtonElement);
    // Nothing is revealed while the test is running.
    expect(document.querySelector('.option.is-correct, .option.is-wrong')).toBeNull();
    expect(screen.queryByRole('status')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /end & see results/i }));

    await waitFor(() => expect(loadAttempts()).toHaveLength(1));
    const [saved] = loadAttempts();
    expect(saved?.mode).toBe('topic');
    expect(saved?.topic).toBe(topic);
    expect((await screen.findAllByText('Topic test')).length).toBeGreaterThan(0);
  });

  it('shows a friendly message for a topic that does not exist', async () => {
    renderAt('/study/english/no-such-topic');
    expect(await screen.findByText(/could not find that (topic|lesson)/i)).toBeTruthy();
  });

  it('keeps the bottom tab bar on every main screen', async () => {
    renderAt('/');
    const tabs = await screen.findByRole('navigation', { name: 'Main' });
    for (const label of ['Home', 'Study', 'Mock', 'Progress', 'Downloads']) {
      expect(within(tabs).getByRole('link', { name: label })).toBeTruthy();
    }
  });

  it('offers study notes on the Downloads page', async () => {
    renderAt('/downloads');
    const buttons = await screen.findAllByRole('button', { name: /download/i });
    expect(buttons.length).toBe(5);
  });

  it('links subject topics to their study pages from Subjects', async () => {
    renderAt('/subjects');
    await waitFor(() => expect(document.querySelector(`a[href="/study/english/${slug}"]`)).not.toBeNull());
  });
});

