// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions';
import { Diagram } from './Diagram';

afterEach(() => cleanup());

describe('Diagram renderer', () => {
  const withDiagrams = QUESTIONS.filter((question) => question.diagram);

  it('renders every bank diagram without throwing', () => {
    for (const question of withDiagrams) {
      const { container, unmount } = render(<Diagram diagram={question.diagram!} />);
      expect(container.querySelector('figure.diagram'), question.id).not.toBeNull();
      expect(container.querySelector('figcaption')?.textContent, question.id).toBe(question.diagram!.caption);
      unmount();
    }
  });

  it('gives drawn diagrams an accessible name matching their caption', () => {
    const drawn = withDiagrams.filter((question) => question.diagram?.type !== 'table');
    expect(drawn.length).toBeGreaterThan(0);
    for (const question of drawn) {
      const { container, unmount } = render(<Diagram diagram={question.diagram!} />);
      const svg = container.querySelector('svg');
      expect(svg?.getAttribute('role'), question.id).toBe('img');
      expect(svg?.getAttribute('aria-label'), question.id).toBe(question.diagram!.caption);
      unmount();
    }
  });
});
