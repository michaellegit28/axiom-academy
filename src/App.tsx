import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';

// Each screen is its own chunk so the first load stays small.
const Home = lazy(() => import('./pages/Home'));
const Subjects = lazy(() => import('./pages/Subjects'));
const Practice = lazy(() => import('./pages/Practice'));
const DbePractice = lazy(() => import('./pages/DbePractice'));
const Study = lazy(() => import('./pages/Study'));
const TopicLesson = lazy(() => import('./pages/TopicLesson'));
const StudyTopic = lazy(() => import('./pages/StudyTopic'));
const Downloads = lazy(() => import('./pages/Downloads'));
const ExamDates = lazy(() => import('./pages/ExamDates'));
const ExamSetup = lazy(() => import('./pages/ExamSetup'));
const ExamRunner = lazy(() => import('./pages/ExamRunner'));
const Results = lazy(() => import('./pages/Results'));
const Progress = lazy(() => import('./pages/Progress'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScreenFallback() {
  return (
    <div className="container screen-loading" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<ScreenFallback />}>
      <Routes>
        {/* Full-screen exam mode: no site chrome, so nothing distracts the candidate. */}
        <Route path="/exam/run" element={<ExamRunner />} />

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="practice/dbe/mathematics" element={<DbePractice />} />
          <Route path="practice/:subjectId" element={<Practice />} />
          <Route path="study" element={<Study />} />
          <Route path="study/:subjectId/:topicSlug" element={<TopicLesson />} />
          <Route path="study/:subjectId/:topicSlug/practise" element={<StudyTopic />} />
          <Route path="downloads" element={<Downloads />} />
          <Route path="dates" element={<ExamDates />} />
          <Route path="exam" element={<ExamSetup />} />
          <Route path="results/:attemptId" element={<Results />} />
          <Route path="progress" element={<Progress />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
