import React from 'react';
import { IconSearch, IconBell } from './icons';

const Topbar = ({ searchValue, onSearchChange, searchPlaceholder = 'Search...', user }) => {
  const displayName = user?.name || 'Admin';

  return (
    <header className="admin-topbar">
      <label className="admin-topbar__search">
        <IconSearch />
        <input
          type="text"
          value={searchValue}
          placeholder={searchPlaceholder}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>

      <div className="admin-topbar__actions">
        <button type="button" className="admin-topbar__bell" aria-label="Notifications">
          <IconBell />
        </button>
        <div className="admin-topbar__profile">
          <span className="admin-topbar__avatar">{displayName.charAt(0).toUpperCase()}</span>
          <span className="admin-topbar__name">{displayName}</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
