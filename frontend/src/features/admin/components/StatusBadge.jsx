import React from 'react';

/**
 * Maps a status string to a badge variant. Add new statuses here as
 * the data model grows instead of scattering the mapping around pages.
 */
const VARIANT_BY_STATUS = {
  Active: 'positive',
  Completed: 'positive',
  New: 'info',
  Returning: 'info',
  Pending: 'warning',
  Inactive: 'neutral',
};

const StatusBadge = ({ status }) => {
  const variant = VARIANT_BY_STATUS[status] || 'neutral';
  return <span className={`admin-badge admin-badge--${variant}`}>{status}</span>;
};

export default StatusBadge;
