import { MOCK_BLUEPRINT, TOTAL_MAX_SCORE, SUBJECT_MAX_SCORE } from '../data/blueprint';
import type { AnswerRecord, Question, SubjectId } from '../types';

export interface GroupScore {
  correct: number;
  total: number;
  percent: number;
}

export interface SubjectScore extends GroupScore {
  subject: SubjectId;
}

export interface TopicScore extends GroupScore {
  subject: SubjectId;
  topic: string;
}

export interface ScoreSummary extends GroupScore {
  attempted: number;
  bySubject: SubjectScore[];
  byTopic: TopicScore[];
}

/** Percentage rounded to the nearest whole number; 0 when there is nothing to score. */
export function toPercent(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

/**
 * Scores a list of answers against the questions they were given for.
 * JAMB has no negative marking, so unanswered (null) questions simply score
 * nothing; they are reported separately as `attempted`.
 */
export function scoreAnswers(questions: readonly Question[], answers: readonly AnswerRecord[]): ScoreSummary {
  const selectedById = new Map<string, number | null>(answers.map((a) => [a.questionId, a.selected]));

  let correct = 0;
  let attempted = 0;
  const subjectMap = new Map<SubjectId, GroupScore>();
  const topicMap = new Map<string, TopicScore>();

  for (const question of questions) {
    const selected = selectedById.get(question.id) ?? null;
    const isCorrect = selected === question.answerIndex;
    if (selected !== null) attempted += 1;
    if (isCorrect) correct += 1;

    const subjectEntry = subjectMap.get(question.subject) ?? { correct: 0, total: 0, percent: 0 };
    subjectEntry.total += 1;
    if (isCorrect) subjectEntry.correct += 1;
    subjectMap.set(question.subject, subjectEntry);

    const topicKey = `${question.subject}::${question.topic}`;
    const topicEntry: TopicScore = topicMap.get(topicKey) ?? {
      subject: question.subject,
      topic: question.topic,
      correct: 0,
      total: 0,
      percent: 0,
    };
    topicEntry.total += 1;
    if (isCorrect) topicEntry.correct += 1;
    topicMap.set(topicKey, topicEntry);
  }

  const withPercent = <T extends GroupScore>(entry: T): T => ({ ...entry, percent: toPercent(entry.correct, entry.total) });

  const bySubject: SubjectScore[] = [...subjectMap.entries()].map(([subject, entry]) => ({
    subject,
    ...withPercent(entry),
  }));

  const byTopic: TopicScore[] = [...topicMap.values()]
    .map((entry) => withPercent(entry))
    .sort((a, b) => a.percent - b.percent || a.topic.localeCompare(b.topic));

  return {
    correct,
    total: questions.length,
    percent: toPercent(correct, questions.length),
    attempted,
    bySubject,
    byTopic,
  };
}

/**
 * Estimated JAMB score for one subject, out of 100.
 *
 * JAMB does not publish its exact formula. This estimate scales the correct
 * count to the 100-mark scale using the paper's item count: English has 60
 * items (about 1.67 marks each), and each other subject has 40 items (2.5
 * marks each). There is no negative marking. The official score is final.
 */
export function estimateSubjectScore(subject: SubjectId, correct: number): number {
  const items = MOCK_BLUEPRINT[subject];
  const raw = (correct * SUBJECT_MAX_SCORE) / items;
  return Math.min(SUBJECT_MAX_SCORE, Math.max(0, raw));
}

/** Estimated total for a list of subject scores, out of 400, as a whole number. */
export function estimateTotal(subjectScores: readonly { subject: SubjectId; correct: number }[]): number {
  const sum = subjectScores.reduce((acc, s) => acc + estimateSubjectScore(s.subject, s.correct), 0);
  return Math.min(TOTAL_MAX_SCORE, Math.round(sum));
}

/** Fisher–Yates shuffle that returns a new array. `rng` is injectable for tests. */
export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

/**
 * Builds a full-length mock paper from the JAMB blueprint. Each subject uses the
 * Gen Mock chosen for it (default 1). English keeps its bank order so reading
 * passages stay together. Other subjects are shuffled.
 */
export function buildMockPaper(
  bank: readonly Question[],
  subjects: readonly SubjectId[],
  rng: () => number = Math.random,
  mocks: Partial<Record<SubjectId, number>> = {},
): Question[] {
  return subjects.flatMap((subject) => {
    const mock = mocks[subject] ?? 1;
    const pool = bank.filter((q) => q.subject === subject && (q.mock ?? 1) === mock);
    if (subject === 'english') return pool;
    return shuffle(pool, rng);
  });
}

/** Formats seconds as H:MM:SS or M:SS. Negative values clamp to zero. */
export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}
