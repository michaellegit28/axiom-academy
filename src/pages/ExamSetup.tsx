import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/ui';
import { QUESTIONS } from '../data/questions';
import { EXAM_BOARDS } from '../data/examBoards';
import { COMPULSORY_SUBJECT, GEN_MOCK_COUNT, MOCK_BLUEPRINT, MOCK_DURATION_MINUTES, MOCK_ELECTIVE_COUNT } from '../data/blueprint';
import { SUBJECTS, getSubject } from '../data/subjects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { firstName, useStudentName } from '../lib/profile';
import { buildMockPaper } from '../lib/scoring';
import { clearMockDraft, loadMockDraft, saveMockDraft, type MockDraft } from '../lib/storage';
import type { SubjectId } from '../types';

const GEN_MOCKS = Array.from({ length: GEN_MOCK_COUNT }, (_, index) => index + 1);

/** The only exam board with mock papers so far. Other boards show their dates instead. */
const MOCK_BOARD_ID = 'jamb';

export default function ExamSetup() {
  useDocumentTitle('Mock exam');
  const navigate = useNavigate();
  const name = useStudentName();

  const electives = useMemo(() => SUBJECTS.filter((s) => !s.compulsory), []);
  const [selected, setSelected] = useState<SubjectId[]>([]);
  // The Gen Mock chosen for each subject. Every subject starts on Gen Mock 1.
  const [mocks, setMocks] = useState<Partial<Record<SubjectId, number>>>({});
  const [draft, setDraft] = useState<MockDraft | null>(() => loadMockDraft());
  // The exam board the student is preparing for. Mock papers exist for JAMB only.
  const [boardId, setBoardId] = useState<string>(MOCK_BOARD_ID);
  const board = EXAM_BOARDS.find((b) => b.id === boardId);
  const mockAvailable = boardId === MOCK_BOARD_ID;

  const toggle = (id: SubjectId) =>
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= MOCK_ELECTIVE_COUNT) return prev;
      return [...prev, id];
    });

  const ready = selected.length === MOCK_ELECTIVE_COUNT;
  const subjectsForExam: SubjectId[] = [COMPULSORY_SUBJECT, ...selected];
  const paperSize = subjectsForExam.reduce((sum, id) => sum + MOCK_BLUEPRINT[id], 0);
  const mockFor = (id: SubjectId) => mocks[id] ?? 1;

  const start = () => {
    if (!ready) return;
    const chosen = Object.fromEntries(subjectsForExam.map((id) => [id, mockFor(id)])) as Partial<Record<SubjectId, number>>;
    const paper = buildMockPaper(QUESTIONS, subjectsForExam, Math.random, chosen);
    const next: MockDraft = {
      subjects: subjectsForExam,
      mocks: chosen,
      questionIds: paper.map((q) => q.id),
      answers: {},
      flagged: [],
      currentIndex: 0,
      endsAt: Date.now() + MOCK_DURATION_MINUTES * 60_000,
      startedAt: new Date().toISOString(),
    };
    saveMockDraft(next);
    navigate('/exam/run');
  };

  const discard = () => {
    clearMockDraft();
    setDraft(null);
  };

  return (
    <div className="container stack-lg">
      <PageHeader
        eyebrow="Mock exam"
        title={name ? `Ready, ${firstName(name)}?` : 'Prepare your mock exam'}
        description={
          mockAvailable
            ? `The JAMB format: English (60 questions) plus three electives (40 questions each), 180 questions in ${MOCK_DURATION_MINUTES} minutes. Choose your electives, then a Gen Mock for each subject.`
            : 'Choose the exam board you are preparing for. Mock papers are available for JAMB.'
        }
      />

      {draft && (
        <div className="resume card">
          <div>
            <p className="eyebrow">Unfinished mock exam</p>
            <p className="resume__text">You can resume it or discard it to start a new one.</p>
          </div>
          <div className="resume__actions">
            <button type="button" className="btn btn--ghost" onClick={discard}>
              <Icon name="trash" size={16} /> Discard
            </button>
            <button type="button" className="btn btn--primary" onClick={() => navigate('/exam/run')}>
              Resume <Icon name="arrow-right" size={16} />
            </button>
          </div>
        </div>
      )}

      <section className="card stack-md" aria-labelledby="board-heading">
        <div>
          <h2 id="board-heading" className="section-title">
            Exam board
          </h2>
          <p className="small muted">Choose the examination you are preparing for.</p>
        </div>
        <div className="chip-picker" role="group" aria-label="Exam board">
          {EXAM_BOARDS.map((item) => {
            const isOn = item.id === boardId;
            return (
              <button
                key={item.id}
                type="button"
                className={isOn ? 'chip-option is-active' : 'chip-option'}
                aria-pressed={isOn}
                onClick={() => setBoardId(item.id)}
              >
                {item.name}
                <span className="small muted"> · {item.country}</span>
              </button>
            );
          })}
        </div>
      </section>

      {!mockAvailable && board && (
        <div className="callout">
          <Icon name="info" size={18} />
          <span>
            Mock papers for {board.name} are not available yet. JAMB is the only board with a mock. You can still see the{' '}
            {board.name} exam dates.{' '}
            <Link to="/dates" className="link-arrow">
              Exam dates
            </Link>
          </span>
        </div>
      )}

      {mockAvailable && (
        <div className="exam-setup">
          <section className="card" aria-labelledby="subjects-heading">
            <h2 id="subjects-heading" className="section-title">
              Subjects
            </h2>

            <div className="subject-option is-locked">
              <span className="subject-option__check" aria-hidden="true">
                <Icon name="check" size={16} />
              </span>
              <span>
                <strong>English Language</strong>
                <span className="small muted block">Compulsory · {MOCK_BLUEPRINT.english} questions</span>
              </span>
            </div>

            <p className="small muted">
              Choose exactly {MOCK_ELECTIVE_COUNT} electives ({selected.length} selected).
            </p>
            <div className="subject-options" role="group" aria-label="Elective subjects">
              {electives.map((subject) => {
                const isOn = selected.includes(subject.id);
                const disabled = !isOn && selected.length >= MOCK_ELECTIVE_COUNT;
                return (
                  <button
                    key={subject.id}
                    type="button"
                    className={`subject-option accent-${subject.accent}${isOn ? ' is-on' : ''}`}
                    aria-pressed={isOn}
                    disabled={disabled}
                    onClick={() => toggle(subject.id)}
                  >
                    <span className="subject-option__check" aria-hidden="true">
                      {isOn && <Icon name="check" size={16} />}
                    </span>
                    <span>
                      <strong>{subject.name}</strong>
                      <span className="small muted block">{MOCK_BLUEPRINT[subject.id]} questions</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="stack-md">
              <h3 className="section-title">Gen Mock for each subject</h3>
              <p className="small muted">Every subject has five Gen Mocks. Pick one for each subject on your paper.</p>
              {subjectsForExam.map((id) => (
                <label key={id} className="gen-mock-row">
                  <span>
                    <strong>{getSubject(id)?.name ?? id}</strong>
                  </span>
                  <select
                    className="gen-mock-select"
                    value={mockFor(id)}
                    onChange={(event) => setMocks((prev) => ({ ...prev, [id]: Number(event.target.value) }))}
                    aria-label={`Gen Mock for ${getSubject(id)?.name ?? id}`}
                  >
                    {GEN_MOCKS.map((mock) => (
                      <option key={mock} value={mock}>
                        Gen Mock {mock}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </section>

          <section className="card stack-md" aria-labelledby="time-heading">
            <h2 id="time-heading" className="section-title">
              Time and paper
            </h2>
            <div className="summary">
              <div>
                <span className="small muted">Questions</span>
                <strong>{paperSize}</strong>
              </div>
              <div>
                <span className="small muted">Subjects</span>
                <strong>{subjectsForExam.length}</strong>
              </div>
              <div>
                <span className="small muted">Time</span>
                <strong>{MOCK_DURATION_MINUTES} min</strong>
              </div>
            </div>

            <p className="small muted">
              The timer keeps running if you reload the page. The exam submits automatically when time runs out.
            </p>

            <div className="callout">
              <Icon name="info" size={18} />
              <span>
                Each mark is an estimate. JAMB does not publish its exact formula, and there is no negative marking.{' '}
                <Link to="/about" className="link-arrow">
                  How scores are estimated
                </Link>
              </span>
            </div>

            <button type="button" className="btn btn--primary btn--lg btn--block" onClick={start} disabled={!ready}>
              <Icon name="play" size={16} />{' '}
              {ready ? 'Start mock exam' : `Choose ${MOCK_ELECTIVE_COUNT - selected.length} more elective${MOCK_ELECTIVE_COUNT - selected.length === 1 ? '' : 's'}`}
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
