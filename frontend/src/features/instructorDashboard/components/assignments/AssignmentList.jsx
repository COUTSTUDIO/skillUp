import { useState } from 'react';
import { Button } from '../../../../components/ui';
import Panel from '../../../studentDashboard/components/Panel';
import EmptyState from '../common/EmptyState';
import ErrorMessage from '../common/ErrorMessage';
import { formatDateTime, formatFileSize } from '../../utils/formatters';

export default function AssignmentList({ assignments, onDownload }) {
  const [downloadingId, setDownloadingId] = useState('');
  const [error, setError] = useState('');

  async function download(assignment) {
    setError('');
    setDownloadingId(assignment.id);
    try {
      await onDownload(assignment);
    } catch (downloadError) {
      setError(downloadError.message || 'Could not download the file.');
    } finally {
      setDownloadingId('');
    }
  }

  if (!assignments.length) return <EmptyState icon="file" title="No assignments yet" description="Post an assignment above to make it available to this batch." />;

  return (
    <div className="space-y-3">
      {error && <ErrorMessage message={error} />}
      {assignments.map((assignment) => (
        <Panel key={assignment.id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h3 className="font-display text-body font-semibold">{assignment.title}</h3>
            {assignment.description && <p className="type-small mt-1 whitespace-pre-wrap text-muted">{assignment.description}</p>}
            <p className="mt-3 type-caption text-muted">Due {formatDateTime(assignment.dueDate)} · {assignment.originalFileName} · {formatFileSize(assignment.fileSize)}</p>
          </div>
          <Button variant="outline" size="sm" disabled={downloadingId === assignment.id} onClick={() => download(assignment)}>
            {downloadingId === assignment.id ? 'Downloading…' : 'Download file'}
          </Button>
        </Panel>
      ))}
    </div>
  );
}
