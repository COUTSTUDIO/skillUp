import React, { useMemo, useState } from 'react';
import ActionMenu from '../components/ActionMenu';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { IconCourses } from '../components/icons';
import Modal from '../components/Modal';
import { createCourse, deleteCourse, updateCourse } from '../api/admin';
import { CourseThumb } from '../../courses';
import { formatLabel, normalizeCourseFormat } from '../../courses/utils/courseFormats';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: '',
  level: '',
  duration: '',
  format: '',
  location: '',
  price: '',
  seats: '',
  technologies: '',
  features: '',
  certificate: '',
  mentorship: false,
  careerSupport: false,
};

const listToText = (value) => (Array.isArray(value) ? value.join(', ') : value || '');

const courseToForm = (course) => ({
  ...EMPTY_FORM,
  ...course,
  format: normalizeCourseFormat(course.format),
  title: course.title || course.name || '',
  technologies: listToText(course.technologies),
  features: listToText(course.features),
  mentorship: Boolean(course.mentorship),
  careerSupport: Boolean(course.careerSupport),
});

const makePayload = (form) => ({
  ...form,
  technologies: form.technologies.split(',').map((item) => item.trim()).filter(Boolean),
  features: form.features.split(',').map((item) => item.trim()).filter(Boolean),
});

const CourseFormModal = ({ open, course, onClose, onSaved }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [thumbnail, setThumbnail] = useState(null);
  const [demoVideo, setDemoVideo] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    if (open) {
      setForm(course ? courseToForm(course) : EMPTY_FORM);
      setThumbnail(null);
      setDemoVideo(null);
      setError('');
    }
  }, [course, open]);

  const setValue = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    const payload = new FormData();
    payload.append('request', new Blob([JSON.stringify(makePayload(form))], { type: 'application/json' }));
    payload.append('thumbnail', thumbnail);
    payload.append('demoVideo', demoVideo);

    try {
      if (course) await updateCourse(course.id, payload);
      else await createCourse(payload);
      await onSaved();
      onClose();
    } catch (saveError) {
      setError(saveError.message || 'Unable to save this course.');
    } finally {
      setSaving(false);
    }
  };

  const textField = (name, label, options = {}) => (
    <label className={`admin-field${options.full ? ' admin-field--full' : ''}`} key={name}>
      <span>{label}</span>
      {options.multiline ? (
        <textarea name={name} value={form[name]} onChange={setValue} required={options.required} rows={3} />
      ) : (
        <input
          name={name}
          type={options.type || 'text'}
          value={form[name]}
          onChange={setValue}
          required={options.required}
        />
      )}
    </label>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={course ? 'Edit course' : 'Create course'}
      wide
      footer={(
        <>
          <button type="button" className="admin-btn admin-btn--secondary" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" form="admin-course-form" className="admin-btn admin-btn--primary" disabled={saving}>
            {saving ? 'Saving...' : course ? 'Save changes' : 'Create course'}
          </button>
        </>
      )}
    >
      <form id="admin-course-form" className="admin-course-form" onSubmit={handleSubmit}>
        {error && <p className="admin-course-form__error" role="alert">{error}</p>}
        <div className="admin-course-form__grid">
          {textField('title', 'Course title', { required: true })}
          {textField('category', 'Category', { required: true })}
          {textField('description', 'Description', { required: true, multiline: true, full: true })}
          {textField('level', 'Level')}
          {textField('duration', 'Duration')}
          <label className="admin-field" key="format">
            <span>Available learning formats</span>
            <select name="format" value={form.format} onChange={setValue} required>
              <option value="ONLINE">Online</option>
              <option value="OFFLINE">Offline</option>
              <option value="BOTH">Both</option>
            </select>
          </label>
          {textField('location', 'Location')}
          {textField('price', 'Price')}
          {textField('seats', 'Availability')}
          {textField('technologies', 'Technologies (comma separated)', { full: true })}
          {textField('features', 'Features (comma separated)', { full: true })}
          {textField('certificate', 'Certificate', { full: true })}
          <label className="admin-course-form__check">
            <input type="checkbox" name="mentorship" checked={form.mentorship} onChange={setValue} />
            Mentorship included
          </label>
          <label className="admin-course-form__check">
            <input type="checkbox" name="careerSupport" checked={form.careerSupport} onChange={setValue} />
            Career support included
          </label>
          <label className="admin-field">
            <span>Thumbnail image {course && '(replace required)'}</span>
            <input type="file" accept="image/*" required onChange={(event) => setThumbnail(event.target.files?.[0] || null)} />
          </label>
          <label className="admin-field">
            <span>Demo video {course && '(replace required)'}</span>
            <input type="file" accept="video/*" required onChange={(event) => setDemoVideo(event.target.files?.[0] || null)} />
          </label>
        </div>
      </form>
    </Modal>
  );
};

const CoursesPage = ({ search, courses, onRefresh }) => {
  const [formCourse, setFormCourse] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteCourseRecord, setDeleteCourseRecord] = useState(null);
  const [viewCourse, setViewCourse] = useState(null);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return courses
      .map((course) => ({ ...course, id: course.id || course.courseId }))
      .filter((course) => !query || [course.title, course.name, course.category, course.level]
        .some((value) => value?.toLowerCase().includes(query)));
  }, [courses, search]);

  const openCreate = () => {
    setFormCourse(null);
    setFormOpen(true);
  };

  const openEdit = (course) => {
    setFormCourse(course);
    setFormOpen(true);
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError('');
    try {
      await deleteCourse(deleteCourseRecord.id);
      await onRefresh();
      setDeleteCourseRecord(null);
    } catch (deleteError) {
      setError(deleteError.message || 'Unable to delete this course.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="admin-page-head">
        <div>
          <div className="admin-page-head__crumb">Overview / Courses</div>
          <h1 className="admin-page-head__title">Courses</h1>
          <p className="admin-page-head__subtitle">Manage the courses available on the platform.</p>
        </div>
        <button type="button" className="admin-btn admin-btn--primary" onClick={openCreate}>
          <IconCourses width="16" height="16" />
          Create course
        </button>
      </div>

      {error && <p className="admin-course-form__error" role="alert">{error}</p>}
      <div className="admin-course-grid__toolbar">
        <span className="admin-table__muted">{rows.length} courses</span>
      </div>
      {rows.length ? (
        <ul className="admin-course-grid" aria-label="Courses">
          {rows.map((course) => {
            const title = course.title || course.name || 'Untitled course';
            const image = course.image || course.thumbnailUrl || course.thumbnail || course.imageUrl;
            const status = course.status || course.seats;
            return (
              <li className="admin-course-card" key={course.id}>
                <div className="admin-course-card__media">
                  <CourseThumb
                    image={image}
                    accent={course.accent || 'primary'}
                    className="admin-course-card__thumb"
                  />
                  {status && <span className="admin-course-card__status">{status}</span>}
                </div>
                <div className="admin-course-card__body">
                  <div className="admin-course-card__topline">
                    <span className="admin-course-card__category">{course.category || 'Uncategorized'}</span>
                    <ActionMenu
                      onView={() => setViewCourse(course)}
                      onEdit={() => openEdit(course)}
                      onDelete={() => setDeleteCourseRecord(course)}
                    />
                  </div>
                  <h2 className="admin-course-card__title">{title}</h2>
                  <p className="admin-course-card__description">{course.description || 'No course description available.'}</p>
                  <div className="admin-course-card__details">
                    <span>{course.duration || 'Duration not set'}</span>
                    <span>{formatLabel(course.format)}</span>
                  </div>
                  <div className="admin-course-card__footer">
                    <strong>{course.price || 'Price not set'}</strong>
                    <button type="button" onClick={() => setViewCourse(course)}>View details</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="admin-card admin-course-grid__empty">
          {search.trim() ? 'No courses match your search.' : 'No courses have been added yet.'}
        </div>
      )}

      <CourseFormModal
        key={formCourse?.id || 'new-course'}
        open={formOpen}
        course={formCourse}
        onClose={() => setFormOpen(false)}
        onSaved={onRefresh}
      />
      <ConfirmDeleteModal
        open={Boolean(deleteCourseRecord)}
        onClose={() => !deleting && setDeleteCourseRecord(null)}
        onConfirm={handleDelete}
        entityLabel="course"
        entityName={deleteCourseRecord?.title || deleteCourseRecord?.name}
      />
      {deleting && <span className="admin-course-form__busy" role="status">Deleting course...</span>}
      <Modal open={Boolean(viewCourse)} onClose={() => setViewCourse(null)} title={viewCourse?.title || viewCourse?.name || 'Course details'}>
        {viewCourse && (
          <div>
            {[['Category', viewCourse.category], ['Description', viewCourse.description], ['Duration', viewCourse.duration], ['Price', viewCourse.price], ['Format', formatLabel(viewCourse.format)], ['Location', viewCourse.location]].map(([label, value]) => (
              <div className="admin-modal__row" key={label}>
                <span className="admin-modal__row-label">{label}</span>
                <span className="admin-modal__row-value">{value || '—'}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </>
  );
};

export default CoursesPage;
