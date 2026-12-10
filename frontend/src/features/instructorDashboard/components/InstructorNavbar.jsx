import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Container } from '../../../components/ui';
import Button from '../../../components/ui/Button';
import BrandMark from '../../../app/layouts/BrandMark';
import Icon from '../../studentDashboard/components/Icon';
import { getInstructorSession, instructorLogout } from '../services/instructorApi';

const TABS = [
  { label: 'Overview', to: '/instructor', end: true },
  { label: 'Batches', to: '/instructor/batches', end: false },
];

/**
 * InstructorNavbar — the single top bar for the instructor dashboard. Same
 * layout as the student dashboard's bar: brand row first, section tabs below.
 *
 * NavLink marks the active tab by itself:
 * "Batches" stays active on every /instructor/batches/... page (`end: false`),
 * while "Overview" is only active on /instructor exactly (`end: true`).
 */
export default function InstructorNavbar() {
  const navigate = useNavigate();
  const session = getInstructorSession();

  async function handleLogout() {
    try {
      await instructorLogout();
    } catch {
      // The local session is cleared even when the server is unavailable.
    }
    navigate('/instructor/login', { replace: true });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background-translucent backdrop-blur-md">
      <Container>
        <div className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Link
            to="/instructor"
            aria-label="SkillUp — instructor dashboard home"
            className="shrink-0 rounded-sm text-foreground"
          >
            <BrandMark />
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-2 rounded-pill bg-surface px-3 py-1.5 sm:flex">
              <Icon name="user" size={16} className="text-muted" />
              <span className="type-small font-medium">{session?.fullName || 'Instructor'}</span>
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>Sign out</Button>
          </div>
        </div>

        <nav aria-label="Instructor sections" className="relative -mb-px overflow-x-auto">
          <ul className="flex gap-6">
            {TABS.map((tab) => (
              <li key={tab.to}>
                <NavLink
                  to={tab.to}
                  end={tab.end}
                  className={({ isActive }) =>
                    `type-small inline-flex h-12 items-center whitespace-nowrap border-b-2 font-medium transition-colors duration-fast ease-standard ${
                      isActive
                        ? 'border-foreground text-foreground'
                        : 'border-transparent text-muted hover:text-foreground'
                    }`
                  }
                >
                  {tab.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
