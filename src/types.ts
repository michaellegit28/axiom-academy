/** Shared domain types. Keep this file free of runtime code. */

export type SubjectId = 'english' | 'mathematics' | 'physics' | 'chemistry' | 'biology';

export type Difficulty = 'easy' | 'medium' | 'hard';

/**
 * Where a question came from. `original` questions are written for Gen 300+;
 * `sample` is retained for the interface preview only.
 */
export type QuestionSource = 'original' | 'sample' | 'past-question';

/**
 * `draft` questions are written but not yet checked by a subject specialist.
 * The About page says so, so learners know what they are practising with.
 */
export type ReviewStatus = 'draft' | 'reviewed';

export interface Subject {
  id: SubjectId;
  name: string;
  tagline: string;
  accent: 'emerald' | 'amber' | 'sky' | 'rose' | 'violet';
  compulsory: boolean;
}

/** A reading passage shared by several questions (comprehension or cloze). */
export interface Passage {
  id: string;
  title: string;
  kind: 'comprehension' | 'cloze';
  paragraphs: string[];
}

/* ---------- Diagram specifications (rendered by src/diagrams) ---------- */

export interface BarDiagram {
  type: 'bar';
  caption: string;
  xLabel: string;
  yLabel: string;
  labels: string[];
  values: number[];
}

export interface LineDiagram {
  type: 'line';
  caption: string;
  xLabel: string;
  yLabel: string;
  points: [number, number][];
}

export interface TriangleDiagram {
  type: 'triangle';
  caption: string;
  /** Side labels. Sides are AB (left edge), BC (base) and CA (right edge). */
  sides: { AB?: string; BC?: string; CA?: string };
  /** Optional angle labels at each vertex. */
  angles?: { A?: string; B?: string; C?: string };
  /** Marks a right angle at one vertex. */
  rightAngleAt?: 'A' | 'B' | 'C';
}

export interface RectangleDiagram {
  type: 'rectangle';
  caption: string;
  width: string;
  height: string;
  /** Label for the diagonal, if drawn. */
  diagonal?: string;
}

export interface CircleDiagram {
  type: 'circle';
  caption: string;
  /** Label written across the horizontal diameter. */
  diameter: string;
}

export interface ForceDiagram {
  type: 'force';
  caption: string;
  body: string;
  arrows: { dir: 'up' | 'down' | 'left' | 'right'; label: string }[];
}

export interface ProjectileDiagram {
  type: 'projectile';
  caption: string;
  angle: string;
}

export interface CircuitDiagram {
  type: 'circuit';
  caption: string;
  components: { kind: 'battery' | 'resistor' | 'bulb' | 'ammeter' | 'switch'; label: string }[];
}

export interface LabelledPart {
  kind: 'rect' | 'ellipse';
  /** Bounding box in SVG units. */
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  /** Which side the letter label is written on. */
  side: 'left' | 'right';
  fill?: string;
}

export interface LabelledDiagram {
  type: 'labelled';
  caption: string;
  width: number;
  height: number;
  parts: LabelledPart[];
}

export interface TableDiagram {
  type: 'table';
  caption: string;
  head: string[];
  rows: string[][];
}

export type Diagram =
  | BarDiagram
  | LineDiagram
  | TriangleDiagram
  | RectangleDiagram
  | CircleDiagram
  | ForceDiagram
  | ProjectileDiagram
  | CircuitDiagram
  | LabelledDiagram
  | TableDiagram;

export interface Question {
  id: string;
  subject: SubjectId;
  topic: string;
  difficulty: Difficulty;
  source: QuestionSource;
  reviewStatus: ReviewStatus;
  /** Gen Mock this question belongs to (1 to 5). Every subject has five Gen Mocks. */
  mock?: number;
  /** Id of a shared passage shown alongside the question. */
  passageId?: string;
  diagram?: Diagram;
  prompt: string;
  /** Exactly four options, labelled A–D in the UI. */
  options: readonly [string, string, string, string];
  /** Zero-based index into `options`. */
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

/**
 * practice: a practice session across a subject (or a topic study session, when `topic` is set).
 * topic: a timed-free test of one topic, taken without answers shown until the end.
 * mock: a full JAMB-style paper.
 */
export type AttemptMode = 'practice' | 'topic' | 'mock';

/** One learner answer. `selected` is null when the question was skipped. */
export interface AnswerRecord {
  questionId: string;
  selected: number | null;
}

/** A completed session, persisted locally in the learner's browser. */
export interface Attempt {
  id: string;
  /** Question bank version the session was taken against. Missing on older records. */
  bankVersion?: string;
  mode: AttemptMode;
  subjects: SubjectId[];
  startedAt: string;
  finishedAt: string;
  durationSeconds: number;
  questionIds: string[];
  answers: AnswerRecord[];
  /** The topic studied or tested, for topic sessions. Missing on other sessions. */
  topic?: string;
}
