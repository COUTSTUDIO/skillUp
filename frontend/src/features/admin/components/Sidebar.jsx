import React, { useState } from 'react';
import { IconDashboard, IconUsers, IconGraduate, IconChalkboard, IconCourses, IconMail, IconMenu, IconClose } from './icons';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: IconDashboard },
  { key: 'visitors', label: 'Visitors', icon: IconUsers },
  { key: 'students', label: 'Students', icon: IconGraduate },
  { key: 'instructors', label: 'Instructors', icon: IconChalkboard },
  { key: 'courses', label: 'Courses', icon: IconCourses },
  { key: 'demo-requests', label: 'Demo requests', icon: IconMail },
];

/**
 * Left navigation. `counts` lets the caller show a live badge next to
 * each item (e.g. how many visitors, students, instructors exist).
 */
const Sidebar = ({ active, onSelect, onLogout, loggingOut = false, counts = {} }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (key) => {
    onSelect(key);
    setMenuOpen(false);
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__mobile-header">
        <div className="admin-sidebar__mobile-brand">
          <span className="admin-sidebar__logo-mark">N</span>
          <span className="admin-sidebar__logo-text">SkillUp Admin</span>
        </div>
        <button
          type="button"
          className="admin-sidebar__menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="admin-primary-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      <div className="admin-sidebar__logo">
        <span className="admin-sidebar__logo-mark">N</span>
        <span className="admin-sidebar__logo-text">SkillUp Admin</span>
      </div>

      <div className="admin-sidebar__section-label">Overview</div>
      <nav id="admin-primary-nav" className="admin-nav" data-open={menuOpen}>
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            className="admin-nav__item"
            data-active={active === key}
            onClick={() => handleSelect(key)}
          >
            <Icon className="admin-nav__icon" />
            <span>{label}</span>
            {typeof counts[key] === 'number' && (
              <span className="admin-nav__count">{counts[key]}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="admin-sidebar__footer">
        <button type="button" className="admin-nav__item" disabled={loggingOut} onClick={(event) => { event.preventDefault(); onLogout?.(); }}>
          <span>{loggingOut ? 'Signing out…' : 'Log out'}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
