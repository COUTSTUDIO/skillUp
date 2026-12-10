import React from 'react';

const StatCard = ({ icon: Icon, label, value, meta, onClick, actionLabel = 'Manage' }) => {
  return (
    <button type="button" className="admin-stat-card" onClick={onClick}>
      <span className="admin-stat-card__label">
        {Icon && <Icon width="16" height="16" style={{ marginRight: '0.4rem', verticalAlign: '-3px' }} />}
        {label}
      </span>
      <span className="admin-stat-card__value">{value}</span>
      {meta && <span className="admin-stat-card__meta">{meta}</span>}
      <span className="admin-stat-card__link">{actionLabel} →</span>
    </button>
  );
};

export default StatCard;
