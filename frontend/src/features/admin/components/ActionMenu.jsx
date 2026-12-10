import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconChevronDown, IconEye, IconEdit, IconTrash } from './icons';

/**
 * The "Action ⌄" dropdown shown on each table row, matching the
 * View / Edit / Delete pattern from the reference admin screenshot.
 */
const ActionMenu = ({ onView, onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState(null);
  const rootRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleClickOutside = (event) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target) &&
        !menuRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !rootRef.current) return undefined;

    const updatePosition = () => {
      const trigger = rootRef.current.getBoundingClientRect();
      const menuWidth = menuRef.current?.offsetWidth || 144;
      const menuHeight = menuRef.current?.offsetHeight || 140;
      const gap = 6;
      const left = Math.max(8, Math.min(trigger.right - menuWidth, window.innerWidth - menuWidth - 8));
      const top = trigger.bottom + gap + menuHeight <= window.innerHeight
        ? trigger.bottom + gap
        : Math.max(8, trigger.top - gap - menuHeight);
      setMenuPosition({ left, top });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open]);

  const runAndClose = (fn) => {
    setOpen(false);
    if (fn) fn();
  };

  return (
    <div className="admin-action-menu" ref={rootRef}>
      <button
        type="button"
        className="admin-action-menu__trigger"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        Action
        <IconChevronDown width="14" height="14" />
      </button>

      {open && createPortal(
        <div
          ref={menuRef}
          className="admin-action-menu__list"
          role="menu"
          style={menuPosition ? { left: `${menuPosition.left}px`, top: `${menuPosition.top}px` } : undefined}
        >
          <button type="button" className="admin-action-menu__item" role="menuitem" onClick={() => runAndClose(onView)}>
            <IconEye width="15" height="15" />
            View
          </button>
          <button type="button" className="admin-action-menu__item" role="menuitem" onClick={() => runAndClose(onEdit)}>
            <IconEdit width="15" height="15" />
            Edit
          </button>
          <button
            type="button"
            className="admin-action-menu__item admin-action-menu__item--danger"
            role="menuitem"
            onClick={() => runAndClose(onDelete)}
          >
            <IconTrash width="15" height="15" />
            Delete
          </button>
        </div>,
        document.body
      )}
    </div>
  );
};

export default ActionMenu;
