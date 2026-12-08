import { describe, expect, it } from 'vitest';
import { BANK_VERSION, GEN_MOCK_COUNT, MOCK_BLUEPRINT } from './blueprint';
import { MOCK_1_PASSAGES, PASSAGES } from './bank/passages';
import { ENGLISH_MOCK2_PASSAGES } from './bank/english-mock2';
import { ENGLISH_MOCK3_PASSAGES } from './bank/english-mock3';
import { ENGLISH_MOCK4_PASSAGES } from './bank/english-mock4';
import { ENGLISH_MOCK5_PASSAGES } from './bank/english-mock5';
import { QUESTIONS, getPassage, mockOf, mockQuestions } from './questions';
import { SUBJECTS } from './subjects';
import type { SubjectId } from '../types';

const SUBJECT_IDS = SUBJECTS.map((s) => s.id);
const MOCK_NUMBERS = Array.from({ length: GEN_MOCK_COUNT }, (_, index) => index + 1);

const PASSAGES_BY_MOCK: Record<number, readonly { id: string }[]> = {
  1: MOCK_1_PASSAGES,
  2: ENGLISH_MOCK2_PASSAGES,
  3: ENGLISH_MOCK3_PASSAGES,
  4: ENGLISH_MOCK4_PASSAGES,
  5: ENGLISH_MOCK5_PASSAGES,
};

describe('question bank integrity', () => {
  it('has the JAMB blueprint count in every Gen Mock of every subject', () => {
    for (const id of Object.keys(MOCK_BLUEPRINT) as SubjectId[]) {
      for (const mock of MOCK_NUMBERS) {
        const count = mockQuestions(id, mock).length;
        expect(count, `${id} Gen Mock ${mock}`).toBe(MOCK_BLUEPRINT[id]);
      }
    }
  });

  it('publishes five Gen Mocks for every subject', () => {
    expect(GEN_MOCK_COUNT).toBe(5);
    for (const id of SUBJECT_IDS) {
      const mocks = new Set(QUESTIONS.filter((question) => question.subject === id).map(mockOf));
      expect([...mocks].sort(), id).toEqual(MOCK_NUMBERS);
    }
  });

  it('gives every question a Gen Mock number from 1 to 5', () => {
    for (const question of QUESTIONS) {
      expect(MOCK_NUMBERS, question.id).toContain(mockOf(question));
    }
  });

  it('changes the bank version whenever the Gen Mocks are rebuilt', () => {
    expect(BANK_VERSION).toBe('bank-2026-12-gen-mocks');
  });

  it('has unique question ids', () => {
    const ids = QUESTIONS.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every question exactly four options and a valid answer index', () => {
    for (const question of QUESTIONS) {
      expect(question.options, question.id).toHaveLength(4);
      expect([0, 1, 2, 3], question.id).toContain(question.answerIndex);
      expect(new Set(question.options).size, `${question.id} has duplicate options`).toBe(4);
    }
  });

  it('gives every question a prompt, explanation and topic', () => {
    for (const question of QUESTIONS) {
      expect(question.prompt.trim(), question.id).not.toBe('');
      expect(question.explanation.trim(), question.id).not.toBe('');
      expect(question.topic.trim(), question.id).not.toBe('');
      expect(SUBJECT_IDS, question.id).toContain(question.subject);
    }
  });

  it('tags every question as original', () => {
    expect(QUESTIONS.every((question) => question.source === 'original')).toBe(true);
  });

  it('only references passages that exist', () => {
    for (const question of QUESTIONS.filter((item) => item.passageId)) {
      expect(getPassage(question.passageId), question.id).toBeDefined();
    }
  });

  it('gives every English passage question a passage, in every Gen Mock', () => {
    // Section A: comprehension (5), summary (5), cloze (10) and reading text (5).
    const passageTopics = ['Comprehension', 'Summary', 'Cloze', 'Reading text'];
    for (const mock of MOCK_NUMBERS) {
      const needsPassage = mockQuestions('english', mock).filter((question) => passageTopics.includes(question.topic));
      expect(needsPassage.length, `Gen Mock ${mock}`).toBe(25);
      expect(needsPassage.every((question) => question.passageId), `Gen Mock ${mock}`).toBe(true);
    }
  });

  it('follows the JAMB English blueprint section by section, in every Gen Mock', () => {
    for (const mock of MOCK_NUMBERS) {
      const english = mockQuestions('english', mock);
      const count = (topic: string) => english.filter((question) => question.topic === topic).length;
      // Section A: Comprehension and Summary (25)
      expect(count('Comprehension'), `Gen Mock ${mock} comprehension`).toBe(5);
      expect(count('Summary'), `Gen Mock ${mock} summary`).toBe(5);
      expect(count('Cloze'), `Gen Mock ${mock} cloze`).toBe(10);
      expect(count('Reading text'), `Gen Mock ${mock} reading`).toBe(5);
      // Section B: Lexis and Structure (25)
      expect(count('Sentence interpretation'), `Gen Mock ${mock} interpretation`).toBe(5);
      expect(count('Antonyms'), `Gen Mock ${mock} antonyms`).toBe(5);
      expect(count('Synonyms'), `Gen Mock ${mock} synonyms`).toBe(5);
      expect(count('Basic grammar'), `Gen Mock ${mock} grammar`).toBe(10);
      // Section C: Oral Forms (10)
      const oral = ['Vowels', 'Consonants', 'Rhymes and homophones', 'Word stress', 'Emphatic stress'];
      for (const topic of oral) expect(count(topic), `Gen Mock ${mock} ${topic}`).toBe(2);
      expect(english, `Gen Mock ${mock}`).toHaveLength(MOCK_BLUEPRINT.english);
    }
  });

  it('keeps each English passage inside the Gen Mock that uses it', () => {
    for (const mock of MOCK_NUMBERS) {
      const own = new Set(PASSAGES_BY_MOCK[mock]!.map((passage) => passage.id));
      for (const question of mockQuestions('english', mock).filter((item) => item.passageId)) {
        expect(own.has(question.passageId!), `${question.id} in Gen Mock ${mock}`).toBe(true);
      }
    }
  });

  it('gives each Gen Mock a balanced answer key', () => {
    for (const id of SUBJECT_IDS) {
      for (const mock of MOCK_NUMBERS) {
        const letters = mockQuestions(id, mock).map((question) => question.answerIndex);
        for (const letter of [0, 1, 2, 3]) {
          const share = letters.filter((value) => value === letter).length / letters.length;
          expect(share, `${id} Gen Mock ${mock} letter ${letter}`).toBeGreaterThanOrEqual(0.15);
        }
      }
    }
  });

  it('includes diagrams for at least one question in each science subject and mathematics', () => {
    for (const id of ['mathematics', 'physics', 'chemistry', 'biology'] as SubjectId[]) {
      const withDiagram = QUESTIONS.filter((question) => question.subject === id && question.diagram);
      expect(withDiagram.length, id).toBeGreaterThan(0);
    }
  });

  it('gives every comprehension passage about the JAMB length of 150 words or more', () => {
    const comprehension = PASSAGES.filter((passage) => passage.kind === 'comprehension');
    // Three comprehension passages per Gen Mock.
    expect(comprehension.length).toBe(GEN_MOCK_COUNT * 3);
    for (const passage of comprehension) {
      const words = passage.paragraphs.join(' ').split(/\s+/).length;
      expect(words, passage.id).toBeGreaterThanOrEqual(150);
    }
  });

  it('keeps the bank hard: most items are hard and none are easy, in every Gen Mock', () => {
    for (const id of Object.keys(MOCK_BLUEPRINT) as SubjectId[]) {
      for (const mock of MOCK_NUMBERS) {
        const questions = mockQuestions(id, mock);
        const share = (level: string) =>
          questions.filter((question) => question.difficulty === level).length / questions.length;
        expect(share('easy'), `${id} Gen Mock ${mock} easy`).toBe(0);
        expect(share('hard'), `${id} Gen Mock ${mock} hard`).toBeGreaterThanOrEqual(0.6);
      }
    }
  });

  it('gives every cloze passage all ten numbered gaps', () => {
    const cloze = PASSAGES.filter((passage) => passage.kind === 'cloze');
    expect(cloze.length).toBe(GEN_MOCK_COUNT);
    for (const passage of cloze) {
      const text = passage.paragraphs.join(' ');
      for (let gap = 1; gap <= 10; gap++) {
        expect(text, `${passage.id} gap (${gap})`).toContain(`(${gap}) ___`);
      }
    }
  });

  it('has an answer key that is not always the same letter', () => {
    const letters = new Set(QUESTIONS.map((question) => question.answerIndex));
    expect(letters.size).toBe(4);
  });
});

describe('answer keys checked by hand', () => {
  // Each entry is a row that was wrong before and has been re-derived. The expected
  // value is the correct option's text, so a future edit cannot quietly move it.
  const CHECKED: Array<[string, string]> = [
    ['che-m3-03', '35%'], // N in NH₄NO₃: 28 / 80
    ['che-m5-03', '26.7%'], // S in MgSO₄: 32 / 120
    ['che-m3-24', 'HCO₃⁻ and H₂CO₃'], // H₂O/OH⁻ is also a pair here, so it cannot be a distractor
    ['bio-m2-20', '2 net ATP'], // glycolysis makes 4 ATP gross and 2 net
  ];

  it.each(CHECKED)('%s keeps its checked correct option', (id, expected) => {
    const question = QUESTIONS.find((q) => q.id === id);
    expect(question).toBeDefined();
    expect(question?.options[question.answerIndex]).toBe(expected);
  });
});
