import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { EmptyState, PageHeader } from '../components/ui';
import { QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { buildMockPaper } from '../lib/scoring';
import { clearMockDraft, loadMockDraft, saveMockDraft, type MockDraft } from '../lib/storage';
import type { SubjectId } from '../types';

const MAX_ELECTIVES = 3;
const DURATION_OPTIONS = [30, 60, 90, 120] as const;
const MAX_QUESTIONS_PER_SUBJECT = 40;

export default function ExamSetup() {
  useDocumentTitle('Mock exam');
  const navigate = useNavigate();

  const electives = useMemo(() => SUBJECTS.filter((s) => !s.compulsory), []);
  const [selected, setSelected] = useState<SubjectId[]>([]);
  const [minutes, setMinutes] = useState<number>(60);
  const [draft, setDraft] = useState<MockDraft | null>(() => loadMockDraft());

  const toggle = (id: SubjectId) =>
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= MAX_ELECTIVES) return prev;
      return [...prev, id];
    });

  const subjectsForExam: SubjectId[] = ['english', ...selected];
  const paperPreview = buildMockPaper(QUESTIONS, subjectsForExam, MAX_QUESTIONS_PER_SUBJECT, () => 0.5);

  const start = () => {
    const paper = buildMockPaper(QUESTIONS, subjectsForExam, MAX_QUESTIONS_PER_SUBJECT);
    const next: MockDraft = {
      subjects: subjectsForExam,
      questionIds: paper.map((q) => q.id),
      answers: {},
      flagged: [],
      currentIndex: 0,
      endsAt: Date.now() + minutes * 60_000,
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
        title="Set up your mock exam"
        description="English is compulsory. Add up to three electives, choose a time limit, and sit the paper in full-screen exam mode."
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
              <span className="small muted block">Compulsory</span>
            </span>
          </div>

          <p className="small muted">
            Choose up to {MAX_ELECTIVES} electives ({selected.length} selected).
          </p>
          <div className="subject-options" role="group" aria-label="Elective subjects">
            {electives.map((subject) => {
              const isOn = selected.includes(subject.id);
              const disabled = !isOn && selected.length >= MAX_ELECTIVES;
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
                    <span className="small muted block">
                      {QUESTIONS.filter((q) => q.subject === subject.id).length} questions available
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="card" aria-labelledby="time-heading">
          <h2 id="time-heading" className="section-title">
            Time limit
          </h2>
          <div className="chip-picker" role="group" aria-label="Time limit in minutes">
            {DURATION_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={minutes === option ? 'chip-option is-active' : 'chip-option'}
                aria-pressed={minutes === option}
                onClick={() => setMinutes(option)}
              >
                {option} min
              </button>
            ))}
          </div>
          <p className="small muted">
            This is a practice time limit you choose. It is not an official JAMB timing.
          </p>

          <div className="summary">
            <div>
              <span className="small muted">Questions</span>
              <strong>{paperPreview.length}</strong>
            </div>
            <div>
              <span className="small muted">Subjects</span>
              <strong>{subjectsForExam.length}</strong>
            </div>
            <div>
              <span className="small muted">Time</span>
              <strong>{minutes} min</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary btn--lg btn--block"
            onClick={start}
            disabled={paperPreview.length === 0}
          >
            <Icon name="play" size={16} /> Start mock exam
          </button>
          {paperPreview.length === 0 && (
            <EmptyState title="No questions for this selection" description="Try different subjects." />
          )}
        </section>
      </div>
    </div>
  );
}
