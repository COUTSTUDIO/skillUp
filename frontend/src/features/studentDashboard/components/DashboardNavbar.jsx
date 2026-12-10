import { useEffect, useId, useRef, useState } from 'react';
import { Container } from '../../../components/ui';
import BrandMark from '../../../app/layouts/BrandMark';
import Icon from './Icon';
import { Link, useLocation } from 'react-router-dom';

const TABS = [
  { label: 'Home', to: '/dashboard' },
  { label: 'My Courses', to: '/dashboard/my-courses' },
  { label: 'Explore courses', to: '/dashboard/courses' },
  { label: 'Schedule', to: '/dashboard#schedule' },
];

/** Tracks the URL hash so the active tab follows in-page navigation. */
function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return hash;
}

function IconButton({ label, dot = false, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-pill text-foreground transition-colors duration-fast ease-standard hover:bg-surface ${className}`}
      {...rest}
    >
      {children}
      {dot && <span aria-hidden="true" className="absolute right-2.5 top-2.5 h-2 w-2 rounded-pill bg-danger ring-2 ring-background" />}
    </button>
  );
}

function ProfileMenu({ profile }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Account menu for ${profile.name}`}
        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors duration-fast ease-standard hover:bg-surface"
      >
        <span className="min-w-0">
          <span className="type-small block font-medium leading-tight">{profile.name}</span>
          <span className="type-caption hidden leading-tight lg:block">{profile.role}</span>
        </span>
        <Icon
          name="chevronDown"
          size={16}
          className={`text-muted transition-transform duration-normal ease-standard ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full z-10 mt-2 w-60 rounded-md border border-border bg-background p-1.5 shadow-lifted"
        >
          <div className="border-b border-border px-3 pb-3 pt-2">
            <p className="type-small font-medium">{profile.name}</p>
            <p className="type-caption">{profile.role}</p>
          </div>
          <button
            type="button"
            className="type-small mt-1.5 flex w-full items-center rounded-sm px-3 py-2 text-left transition-colors duration-fast ease-standard hover:bg-surface"
          >
            Settings
          </button>
          <a
            href="/"
            className="type-small flex w-full items-center rounded-sm px-3 py-2 transition-colors duration-fast ease-standard hover:bg-surface"
          >
            Sign out
          </a>
        </div>
      )}
    </div>
  );
}

/**
 * DashboardNavbar — the single top bar for the student dashboard. Brand and
 * brand, section tabs, and account controls share one horizontal row.
 */
export default function DashboardNavbar({ profile }) {
  const { pathname, hash } = useLocation();
  const activeTab = pathname === '/dashboard/my-courses' || pathname.startsWith('/dashboard/my-courses/')
    ? '/dashboard/my-courses'
    : pathname === '/dashboard/courses' || pathname.startsWith('/dashboard/courses/')
      ? '/dashboard/courses'
      : pathname === '/dashboard' && hash === '#schedule'
        ? '/dashboard#schedule'
        : '/dashboard';
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background-translucent backdrop-blur-md">
      <Container>
        <div className="flex h-[var(--header-height)] items-center gap-5">
          <a href="/dashboard" aria-label="SkillUp — dashboard home" className="shrink-0 rounded-sm text-foreground">
            <BrandMark />
          </a>

          <nav aria-label="Dashboard sections" className="min-w-0 flex-1 overflow-x-auto">
            <ul className="flex w-max gap-6">
              {TABS.map((tab) => {
                const active = tab.to === activeTab;
                return (
                  <li key={tab.to}>
                    <Link
                      to={tab.to}
                      aria-current={active ? 'true' : undefined}
                      className={`type-small inline-flex h-[var(--header-height)] items-center whitespace-nowrap border-b-2 font-medium transition-colors duration-fast ease-standard ${
                        active
                          ? 'border-foreground text-foreground'
                          : 'border-transparent text-muted hover:text-foreground'
                      }`}
                    >
                      {tab.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <IconButton label="Messages">
              <Icon name="chat" />
            </IconButton>
            <IconButton
              label={profile.notifications > 0 ? `Notifications, ${profile.notifications} unread` : 'Notifications'}
              dot={profile.notifications > 0}
            >
              <Icon name="bell" />
            </IconButton>
            <ProfileMenu profile={profile} />
          </div>
        </div>
      </Container>
    </header>
  );
}
