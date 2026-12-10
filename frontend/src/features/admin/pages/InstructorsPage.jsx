import React, { useMemo, useState } from 'react';
import DataTable from '../components/DataTable';
import OnboardInstructorModal from '../components/OnboardInstructorModal';
import ActionMenu from '../components/ActionMenu';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import InstructorEditModal from '../components/InstructorEditModal';
import Modal from '../components/Modal';
import { IconMail } from '../components/icons';
import { assignedCourseAssignmentsOf, assignedCourseIdsOf, assignmentFormatsFor, courseIdOf, instructorUpdatePayload } from '../utils/instructor';
import { formatLabel } from '../../courses/utils/courseFormats';

const formatDate = (value) => value ? new Date(value).toLocaleDateString() : '—';
const displayStatus = (value) => String(value || 'ACTIVE').toLowerCase().replace(/^./, (letter) => letter.toUpperCase());
const statusClass = (value) => ({ ACTIVE: 'positive', PENDING: 'warning', USED: 'info' }[String(value).toUpperCase()] || 'neutral');
const courseTitleOf = (course) => course?.title || course?.name || 'Untitled course';
const ongoingBatchCountOf = (instructor) => {
  if (typeof instructor?.ongoingBatchCount === 'number') return instructor.ongoingBatchCount;
  if (Array.isArray(instructor?.ongoingBatches)) return instructor.ongoingBatches.length;
  if (Array.isArray(instructor?.batches)) {
    return instructor.batches.filter((batch) => ['ACTIVE', 'ONGOING', 'IN_PROGRESS'].includes(String(batch.status).toUpperCase())).length;
  }
  return 0;
};

const COLUMNS = [
  { key: 'name', label: 'Name', render: (row) => <span className="admin-table__primary">{row.fullName}</span> },
  { key: 'email', label: 'Email', render: (row) => <span className="admin-table__muted">{row.email}</span> },
  { key: 'specialization', label: 'Specialization', render: (row) => row.specialization || '—' },
  { key: 'status', label: 'Status', render: (row) => <span className={`admin-badge admin-badge--${statusClass(row.status)}`}>{displayStatus(row.status)}</span> },
];

const CourseAssignmentModal = ({ open, instructor, courses, onClose, onAssign }) => {
  const [selectedFormats, setSelectedFormats] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (open) {
      setSelectedFormats(Object.fromEntries(assignedCourseAssignmentsOf(instructor).map(({ courseId, format }) => [String(courseId), format])));
      setError('');
    }
  }, [instructor, open]);

  const toggleCourse = (course) => {
    const id = String(courseIdOf(course));
    setSelectedFormats((current) => {
      if (current[id]) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      const options = assignmentFormatsFor(course);
      return { ...current, [id]: options.includes('BOTH') ? 'BOTH' : options[0] };
    });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onAssign(Object.entries(selectedFormats).map(([courseId, format]) => ({ courseId, format })));
      onClose();
    } catch (assignError) {
      setError(assignError.message || 'Unable to assign courses.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={() => !saving && onClose()} title={`Assign courses to ${instructor?.fullName || 'instructor'}`} wide>
      <form onSubmit={submit}>
        {error && <p className="admin-course-form__error" role="alert">{error}</p>}
        <p className="admin-field__hint">Select the courses this instructor currently manages.</p>
        <div className="admin-course-assignment-list">
          {courses.length ? courses.map((course) => {
            const id = String(courseIdOf(course));
            const formatOptions = assignmentFormatsFor(course);
            return (
              <div className="admin-course-assignment__item" key={id}>
                <label>
                  <input type="checkbox" checked={Boolean(selectedFormats[id])} onChange={() => toggleCourse(course)} />
                  <span><strong>{courseTitleOf(course)}</strong><small>{course.category || course.level || 'Course'}</small></span>
                </label>
                {selectedFormats[id] && <select aria-label={`Teaching format for ${courseTitleOf(course)}`} value={selectedFormats[id]} onChange={(event) => setSelectedFormats((current) => ({ ...current, [id]: event.target.value }))}>
                  {formatOptions.map((format) => <option key={format} value={format}>{formatLabel(format)}</option>)}
                </select>}
              </div>
            );
          }) : <p className="admin-field__hint">No courses are available to assign.</p>}
        </div>
        <div className="admin-modal__footer">
          <button type="button" className="admin-btn admin-btn--secondary" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={saving || !courses.length}>{saving ? 'Saving...' : 'Save assignments'}</button>
        </div>
      </form>
    </Modal>
  );
};

const InstructorDetailsModal = ({ instructor, courses, onClose, onAssign }) => {
  if (!instructor) return null;
  const assignedIds = assignedCourseIdsOf(instructor).map(String);
  const rawList = Array.isArray(instructor.courseList) && instructor.courseList.length
    ? instructor.courseList
    : Array.isArray(instructor.courses) && instructor.courses.length
      ? instructor.courses
      : [];
  const assignedCourses = rawList.length
    ? rawList
    : courses.filter((course) => assignedIds.includes(String(courseIdOf(course))));

  return (
    <Modal open={Boolean(instructor)} onClose={onClose} title={instructor.fullName || 'Instructor details'} wide>
      <div className="admin-instructor-details">
        <div className="admin-instructor-details__header">
          {instructor.profileImageUrl
            ? <img className="admin-instructor__image" src={instructor.profileImageUrl} alt={`${instructor.fullName || 'Instructor'} profile`} />
            : <div className="admin-instructor__avatar">{(instructor.fullName || 'I').charAt(0).toUpperCase()}</div>}
          <div><h4>{instructor.fullName}</h4><p>{instructor.email}</p><span className={`admin-badge admin-badge--${statusClass(instructor.status)}`}>{displayStatus(instructor.status)}</span></div>
        </div>
        <div className="admin-instructor-details__stats">
          <div><strong>{ongoingBatchCountOf(instructor)}</strong><span>Ongoing batches</span></div>
          <div><strong>{assignedCourses.length}</strong><span>Managed courses</span></div>
          <div><strong>{formatDate(instructor.createdAt)}</strong><span>Registered</span></div>
        </div>
        <div className="admin-instructor-details__section">
          <div className="admin-instructor-details__section-head"><h4>Instructor profile</h4><span>{instructor.specialization || 'Specialization not set'}</span></div>
          <p>{instructor.bio || 'No bio has been added for this instructor.'}</p>
          <div className="admin-modal__row"><span className="admin-modal__row-label">Phone</span><span className="admin-modal__row-value">{instructor.phoneNumber || '—'}</span></div>
        </div>
        <div className="admin-instructor-details__section">
          <div className="admin-instructor-details__section-head"><h4>Current courses</h4><button type="button" className="admin-btn admin-btn--secondary" onClick={() => onAssign(instructor)}>Assign course</button></div>
          {assignedCourses.length ? <ul className="admin-instructor-course-list">{assignedCourses.map((course) => <li key={courseIdOf(course)}>{courseTitleOf(course)}<span>{formatLabel(course.instructorFormat || course.format)}</span></li>)}</ul> : <p className="admin-field__hint">No courses assigned yet.</p>}
        </div>
      </div>
    </Modal>
  );
};

const InstructorsPage = ({ search, instructors, courses = [], onOnboard, onUpdate, onDelete }) => {
  const [onboardOpen, setOnboardOpen] = useState(false);
  const [viewInstructor, setViewInstructor] = useState(null);
  const [editInstructor, setEditInstructor] = useState(null);
  const [deleteInstructor, setDeleteInstructor] = useState(null);
  const [assignmentInstructor, setAssignmentInstructor] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const activeViewInstructor = viewInstructor
    ? instructors.find((item) => (item.instructorId || item.id) === (viewInstructor.instructorId || viewInstructor.id)) || viewInstructor
    : null;
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return instructors;
    return instructors.filter(
      (i) =>
        [i.fullName, i.email, i.phone, i.phoneNumber, i.specialization, i.bio, i.status]
          .some((value) => String(value || '').toLowerCase().includes(q))
    );
  }, [instructors, search]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <div className="admin-page-head__crumb">Overview / Instructors</div>
          <h1 className="admin-page-head__title">Instructors</h1>
          <p className="admin-page-head__subtitle">Instructor records from the backend.</p>
        </div>
        <button type="button" className="admin-btn admin-btn--primary" onClick={() => setOnboardOpen(true)}>
          <IconMail width="15" height="15" />
          Onboard instructor
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card__toolbar">
          <span className="admin-table__muted">{filtered.length} instructors</span>
        </div>

        <DataTable
          columns={COLUMNS}
          rows={filtered}
          renderActions={(row) => (
            <ActionMenu
              onView={() => setViewInstructor(row)}
              onEdit={() => setEditInstructor(row)}
              onDelete={() => setDeleteInstructor(row)}
            />
          )}
          emptyMessage="No instructors match your search."
        />
      </div>
      <OnboardInstructorModal
        open={onboardOpen}
        onClose={() => setOnboardOpen(false)}
        onOnboard={onOnboard}
        existingEmails={instructors.map((instructor) => instructor.email.toLowerCase())}
      />
      <InstructorEditModal
        open={Boolean(editInstructor)}
        instructor={editInstructor}
        onClose={() => setEditInstructor(null)}
        onSaved={onUpdate}
      />
      <ConfirmDeleteModal
        open={Boolean(deleteInstructor)}
        onClose={() => !deleting && setDeleteInstructor(null)}
        onConfirm={async () => {
          setDeleting(true);
          try {
            await onDelete(deleteInstructor);
            setDeleteInstructor(null);
          } finally {
            setDeleting(false);
          }
        }}
        entityLabel="instructor"
        entityName={deleteInstructor?.fullName || deleteInstructor?.email}
      />
      <InstructorDetailsModal
        instructor={activeViewInstructor}
        courses={courses}
        onClose={() => setViewInstructor(null)}
        onAssign={setAssignmentInstructor}
      />
      <CourseAssignmentModal
        open={Boolean(assignmentInstructor)}
        instructor={assignmentInstructor}
        courses={courses}
        onClose={() => setAssignmentInstructor(null)}
        onAssign={(courseAssignments) => onUpdate(
          assignmentInstructor,
          instructorUpdatePayload(assignmentInstructor, { courseAssignments })
        )}
      />
      {deleting && <span className="admin-course-form__busy" role="status">Deleting instructor...</span>}
    </>
  );
};

export default InstructorsPage;
