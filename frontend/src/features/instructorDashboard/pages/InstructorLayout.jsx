import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Container } from '../../../components/ui';
import InstructorNavbar from '../components/InstructorNavbar';
import { getInstructorSession } from '../services/instructorApi';

export default function InstructorLayout() {
  const location = useLocation();
  const session = getInstructorSession();

  if (!session?.token || session?.role !== 'INSTRUCTOR' || !session?.instructorId) {
    return <Navigate to="/instructor/login" state={{ from: location.pathname }} replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <InstructorNavbar />
      <main className="py-8">
        <Container>
          <Outlet />
        </Container>
      </main>
    </div>
  );
}
