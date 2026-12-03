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
  types.ts             shared domain types (Question, Attempt, …)
  data/
    subjects.ts        subject catalogue
    questions.ts       question bank (currently SAMPLE content — see below)
  lib/
    scoring.ts         pure scoring, paper building, duration formatting
    progress.ts        history aggregation for the Progress screen
    attempts.ts        turns a finished session into a stored attempt
    storage.ts         versioned, failure-tolerant localStorage access
  hooks/               theme, countdown clock, keyboard shortcuts, store
  components/          layout, question card, icons, UI primitives
  pages/               Home, Subjects, Practice, ExamSetup, ExamRunner,
                       Results, Progress, About, NotFound
  styles/              tokens, base, components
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

`src/data/questions.ts` contains **sample questions only**. They exist to exercise
the interface and are not JAMB questions. Before launch, every question needs:

| Field        | Purpose                                                     |
| ------------ | ----------------------------------------------------------- |
| `id`         | Stable, unique identifier (never reused)                    |
| `subject`    | One of the `SubjectId` values                               |
| `topic`      | Used for topic filters and weak-topic analysis              |
| `difficulty` | `easy`, `medium` or `hard`                                  |
| `source`     | `original`, `past-question`, or `sample` (shown to users)   |
| `options`    | Exactly four options                                        |
| `answerIndex`| Zero-based index of the correct option                       |
| `explanation`| Short reason shown after answering                          |

Changing a question's answer or wording does not affect saved results, because
results store the learner's selected option index. Do not reuse an `id` for a
different question, or old attempts will be scored against the wrong answer.

## Privacy

- No accounts, cookies or analytics are included.
- Attempts, mock-exam drafts and the theme choice live in `localStorage` under keys
  prefixed `gen300.v1.`. Clearing site data removes them.
- The Progress screen can delete attempts without touching other site data.

## Accessibility

- Skip link, landmark regions and labelled controls
- Full keyboard use: `1`–`4` or `A`–`D` pick an option, `←` `→` move, `F` flags
- Visible focus rings, reduced-motion support, and colour that is not the only signal
