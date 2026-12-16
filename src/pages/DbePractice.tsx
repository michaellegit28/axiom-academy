import { DBE_MATHEMATICS_QUESTIONS } from '../data/bank/dbe-mathematics';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PracticeSession } from './Practice';

/** Practice for the DBE NSC Mathematics question set. It has no Gen Mocks. */
export default function DbePractice() {
  useDocumentTitle('Practise DBE NSC Mathematics');

  return (
    <PracticeSession
      key="dbe-mathematics"
      subjectId="mathematics"
      bank={DBE_MATHEMATICS_QUESTIONS}
      title="DBE NSC Mathematics"
      mocks={false}
    />
  );
}
