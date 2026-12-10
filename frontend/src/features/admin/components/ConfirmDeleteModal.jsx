import React from 'react';
import Modal from './Modal';

/**
 * Shared "are you sure?" step before removing a visitor, student or
 * instructor row. `entityLabel` is the human name shown in the copy,
 * e.g. "visitor", "student", "instructor".
 */
const ConfirmDeleteModal = ({ open, onClose, onConfirm, entityLabel, entityName }) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Remove this ${entityLabel}?`}
      footer={
        <>
          <button type="button" className="admin-btn admin-btn--secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="admin-btn admin-btn--danger" onClick={onConfirm}>
            Remove {entityLabel}
          </button>
        </>
      }
    >
      <p className="admin-field__hint">
        {entityName ? (
          <>
            <strong>{entityName}</strong> will be removed from your {entityLabel} list. This can&rsquo;t be
            undone.
          </>
        ) : (
          `This ${entityLabel} will be removed from the list. This can't be undone.`
        )}
      </p>
    </Modal>
  );
};

export default ConfirmDeleteModal;
