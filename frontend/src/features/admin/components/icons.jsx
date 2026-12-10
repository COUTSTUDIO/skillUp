import React from 'react';

/**
 * Tiny inline icon set so the admin panel has zero icon-library dependency.
 * Every icon inherits color/size from its wrapper via currentColor.
 */

export const IconDashboard = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <rect x="3" y="3" width="7" height="9" rx="1.5" />
    <rect x="14" y="3" width="7" height="5" rx="1.5" />
    <rect x="14" y="12" width="7" height="9" rx="1.5" />
    <rect x="3" y="16" width="7" height="5" rx="1.5" />
  </svg>
);

export const IconUsers = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5" />
    <circle cx="17.5" cy="8.5" r="2.4" />
    <path d="M15.2 14.8c2.4.3 4.3 2.3 4.3 5.2" />
  </svg>
);

export const IconGraduate = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M12 3 2 8l10 5 10-5-10-5Z" />
    <path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
    <path d="M22 8v6" />
  </svg>
);

export const IconChalkboard = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M8 20h8" />
    <path d="M12 16v4" />
    <path d="M7 9.5 10.5 12 13 9.5 17 12" />
  </svg>
);

export const IconCourses = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
    <path d="M4 6h13M8 8.5h8M8 12h7" />
  </svg>
);

export const IconSearch = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.3-4.3" />
  </svg>
);

export const IconBell = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9Z" />
    <path d="M9.5 17a2.5 2.5 0 0 0 5 0" />
  </svg>
);

export const IconChevronDown = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IconClose = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconMenu = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const IconMail = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const IconCheck = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const IconEye = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.6" />
  </svg>
);

export const IconEdit = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
    <path d="m14.5 6.5 3 3" />
  </svg>
);

export const IconTrash = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M4.5 7h15" />
    <path d="M9.5 7V4.8c0-.4.4-.8.9-.8h3.2c.5 0 .9.4.9.8V7" />
    <path d="M6.5 7 7.3 19.2c0 .5.5.8 1 .8h7.4c.5 0 1-.3 1-.8L17.5 7" />
  </svg>
);
