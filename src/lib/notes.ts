import { getPassage } from '../data/questions';
import type { LessonDraft } from '../data/lessons';
import type { Question, Subject, SubjectId } from '../types';
import { topicSlug } from './study';

/**
 * Builds the downloadable study notes. Each file is a single self-contained HTML
 * page with its styles inline, so it opens offline in any browser. Students can
 * print it or use Save as PDF to keep a PDF copy. Nothing here needs a server.
 */

export interface LessonNotes {
  lesson: LessonDraft;
  examples: Question[];
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function lessonFileName(subject: SubjectId, topic: string): string {
  return `gen300-${subject}-${topicSlug(topic)}.html`;
}

export function subjectFileName(subject: SubjectId): string {
  return `gen300-${subject}-notes.html`;
}

const STYLE = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #fbfaf6; color: #17201d; font-family: Georgia, 'Iowan Old Style', 'Times New Roman', serif; line-height: 1.6; }
  main { max-width: 760px; margin: 0 auto; padding: 40px 24px 64px; }
  .meta { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: #0b7a62; margin: 0 0 8px; }
  h1 { font-size: 32px; line-height: 1.2; margin: 0 0 12px; }
  h2 { font-size: 22px; margin: 36px 0 12px; padding-top: 14px; border-top: 2px solid #0b7a62; }
  h3 { font-size: 17px; margin: 24px 0 8px; }
  .lead { font-size: 18px; color: #37504b; margin: 0 0 8px; }
  p { margin: 0 0 12px; }
  ul { margin: 0 0 12px; padding-left: 22px; }
  li { margin-bottom: 6px; }
  .plain { background: #fff7e6; border-left: 4px solid #a86a0c; padding: 12px 16px; border-radius: 6px; margin: 0 0 8px; }
  .rules { background: #eef6f3; border-left: 4px solid #0b7a62; padding: 14px 18px; border-radius: 6px; }
  .example { border: 1px solid #d5d9d2; border-radius: 8px; padding: 16px 18px; margin: 0 0 18px; background: #fff; break-inside: avoid; }
  .example__label { font-family: system-ui, sans-serif; font-size: 13px; font-weight: 700; color: #0b7a62; margin: 0 0 6px; text-transform: uppercase; letter-spacing: .06em; }
  .passage { background: #f4f3ee; padding: 10px 14px; border-radius: 6px; margin: 0 0 12px; font-size: 15px; }
  .options { list-style: none; padding: 0; margin: 12px 0; }
  .options li { margin: 0 0 6px; padding: 6px 10px; border: 1px solid #e1e4dd; border-radius: 6px; }
  .options li.is-answer { border-color: #0b7a62; background: #e6f4ee; font-weight: 700; }
  .working { border-top: 1px dashed #b9c4bd; margin-top: 10px; padding-top: 10px; }
  .working strong { font-family: system-ui, sans-serif; font-size: 13px; text-transform: uppercase; letter-spacing: .06em; color: #37504b; }
  .contents li { margin-bottom: 4px; }
  .contents a { color: #0b7a62; }
  footer { margin-top: 48px; padding-top: 16px; border-top: 1px solid #d5d9d2; font-family: system-ui, sans-serif; font-size: 13px; color: #5b716c; }
  @media print { body { background: #fff; } main { padding: 0; } h2 { break-after: avoid; } }
`;

function paragraphs(items: string[]): string {
  return items.map((item) => `<p>${escapeHtml(item)}</p>`).join('\n');
}

function list(items: string[]): string {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function exampleHtml(question: Question, number: number): string {
  const passage = getPassage(question.passageId);
  const passageHtml = passage
    ? `<div class="passage"><p><strong>${escapeHtml(passage.title)}</strong></p>${passage.paragraphs
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join('')}</div>`
    : '';
  const diagramHtml = question.diagram
    ? `<p><em>Figure: ${escapeHtml(question.diagram.caption)}. The diagram is shown in the app.</em></p>`
    : '';
  const options = question.options
    .map((option, index) => {
      const cls = index === question.answerIndex ? ' class="is-answer"' : '';
      return `<li${cls}><strong>${LETTERS[index]}.</strong> ${escapeHtml(option)}</li>`;
    })
    .join('');
  return `<section class="example">
  <p class="example__label">Worked example ${number}</p>
  ${passageHtml}${diagramHtml}
  <p>${escapeHtml(question.prompt)}</p>
  <ul class="options">${options}</ul>
  <div class="working"><strong>Working</strong><p>${escapeHtml(question.explanation)}</p><p><strong>Answer: ${LETTERS[question.answerIndex]}</strong></p></div>
</section>`;
}

/**
 * The body of one lesson. `titleLevel` is the heading level for the topic name,
 * or null when the page already has the topic as its h1. Section headings sit
 * one level below the topic name.
 */
function lessonBody(notes: LessonNotes, titleLevel: number | null): string {
  const { lesson, examples } = notes;
  const sectionLevel = titleLevel === null ? 2 : titleLevel + 1;
  const h = (level: number) => `h${level}`;
  const titleHtml =
    titleLevel === null
      ? ''
      : `<${h(titleLevel)} id="${topicSlug(lesson.topic)}">${escapeHtml(lesson.topic)}</${h(titleLevel)}>\n`;
  const examplesHtml = examples.length
    ? examples.map((question, index) => exampleHtml(question, index + 1)).join('\n')
    : '<p>No worked examples are available for this topic yet.</p>';
  return `${titleHtml}<p class="lead">${escapeHtml(lesson.summary)}</p>
<div class="plain"><strong>The idea in plain words.</strong> ${escapeHtml(lesson.intuition)}</div>
<${h(sectionLevel)}>Key ideas</${h(sectionLevel)}>
${paragraphs(lesson.concepts)}
<${h(sectionLevel)}>How to solve it</${h(sectionLevel)}>
<ol>${lesson.method.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
<${h(sectionLevel)}>Rules to remember</${h(sectionLevel)}>
<div class="rules">${list(lesson.facts)}</div>
<${h(sectionLevel)}>Common mistakes</${h(sectionLevel)}>
${list(lesson.pitfalls)}
<${h(sectionLevel)}>Worked examples</${h(sectionLevel)}>
${examplesHtml}`;
}

function documentShell(title: string, body: string, subject: Subject): string {
  const stamp = new Date().toISOString().slice(0, 10);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="generator" content="Gen 300+ ${escapeHtml(subject.name)} notes" />
<title>${escapeHtml(title)} · Gen 300+</title>
<style>${STYLE}</style>
</head>
<body>
<main>
${body}
<footer>Gen 300+ study notes for ${escapeHtml(subject.name)}, downloaded ${stamp}. This is an independent study aid and is not affiliated with JAMB. Notes and questions are for practice; check against your school textbook.</footer>
</main>
</body>
</html>
`;
}

/** A single-topic lesson as a standalone document. */
export function lessonDocument(subject: Subject, notes: LessonNotes): string {
  const body = `<p class="meta">${escapeHtml(subject.name)} · Lesson</p>
<h1>${escapeHtml(notes.lesson.topic)}</h1>
${lessonBody(notes, null)}`;
  return documentShell(`${notes.lesson.topic} · ${subject.name}`, body, subject);
}

/** Every lesson in a subject as one document, with a contents list. */
export function subjectDocument(subject: Subject, entries: LessonNotes[]): string {
  const contents = entries
    .map((entry) => `<li><a href="#${topicSlug(entry.lesson.topic)}">${escapeHtml(entry.lesson.topic)}</a></li>`)
    .join('');
  const sections = entries.map((entry) => `<div>${lessonBody(entry, 2)}</div>`).join('\n');
  const body = `<p class="meta">Gen 300+ · ${escapeHtml(subject.name)}</p>
<h1>${escapeHtml(subject.name)}: study notes</h1>
<p class="lead">${entries.length} topics, each with its key ideas, rules, common mistakes and worked examples.</p>
<h2>Contents</h2>
<ol class="contents">${contents}</ol>
${sections}`;
  return documentShell(`${subject.name} study notes`, body, subject);
}

/** Starts a browser download of a text file. Works on any static host. */
export function downloadFile(filename: string, content: string, mime = 'text/html;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser a moment to start the download before the URL is released.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
