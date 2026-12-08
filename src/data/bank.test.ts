import { describe, expect, it } from 'vitest';
import { BANK_VERSION, ENGLISH_SET_COUNT, ENGLISH_SET_SIZE, MOCK_BLUEPRINT } from './blueprint';
import { PASSAGES, SET_1_PASSAGES } from './bank/passages';
import { ENGLISH_SET2_PASSAGES } from './bank/english-set2';
import { ENGLISH_SET3_PASSAGES } from './bank/english-set3';
import { ENGLISH_SET4_PASSAGES } from './bank/english-set4';
import { ENGLISH_SET5_PASSAGES } from './bank/english-set5';
import { QUESTIONS, englishSetQuestions, getPassage } from './questions';
import { SUBJECTS } from './subjects';
import type { SubjectId } from '../types';

const SUBJECT_IDS = SUBJECTS.map((s) => s.id);

describe('question bank integrity', () => {
  it('has the exact JAMB blueprint counts per subject', () => {
    for (const id of Object.keys(MOCK_BLUEPRINT) as SubjectId[]) {
      if (id === 'english') continue; // English is five sets of 60, checked below.
      const count = QUESTIONS.filter((question) => question.subject === id).length;
      expect(count, id).toBe(MOCK_BLUEPRINT[id]);
    }
  });

  it('publishes English as five full sets of 60 questions', () => {
    expect(ENGLISH_SET_COUNT).toBe(5);
    expect(ENGLISH_SET_SIZE).toBe(MOCK_BLUEPRINT.english);
    const english = QUESTIONS.filter((question) => question.subject === 'english');
    expect(english).toHaveLength(ENGLISH_SET_COUNT * ENGLISH_SET_SIZE);
    for (let set = 1; set <= ENGLISH_SET_COUNT; set++) {
      expect(englishSetQuestions(set), `set ${set}`).toHaveLength(ENGLISH_SET_SIZE);
    }
  });

  it('gives every English question a set number from 1 to 5', () => {
    const english = QUESTIONS.filter((question) => question.subject === 'english');
    for (const question of english) {
      expect([1, 2, 3, 4, 5], question.id).toContain(question.set);
    }
  });

  it('gives every non-English question no set number', () => {
    for (const question of QUESTIONS.filter((item) => item.subject !== 'english')) {
      expect(question.set, question.id).toBeUndefined();
    }
  });

  it('changes the bank version whenever the English sets are rebuilt', () => {
    expect(BANK_VERSION).toBe('bank-2026-12-english-sets');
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

  it('gives every English passage question a passage, in every set', () => {
    // Section A: comprehension (5), summary (5), cloze (10) and reading text (5).
    const passageTopics = ['Comprehension', 'Summary', 'Cloze', 'Reading text'];
    for (let set = 1; set <= ENGLISH_SET_COUNT; set++) {
      const needsPassage = englishSetQuestions(set).filter((question) => passageTopics.includes(question.topic));
      expect(needsPassage.length, `set ${set}`).toBe(25);
      expect(needsPassage.every((question) => question.passageId), `set ${set}`).toBe(true);
    }
  });

  it('follows the JAMB English blueprint section by section, in every set', () => {
    for (let set = 1; set <= ENGLISH_SET_COUNT; set++) {
      const english = englishSetQuestions(set);
      const count = (topic: string) => english.filter((question) => question.topic === topic).length;
      // Section A: Comprehension and Summary (25)
      expect(count('Comprehension'), `set ${set} comprehension`).toBe(5);
      expect(count('Summary'), `set ${set} summary`).toBe(5);
      expect(count('Cloze'), `set ${set} cloze`).toBe(10);
      expect(count('Reading text'), `set ${set} reading`).toBe(5);
      // Section B: Lexis and Structure (25)
      expect(count('Sentence interpretation'), `set ${set} interpretation`).toBe(5);
      expect(count('Antonyms'), `set ${set} antonyms`).toBe(5);
      expect(count('Synonyms'), `set ${set} synonyms`).toBe(5);
      expect(count('Basic grammar'), `set ${set} grammar`).toBe(10);
      // Section C: Oral Forms (10)
      const oral = ['Vowels', 'Consonants', 'Rhymes and homophones', 'Word stress', 'Emphatic stress'];
      for (const topic of oral) expect(count(topic), `set ${set} ${topic}`).toBe(2);
      expect(english, `set ${set}`).toHaveLength(ENGLISH_SET_SIZE);
    }
  });

  it('keeps each English passage inside the set that uses it', () => {
    const passagesBySet: Record<number, readonly { id: string }[]> = {
      1: SET_1_PASSAGES,
      2: ENGLISH_SET2_PASSAGES,
      3: ENGLISH_SET3_PASSAGES,
      4: ENGLISH_SET4_PASSAGES,
      5: ENGLISH_SET5_PASSAGES,
    };
    for (let set = 1; set <= ENGLISH_SET_COUNT; set++) {
      const own = new Set(passagesBySet[set]!.map((passage) => passage.id));
      for (const question of englishSetQuestions(set).filter((item) => item.passageId)) {
        expect(own.has(question.passageId!), `${question.id} in set ${set}`).toBe(true);
      }
    }
  });

  it('gives each English set a balanced answer key', () => {
    for (let set = 1; set <= ENGLISH_SET_COUNT; set++) {
      const letters = englishSetQuestions(set).map((question) => question.answerIndex);
      for (const letter of [0, 1, 2, 3]) {
        const share = letters.filter((value) => value === letter).length / letters.length;
        expect(share, `set ${set} letter ${letter}`).toBeGreaterThanOrEqual(0.15);
      }
    }
  });

  it('gives every English set its own unique question IDs', () => {
    const ids = QUESTIONS.filter((question) => question.subject === 'english').map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('includes diagrams for at least one question in each science subject and mathematics', () => {
    for (const id of ['mathematics', 'physics', 'chemistry', 'biology'] as SubjectId[]) {
      const withDiagram = QUESTIONS.filter((question) => question.subject === id && question.diagram);
      expect(withDiagram.length, id).toBeGreaterThan(0);
    }
  });

  it('gives every comprehension passage about the JAMB length of 200 words', () => {
    const comprehension = PASSAGES.filter((passage) => passage.kind === 'comprehension');
    // Three comprehension passages per set, five sets.
    expect(comprehension.length).toBe(ENGLISH_SET_COUNT * 3);
    for (const passage of comprehension) {
      const words = passage.paragraphs.join(' ').split(/\s+/).length;
      expect(words, passage.id).toBeGreaterThanOrEqual(150);
    }
  });

  it('keeps the bank hard: most items are hard and none are easy', () => {
    for (const id of Object.keys(MOCK_BLUEPRINT) as SubjectId[]) {
      const subject = QUESTIONS.filter((question) => question.subject === id);
      const share = (level: string) =>
        subject.filter((question) => question.difficulty === level).length / subject.length;
      expect(share('easy'), `${id} easy`).toBe(0);
      expect(share('hard'), `${id} hard`).toBeGreaterThanOrEqual(0.6);
    }
  });

  it('gives every cloze passage all ten numbered gaps', () => {
    const cloze = PASSAGES.filter((passage) => passage.kind === 'cloze');
    expect(cloze.length).toBe(ENGLISH_SET_COUNT);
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
