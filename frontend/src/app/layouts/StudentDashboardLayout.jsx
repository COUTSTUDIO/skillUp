import { Outlet, useOutletContext } from 'react-router-dom';
import { DashboardNavbar } from '../../features/studentDashboard';

export default function StudentDashboardLayout() {
  const user = useOutletContext();
  const navbarProfile = {
    name: user?.name || 'Student',
    role: 'Student',
    notifications: 0,
  };

  return (
    <>
      <DashboardNavbar profile={navbarProfile} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-foreground focus:px-5 focus:py-3 focus:text-small focus:text-background">
        Skip to content
      </a>
      <Outlet />
    </>
  );
}
