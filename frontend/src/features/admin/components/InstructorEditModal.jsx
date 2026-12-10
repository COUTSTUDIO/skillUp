import React, { useEffect, useState } from 'react';
import Modal from './Modal';
import { assignedCourseIdsOf, instructorUpdatePayload, normalizePhoneNumber } from '../utils/instructor';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  specialization: '',
  bio: '',
  profileImageUrl: '',
  status: 'ACTIVE',
};

const instructorToForm = (instructor) => ({
  ...EMPTY_FORM,
  ...instructor,
  name: instructor?.name || instructor?.fullName || '',
  phone: normalizePhoneNumber(instructor?.phone || instructor?.phoneNumber),
  status: String(instructor?.status || 'ACTIVE').toUpperCase(),
  courseId: assignedCourseIdsOf(instructor),
});

const InstructorEditModal = ({ open, instructor, onClose, onSaved }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(instructorToForm(instructor));
      setError('');
    }
  }, [instructor, open]);

  const setValue = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSaved(instructor, instructorUpdatePayload(instructor, {
        name: form.name.trim(),
        email: form.email.trim(),
        phoneNumber: form.phone.trim(),
        specialization: form.specialization.trim(),
        bio: form.bio.trim(),
        profileImageUrl: form.profileImageUrl.trim(),
        status: form.status,
      }));
      onClose();
    } catch (saveError) {
      setError(saveError.message || 'Unable to update this instructor.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit instructor"
      wide
      footer={(
        <>
          <button type="button" className="admin-btn admin-btn--secondary" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" form="admin-instructor-form" className="admin-btn admin-btn--primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </>
      )}
    >
      <form id="admin-instructor-form" onSubmit={handleSubmit}>
        {error && <p className="admin-course-form__error" role="alert">{error}</p>}
        <div className="admin-course-form__grid">
          <label className="admin-field"><span>Name</span><input name="name" value={form.name} onChange={setValue} required /></label>
          <label className="admin-field"><span>Email</span><input name="email" type="email" value={form.email} onChange={setValue} required /></label>
          <label className="admin-field"><span>Phone</span><input name="phone" type="tel" inputMode="tel" pattern="^(?:\+91|0)?[6-9][0-9]{9}$" title="Enter a 10-digit Indian mobile number" value={form.phone} onChange={setValue} placeholder="9876543210" /></label>
          <label className="admin-field"><span>Status</span>
            <select name="status" value={form.status} onChange={setValue}>
              <option value="ACTIVE">Active</option>
              <option value="PENDING">Pending</option>
              <option value="REVOKED">Revoked</option>
              <option value="EXPIRED">Expired</option>
              <option value="USED">Used</option>
            </select>
          </label>
          <label className="admin-field admin-field--full"><span>Specialization</span><input name="specialization" maxLength="100" value={form.specialization} onChange={setValue} /></label>
          <label className="admin-field admin-field--full"><span>Bio</span><textarea name="bio" maxLength="1000" rows="4" value={form.bio} onChange={setValue} /></label>
          <label className="admin-field admin-field--full"><span>Profile image URL</span><input name="profileImageUrl" maxLength="255" value={form.profileImageUrl} onChange={setValue} placeholder="https://..." /></label>
        </div>
      </form>
    </Modal>
  );
};

export default InstructorEditModal;
