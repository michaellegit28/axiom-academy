import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../questions';
import { LESSONS_BY_SUBJECT } from './index';
import { listTopics } from '../../lib/study';
import { SUBJECTS } from '../subjects';

describe('lessons', () => {
  for (const subject of SUBJECTS) {
    it(`${subject.id}: every topic has exactly one lesson, and no lesson is orphaned`, () => {
      const bankTopics = listTopics(subject.id, QUESTIONS).map((entry) => entry.topic);
      const lessons = LESSONS_BY_SUBJECT[subject.id] ?? [];
      const lessonTopics = lessons.map((lesson) => lesson.topic);

      expect(new Set(lessonTopics).size).toBe(lessonTopics.length);
      expect([...lessonTopics].sort()).toEqual([...bankTopics].sort());
    });

    it(`${subject.id}: every lesson has substance`, () => {
      for (const lesson of LESSONS_BY_SUBJECT[subject.id] ?? []) {
        expect(lesson.summary.length).toBeGreaterThan(20);
        expect(lesson.intuition.length).toBeGreaterThanOrEqual(80);
        expect(lesson.concepts.length).toBeGreaterThanOrEqual(3);
        for (const paragraph of lesson.concepts) expect(paragraph.length).toBeGreaterThanOrEqual(160);
        expect(lesson.facts.length).toBeGreaterThanOrEqual(3);
        expect(lesson.method.length).toBeGreaterThanOrEqual(3);
        expect(lesson.pitfalls.length).toBeGreaterThanOrEqual(2);
      }
    });
  }
});
