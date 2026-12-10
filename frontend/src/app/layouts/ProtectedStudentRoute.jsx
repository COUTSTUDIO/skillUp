import { Navigate, Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCurrentUser } from '../../features/auth/api/auth';

export default function ProtectedStudentRoute() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    getCurrentUser()
      .then((data) => setUser(data?.authenticated ? data.user : null))
      .catch(() => setUser(null));
  }, []);

  if (user === undefined) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role && user.role !== 'STUDENT') return <Navigate to="/" replace />;

  return <Outlet />;
}
