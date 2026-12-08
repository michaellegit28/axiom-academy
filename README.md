# Gen 300+

JAMB/UTME practice with timed mock exams, subject drills, clear explanations and
progress tracking. Live site: <https://michaellegit28.github.io/axiom-academy/>

Everything runs on GitHub: source in this repository, builds and deploys with
GitHub Actions, hosting on GitHub Pages. There is no sign-in provider, no backend
and no API keys. Learner progress is stored in the learner's own browser.

## Stack

- **React 18 + TypeScript**, built with **Vite**
- **React Router** with `HashRouter`, so deep links work on GitHub Pages without server rewrites
- Plain CSS with design tokens (`src/styles/tokens.css`), light and dark themes
- **Vitest** and **Testing Library** for unit and flow tests

## Run it locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev        # http://localhost:5173/axiom-academy/
npm test           # unit and flow tests
npm run typecheck
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Project layout

```
src/
  App.tsx              routes (screens are lazy-loaded)
  main.tsx             entry point, HashRouter
  types.ts             shared domain types (Question, Passage, Diagram, Attempt, …)
  data/
    subjects.ts        subject catalogue
    blueprint.ts       JAMB paper blueprint (60 English + 40 per elective, 120 min)
    questions.ts       assembles the bank; passage lookup
    bank/              original questions per subject, passages, authoring helper
    lessons/           textbook lessons per topic (plain-words idea, worked explanations,
                       method steps, pitfalls), one file group per subject,
                       one entry per bank topic; checked against the bank by a test
  lib/
    scoring.ts         scoring, JAMB-style estimates, paper building, durations
    calc.ts            safe expression evaluator for the calculator (no eval)
    geometry.ts        triangle layout for diagrams (pure, tested)
    progress.ts        history aggregation for the Progress screen
    profile.ts         student name: validation, greeting, external store
    attempts.ts        turns a finished session into a stored attempt
    storage.ts         versioned, failure-tolerant localStorage access
    examples.ts        picks the worked examples shown in each lesson
    notes.ts           builds the offline study-note files and starts downloads
  hooks/               theme, countdown clock, keyboard shortcuts, store
  components/          layout (top bar and bottom tab bar), question card, worked
                       example, diagram renderer, calculator, name form, icons, UI primitives
  pages/               Home, Subjects, Study, TopicLesson (lesson, then practice), StudyTopic
                       (practice), Practice, ExamSetup, ExamRunner, Results, Progress,
                       Downloads, About, NotFound
  styles/              tokens, base, components, features, shell (app shell and lessons)
  test/                integration tests for the main flows
```

## Deployment

Pushes to `main` build, test and deploy automatically
(`.github/workflows/pages.yml`). Pull requests run the same checks without deploying.

**One-time setting:** in the repository, go to **Settings → Pages → Build and
deployment → Source** and choose **GitHub Actions**. If the source is set to
"Deploy from a branch", the deploy step will fail.

The Vite `base` is `/axiom-academy/` (see `vite.config.ts`). If the repository is
renamed, change `BASE_PATH` there and in `public/manifest.webmanifest` assumptions.

## Questions

The bank in `src/data/bank/` holds **200 original questions** written for Gen 300+
in the JAMB style: English 60, and Mathematics, Physics, Chemistry and Biology 40
each. Most questions are tagged `hard`; recall items are `medium`, and none is `easy`.
Every question is marked `reviewStatus: 'draft'` until a subject specialist
has checked it. Passage questions reference a shared `passageId`, and some
questions carry a `diagram` (an original SVG spec rendered by `components/Diagram.tsx`).
Tests in `src/data/bank.test.ts` enforce the counts and the shape of every question.

To add a question, append a row using `build()` in `src/data/bank/author.ts`:

| Field          | Purpose                                                          |
| -------------- | ---------------------------------------------------------------- |
| `id`           | Stable, unique identifier (never reused)                         |
| `topic`        | Used for topic filters and weak-topic analysis                   |
| `difficulty`   | `easy`, `medium` or `hard`                                       |
| `options`      | Exactly four options                                             |
| `answerIndex`  | Zero-based index of the correct option                           |
| `explanation`  | Short reason shown after answering                               |
| `passage`/`diagram` | Optional shared passage id, or an inline diagram spec       |

`source` is `original`, `past-question`, or `sample`. Changing a question's wording
does not affect saved results, because results store the learner's selected option
index. Do not reuse an `id` for a different question, or old attempts will be scored
against the wrong answer.

## Scoring

Scores are **estimates**. JAMB does not publish its exact formula, so the app uses the
published proportions: English correct × 100/60, other subjects correct × 100/40, out
of 400 in total. There is no negative marking. See `src/lib/scoring.ts`.

## Privacy

- No accounts, cookies or analytics are included.
- Your name, attempts, mock-exam drafts and the theme choice live in `localStorage` under keys
  prefixed `gen300.v1.`. Clearing site data removes them.
- The Progress screen can delete attempts without touching other site data.

## Accessibility

- Skip link, landmark regions and labelled controls
- Full keyboard use: `1`–`4` or `A`–`D` pick an option, `←` `→` move, `F` flags
- Visible focus rings, reduced-motion support, and colour that is not the only signal
