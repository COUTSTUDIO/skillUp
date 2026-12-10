import React, { useMemo, useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { IconMail } from '../components/icons';

const INITIAL_FORM = { demoClassLink: '', time: '', message: '' };

const COLUMNS = [
  { key: 'name', label: 'Name', render: (row) => <span className="admin-table__primary">{row.name}</span> },
  { key: 'email', label: 'Email', render: (row) => <span className="admin-table__muted">{row.email}</span> },
  { key: 'phoneNumber', label: 'Phone' },
];

const DemoRequestsPage = ({ search, requests, onSendDemoClass }) => {
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState('');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return requests;
    return requests.filter((visitor) =>
      [visitor.name, visitor.email, visitor.phoneNumber]
        .some((value) => value?.toLowerCase().includes(query))
    );
  }, [requests, search]);

  const closeModal = () => {
    setSelectedVisitor(null);
    setForm(INITIAL_FORM);
    setError('');
    setSentTo('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedVisitor) return;

    setError('');
    setSubmitting(true);
    try {
      await onSendDemoClass(selectedVisitor.id, form);
      setSentTo(selectedVisitor.email);
    } catch (sendError) {
      setError(sendError.message || 'Unable to send the demo class details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="admin-page-head">
        <div>
          <div className="admin-page-head__crumb">Overview / Demo requests</div>
          <h1 className="admin-page-head__title">Pending demo classes</h1>
          <p className="admin-page-head__subtitle">Visitors waiting for their demo class details.</p>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card__toolbar">
          <span className="admin-table__muted">{filtered.length} pending requests</span>
        </div>
        <DataTable
          columns={COLUMNS}
          rows={filtered}
          emptyMessage="There are no pending demo class requests."
          renderActions={(visitor) => (
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={() => setSelectedVisitor(visitor)}
            >
              <IconMail width="15" height="15" />
              Send demo class
            </button>
          )}
        />
      </div>

      <Modal
        open={Boolean(selectedVisitor)}
        onClose={closeModal}
        title={sentTo ? 'Demo class sent' : 'Send demo class'}
      >
        {sentTo ? (
          <div>
            <p className="admin-table__muted">
              Demo class details were sent to <strong>{sentTo}</strong>.
            </p>
            <div className="admin-modal__footer">
              <button type="button" className="admin-btn admin-btn--primary" onClick={closeModal}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="admin-field__hint" style={{ marginBottom: '1rem' }}>
              Sending to {selectedVisitor?.name} ({selectedVisitor?.email})
            </p>

            <div className="admin-field">
              <label htmlFor="demo-class-link">Demo class link</label>
              <input
                id="demo-class-link"
                type="url"
                value={form.demoClassLink}
                onChange={(event) => setForm({ ...form, demoClassLink: event.target.value })}
                placeholder="https://..."
                required
              />
            </div>

            <div className="admin-field">
              <label htmlFor="demo-class-time">Time</label>
              <input
                id="demo-class-time"
                type="datetime-local"
                value={form.time}
                onChange={(event) => setForm({ ...form, time: event.target.value })}
                required
              />
            </div>

            <div className="admin-field">
              <label htmlFor="demo-class-message">Message</label>
              <textarea
                id="demo-class-message"
                rows="4"
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                placeholder="Add a note for the visitor"
                required
              />
            </div>

            {error && <p className="admin-field__error" role="alert">{error}</p>}

            <div className="admin-modal__footer">
              <button type="button" className="admin-btn admin-btn--secondary" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="admin-btn admin-btn--primary" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send demo class'}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
};

export default DemoRequestsPage;