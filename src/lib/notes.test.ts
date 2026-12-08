import { describe, expect, it } from 'vitest';
import { LESSONS_BY_SUBJECT } from '../data/lessons';
import { QUESTIONS } from '../data/questions';
import { SUBJECTS, getSubject } from '../data/subjects';
import { workedExamples } from './examples';
import { escapeHtml, lessonDocument, lessonFileName, subjectDocument, subjectFileName } from './notes';

describe('escapeHtml', () => {
  it('escapes markup characters', () => {
    expect(escapeHtml(`<b>"x" & 'y'</b>`)).toBe('&lt;b&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/b&gt;');
  });
});

describe('file names', () => {
  it('uses subject and a URL-safe topic slug', () => {
    expect(lessonFileName('chemistry', 'Hess’s law')).toBe('gen300-chemistry-hess-s-law.html');
    expect(subjectFileName('biology')).toBe('gen300-biology-notes.html');
  });
});

describe('worked examples', () => {
  it('returns two questions per topic, all from that topic', () => {
    for (const subject of SUBJECTS) {
      for (const lesson of LESSONS_BY_SUBJECT[subject.id] ?? []) {
        const examples = workedExamples(subject.id, lesson.topic);
        expect(examples.length).toBeGreaterThan(0);
        expect(examples.length).toBeLessThanOrEqual(2);
        for (const question of examples) {
          expect(question.subject).toBe(subject.id);
          expect(question.topic).toBe(lesson.topic);
        }
      }
    }
  });

  it('is deterministic', () => {
    const first = workedExamples('mathematics', 'Sets').map((q) => q.id);
    const second = workedExamples('mathematics', 'Sets').map((q) => q.id);
    expect(first).toEqual(second);
    expect(QUESTIONS.some((q) => q.id === first[0])).toBe(true);
  });
});

describe('notes documents', () => {
  const subject = getSubject('mathematics');
  if (!subject) throw new Error('mathematics subject missing');
  const lesson = LESSONS_BY_SUBJECT.mathematics?.find((entry) => entry.topic === 'Sets');
  if (!lesson) throw new Error('Sets lesson missing');
  const notes = { lesson, examples: workedExamples('mathematics', 'Sets') };

  it('builds a complete single-topic page with workings and an answer', () => {
    const html = lessonDocument(subject, notes);
    expect(html.startsWith('<!doctype html>')).toBe(true);
    expect(html).toContain('<h2>How to solve it</h2>');
    expect(html).toContain('The idea in plain words');
    expect(html).toContain('<h2>Rules to remember</h2>');
    expect(html).toContain('Worked example 1');
    expect(html).toContain('Answer: ');
    expect(html).not.toContain('<script');
  });

  it('escapes lesson text, so no raw markup from content reaches the page', () => {
    const html = lessonDocument(subject, { lesson: { ...lesson, summary: '<img src=x onerror=alert(1)>' }, examples: [] });
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;img');
  });

  it('builds a subject bundle with a contents list covering every topic', () => {
    const entries = (LESSONS_BY_SUBJECT.mathematics ?? []).map((item) => ({
      lesson: item,
      examples: workedExamples('mathematics', item.topic),
    }));
    const html = subjectDocument(subject, entries);
    expect(html.match(/<li><a href="#/g)?.length).toBe(entries.length);
    for (const entry of entries) {
      expect(html).toContain(escapeHtml(entry.lesson.topic));
    }
  });
});

describe('notes text', () => {
  it('separates sections with real newlines, never literal backslashes', () => {
    const subject = getSubject('mathematics');
    const lesson = LESSONS_BY_SUBJECT.mathematics?.[0];
    if (!subject || !lesson) throw new Error('fixture missing');
    const html = subjectDocument(subject, [{ lesson, examples: workedExamples('mathematics', lesson.topic) }]);
    expect(html).not.toContain('\\n');
  });
});
