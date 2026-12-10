import { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Container } from '../../components/ui';
import BrandMark from './BrandMark';
import {useNavigate} from "react-router-dom";
import { getCurrentUser, isStudentSignedOut, logoutUser } from '../../features/auth/api/auth';

function BellIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17H9m9-2V11a6 6 0 0 0-12 0v4l-1.5 2h15L18 15Zm-4.5 6h-3" />
    </svg>
  );

}

function AccountIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="3.25" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}

function AccountMenu({ accountLabel, onSignOut, mobile = false }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const menuId = `${mobile ? 'mobile' : 'desktop'}-account-menu`;

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`Account: ${accountLabel}`}
        aria-expanded={open}
        aria-controls={menuId}
        className={mobile
          ? 'inline-flex h-8 w-8 items-center justify-center rounded-pill text-foreground hover:bg-surface'
          : 'inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border-strong text-foreground transition-colors hover:border-foreground hover:bg-surface'}
      >
        <AccountIcon />
      </button>

      {open && (
        <div id={menuId} className="absolute right-0 top-full z-10 mt-2 w-52 rounded-md border border-border bg-background p-2 shadow-lifted">
          <p className="type-caption px-3 py-2 text-muted">{accountLabel}</p>
          <button
            type="button"
            onClick={onSignOut}
            className="type-small flex w-full rounded-sm px-3 py-2 text-left text-foreground transition-colors hover:bg-surface"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar({ links, brandName = 'SkillUp' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    if (isStudentSignedOut()) {
      setCurrentUser(null);
      return undefined;
    }

    getCurrentUser()
      .then((data) => {
        if (active) {
          const user = data?.user;
          setCurrentUser(
            data?.authenticated &&
            user &&
            (!user.role || user.role === 'STUDENT')
              ? user
              : null
          );
        }
      })
      .catch(() => {
        if (active) setCurrentUser(null);
      });

    return () => {
      active = false;
    };
  }, []);

  const authenticated = Boolean(currentUser);
  const accountLabel = currentUser?.username || currentUser?.email || 'Account';
  const visibleLinks = authenticated
    ? links.filter((link) => link.label.toLowerCase() !== 'about')
    : links;
  useEffect(() => {
    document.body.dataset.scrollLocked = menuOpen ? 'true' : 'false';
    return () => {
      document.body.dataset.scrollLocked = 'false';
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Sign out failed:', error);
    } finally {
      setCurrentUser(null);
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background-translucent text-foreground backdrop-blur-md">
      <Container className="flex h-[var(--header-height)] items-center justify-between gap-2 sm:gap-6">
        <a href="#top" className="rounded-sm" aria-label={`${brandName} — back to top`}>
          <BrandMark />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {visibleLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="type-small relative py-2 text-muted transition-colors duration-fast ease-standard hover:text-foreground focus-visible:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {authenticated ? (
            <>
              <button
                type="button"
                onClick={() => navigate('/dashboard#notifications')}
                aria-label="Notifications"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-pill text-foreground transition-colors hover:bg-surface"
              >
                <BellIcon />
              </button>
              <AccountMenu accountLabel={accountLabel} onSignOut={handleSignOut} />
            </>
          ) : (
            <>
              <Button onClick={() => navigate('/login')} variant="outline" size="sm">Login</Button>
              <Button onClick={() => navigate('/signUp')} variant="primary" size="sm">Join SkillUp</Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {authenticated ? (
            <>
              <button
                type="button"
                onClick={() => navigate('/dashboard#notifications')}
                aria-label="Notifications"
                className="inline-flex h-8 w-8 items-center justify-center rounded-pill text-foreground hover:bg-surface"
              >
                <BellIcon />
              </button>
              <AccountMenu accountLabel={accountLabel} onSignOut={handleSignOut} mobile />
            </>
          ) : (
            <>
              <Button
                onClick={() => navigate('/login')}
                variant="outline"
                size="sm"
                className="h-8 px-2 text-[0.68rem]"
              >
                Login
              </Button>
              <Button onClick={() => navigate('/signUp')} variant="primary" size="sm" className="h-8 px-2 text-[0.68rem]">
                Join SkillUp
              </Button>
            </>
          )}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-pill border border-border-strong"
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={`absolute left-0 block h-[1.5px] w-4 bg-foreground transition-transform duration-normal ease-standard ${menuOpen ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 block h-[1.5px] w-4 bg-foreground transition-transform duration-normal ease-standard ${menuOpen ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </div>
      </Container>

      <div id="mobile-menu" ref={panelRef} hidden={!menuOpen} className="lg:hidden">
        <div className="h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t border-border bg-background">
          <Container className="flex h-full flex-col justify-between py-10">
            <nav aria-label="Mobile">
              <ul>
                {visibleLinks.map((link, index) => (
                  <li key={link.href} className={index === 0 ? '' : 'rule-top'}>
                    <a href={link.href} onClick={closeMenu} className="type-h3 flex items-center justify-between py-5">
                      {link.label}
                      <span aria-hidden="true" className="text-muted-soft">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-12 flex flex-col gap-3">
              <Button href="#programmes" variant="outline" size="lg" onClick={closeMenu}>Course Guide</Button>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
