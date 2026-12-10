import { useState } from 'react';
import { Button } from '../../../components/ui';
import { Icon, Panel } from '../../../components/ui';
import { useSearchParams } from 'react-router-dom';
import { onRequestLiveDemoLink } from '../api/course';
import { getVisitorId } from '../../../shared/visitor';

export default function LiveDemoRequestCard({ onRequireVisitor }) {
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('id');

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoRequest = async () => {
    const visitorId = getVisitorId();
    if (!visitorId) {
      onRequireVisitor?.();
      return;
    }

    if (!courseId) {
      setMessage('Course information is missing. Please open the course again.');
      return;
    }

    setMessage('');
    setIsLoading(true);

    try {
      const data = await onRequestLiveDemoLink(courseId, visitorId);

      if (data?.success) {
        setMessage(
          data.message || 'Demo class requested successfully.'
        );
      } else {
        setMessage(
          data?.message || 'Unable to request demo class.'
        );
      }
    } catch (error) {
      setMessage(error?.message || 'Unable to request demo class.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Panel
      aria-labelledby="live-demo-title"
      className="flex h-full flex-col p-6"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary-wash text-secondary-deep">
        <Icon name="calendar" size={20} />
      </span>

      <h2
        id="live-demo-title"
        className="mt-4 font-display text-body font-semibold tracking-[var(--tracking-heading)]"
      >
        Request a live demo class
      </h2>

      <p className="type-small mt-1 max-w-measure-tight text-muted">
        Interact with the instructor and understand the course before enrolling.
      </p>

      <div className="mt-auto pt-6">
        <Button
          onClick={handleDemoRequest}
          disabled={isLoading || !courseId}
          className="w-full sm:w-auto"
        >
          {isLoading ? 'Requesting...' : 'Request live demo'}
        </Button>

        {!courseId && (
          <p className="mt-3 text-sm text-muted">
            Course information is unavailable. Please return to the course
            listing and open the course again.
          </p>
        )}

        {message && courseId && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800"
          >
            <Icon name="info" size={18} />
            <p>{message}</p>
          </div>
        )}
      </div>
    </Panel>
  );
}
