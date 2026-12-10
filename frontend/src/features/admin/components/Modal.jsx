import React, { useEffect } from 'react';
import { IconClose } from './icons';

/**
 * Generic modal shell. Every admin dialog (view details, edit, confirm
 * delete, onboard instructor) is built by passing children/footer here.
 */
const Modal = ({ open, onClose, title, children, footer, wide = false }) => {
  useEffect(() => {
    if (!open) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="admin-modal-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`admin-modal-panel${wide ? ' admin-modal-panel--wide' : ''}`}>
        <div className="admin-modal__head">
          <h3 className="admin-modal__title">{title}</h3>
          <button type="button" className="admin-modal__close" onClick={onClose} aria-label="Close">
            <IconClose width="16" height="16" />
          </button>
        </div>

        {children}

        {footer && <div className="admin-modal__footer">{footer}</div>}
      </div>
    </div>
  );
};

export default Modal;
