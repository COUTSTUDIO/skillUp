import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getStudentProfile } from '../../features/studentDashboard';
import { DashboardNavbar } from '../../features/studentDashboard';

export default function StudentDashboardLayout() {
  const [profile, setProfile] = useState(null);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    let active = true;

    getStudentProfile()
      .then((data) => {
        if (active) {
          setProfile({
            name: data.fullName,
            role: 'Student',
            notifications: 0,
          });
        }
      })
      .catch((error) => {
        if (active && /401|unauthorized|token/i.test(error.message)) {
          setUnauthorized(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (unauthorized) {
    return <Navigate to="/auth" replace />;
  }

  const navbarProfile = profile || {
    name: 'Student',
    role: 'Student',
    notifications: 0,
  };

  return (
    <>
      <DashboardNavbar profile={navbarProfile} />
      <Outlet />
    </>
  );
}
