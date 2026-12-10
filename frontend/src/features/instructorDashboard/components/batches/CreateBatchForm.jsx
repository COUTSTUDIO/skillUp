import { useEffect, useState } from 'react';
import { Button } from '../../../../components/ui';
import Panel from '../../../studentDashboard/components/Panel';
import SectionHeader from '../../../studentDashboard/components/SectionHeader';
import ErrorMessage from '../common/ErrorMessage';
import FormField from '../common/FormField';
import { createBatch } from '../../services/batchService';
import { hasErrors, validateBatch } from '../../utils/validators';
import { assignedBatchFormatOptions, formatLabel } from '../../../courses/utils/courseFormats';

/**
 * CreateBatchForm — creates a named batch linked to an assigned course.
 *
 *   <CreateBatchForm onCreated={reload} />
 *
 * `onCreated(batch)` runs after the backend confirms, so the page can
 * refresh its list. Checks the name with the same rules as the backend
 * before sending anything.
 */
export default function CreateBatchForm({ onCreated, courses = [] }) {
  const [name, setName] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [createdName, setCreatedName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [courseId, setCourseId] = useState('');
  const [format, setFormat] = useState('');
  const selectedCourse = courses.find((course) => String(course.id) === String(courseId));
  const formatOptions = selectedCourse ? assignedBatchFormatOptions(selectedCourse) : [];

  useEffect(() => {
    setFormat(formatOptions.length === 1 ? formatOptions[0] : '');
  }, [courseId, courses]);

  const handleChange = (event) => {
    setName(event.target.value);
    setErrors({});
    setServerError('');
    setCreatedName('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');
    setCreatedName('');

    const found = validateBatch({ name });
    setErrors(found);
    if (hasErrors(found)) return;

    setSubmitting(true);
    try {
      const batch = await createBatch(name, courseId, format);
      setName('');
      setCreatedName(batch.name);
      onCreated?.(batch);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Panel aria-labelledby="create-batch-title">
      <SectionHeader id="create-batch-title" title="Create a batch" />

      <form noValidate onSubmit={handleSubmit} className="mt-4 space-y-4">
        <FormField
          label="Batch name"
          name="batchName"
          value={name}
          onChange={handleChange}
          placeholder="e.g. Java Core, Morning Batch"
          error={errors.name}
        />

        <div>
          <label htmlFor="batch-course" className="type-small mb-1 block font-medium">Course</label>
          <select id="batch-course" required value={courseId} onChange={(event) => setCourseId(event.target.value)} className="w-full rounded-md border border-border bg-background px-3 py-2 type-small">
            <option value="">Choose assigned course</option>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
          </select>
          {!courses.length && <p className="mt-1 type-caption text-muted">No assigned courses are available.</p>}
        </div>

        {selectedCourse && <div>
          <label htmlFor="batch-format" className="type-small mb-1 block font-medium">Batch format</label>
          <select id="batch-format" required value={format} onChange={(event) => setFormat(event.target.value)} className="w-full rounded-md border border-border bg-background px-3 py-2 type-small">
            {formatOptions.length > 1 && <option value="">Choose online or offline</option>}
            {formatOptions.map((value) => <option key={value} value={value}>{formatLabel(value)}</option>)}
          </select>
        </div>}

        {serverError && <ErrorMessage message={serverError} />}

        {createdName && (
          <p role="status" className="type-small font-medium">
            “{createdName}” was created.
          </p>
        )}

        <Button
          type="submit"
          size="sm"
          disabled={submitting || !courses.length || !courseId || !format}
          className="disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Creating…' : 'Create batch'}
        </Button>
      </form>
    </Panel>
  );
}
