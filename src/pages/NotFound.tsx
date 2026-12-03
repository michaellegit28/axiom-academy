import { EmptyState } from '../components/ui';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <div className="container">
      <EmptyState
        icon="alert"
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
        action={{ label: 'Go to home', to: '/' }}
      />
    </div>
  );
}
