import { describe, expect, it } from 'vitest';
import { MOCK_BLUEPRINT } from './blueprint';
import { PASSAGES } from './bank/passages';
import { QUESTIONS, getPassage } from './questions';
import { SUBJECTS } from './subjects';
import type { SubjectId } from '../types';

const SUBJECT_IDS = SUBJECTS.map((s) => s.id);

describe('question bank integrity', () => {
  it('has the exact JAMB blueprint counts per subject', () => {
    for (const id of Object.keys(MOCK_BLUEPRINT) as SubjectId[]) {
      const count = QUESTIONS.filter((question) => question.subject === id).length;
      expect(count, id).toBe(MOCK_BLUEPRINT[id]);
    }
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

  it('gives every English passage question a passage', () => {
    const english = QUESTIONS.filter((question) => question.subject === 'english');
    // Section A: comprehension (5), summary (5), cloze (10) and reading text (5).
    const passageTopics = ['Comprehension', 'Summary', 'Cloze', 'Reading text'];
    const needsPassage = english.filter((question) => passageTopics.includes(question.topic));
    expect(needsPassage.length).toBe(25);
    expect(needsPassage.every((question) => question.passageId)).toBe(true);
  });

  it('follows the JAMB English blueprint section by section', () => {
    const english = QUESTIONS.filter((question) => question.subject === 'english');
    const count = (topic: string) => english.filter((question) => question.topic === topic).length;
    // Section A: Comprehension and Summary (25)
    expect(count('Comprehension')).toBe(5);
    expect(count('Summary')).toBe(5);
    expect(count('Cloze')).toBe(10);
    expect(count('Reading text')).toBe(5);
    // Section B: Lexis and Structure (25)
    expect(count('Sentence interpretation')).toBe(5);
    expect(count('Antonyms')).toBe(5);
    expect(count('Synonyms')).toBe(5);
    expect(count('Basic grammar')).toBe(10);
    // Section C: Oral Forms (10)
    const oral = ['Vowels', 'Consonants', 'Rhymes and homophones', 'Word stress', 'Emphatic stress'];
    for (const topic of oral) expect(count(topic), topic).toBe(2);
  });

  it('includes diagrams for at least one question in each science subject and mathematics', () => {
    for (const id of ['mathematics', 'physics', 'chemistry', 'biology'] as SubjectId[]) {
      const withDiagram = QUESTIONS.filter((question) => question.subject === id && question.diagram);
      expect(withDiagram.length, id).toBeGreaterThan(0);
    }
  });

  it('gives every comprehension passage about the JAMB length of 200 words', () => {
    const comprehension = PASSAGES.filter((passage) => passage.kind === 'comprehension');
    expect(comprehension.length).toBe(3);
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

  it('gives the cloze passage all ten numbered gaps', () => {
    const cloze = PASSAGES.find((passage) => passage.kind === 'cloze');
    expect(cloze).toBeDefined();
    const text = cloze!.paragraphs.join(' ');
    for (let gap = 1; gap <= 10; gap++) {
      expect(text, `gap (${gap})`).toContain(`(${gap}) ___`);
    }
  });

  it('has an answer key that is not always the same letter', () => {
    const letters = new Set(QUESTIONS.map((question) => question.answerIndex));
    expect(letters.size).toBe(4);
  });
});
