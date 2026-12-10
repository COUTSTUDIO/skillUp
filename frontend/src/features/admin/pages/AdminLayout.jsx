import React, { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import DashboardPage from './DashboardPage';
import VisitorsPage from './VisitorsPage';
import StudentsPage from './StudentsPage';
import InstructorsPage from './InstructorsPage';
import DemoRequestsPage from './DemoRequestsPage';
import CoursesPage from './CoursesPage';
import {
  checkAuthorizationAdmin,
  logoutAdmin,
  getAllCourses,
  getAllInstructors,
  getAllStudents,
  getAllVisitors,
  onBoardInstructor,
  updateInstructor,
  deleteInstructor,
  sendDemoClass,
} from '../api/admin';
import '../admin.css';

const SEARCH_PLACEHOLDER_BY_TAB = {
  dashboard: 'Search...',
  visitors: 'Search visitors...',
  students: 'Search students...',
  instructors: 'Search instructors...',
  'demo-requests': 'Search demo requests...',
  courses: 'Search courses...',
};
const ADMIN_SIGNED_OUT_KEY = 'skillup.admin.signedOut';

/**
 * Admin access is verified against the backend session before data loads.
 */
const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [access, setAccess] = useState('checking');
  const [adminUser, setAdminUser] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [records, setRecords] = useState({ visitors: [], students: [], instructors: [], courses: [] });
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadAdmin = async () => {
      try {
        const authorization = await checkAuthorizationAdmin();
        if (!authorization?.authenticated) {
          if (active) setAccess('unauthorized');
          return;
        }

        if (active) setAdminUser(authorization.user || null);
        const [visitors, students, instructors, courses] = await Promise.all([
          getAllVisitors(),
          getAllStudents(),
          getAllInstructors(),
          getAllCourses(),
        ]);

        if (active) {
          setRecords({
            visitors: Array.isArray(visitors) ? visitors : visitors ? [visitors] : [],
            students: Array.isArray(students) ? students : [],
            instructors: Array.isArray(instructors) ? instructors : [],
            courses: Array.isArray(courses) ? courses : [],
          });
          setAccess('authorized');
        }
      } catch (loadError) {
        if (!active) return;
        if (loadError.status === 401 || loadError.status === 403) {
          setAccess('unauthorized');
        } else {
          setError(loadError.message || 'Unable to load admin data.');
          setAccess('error');
        }
      }
    };

    loadAdmin();
    return () => { active = false; };
  }, []);

  const activeTab = location.pathname.split('/')[2] || 'dashboard';

  const handleNavigate = (tab) => {
    setSearch('');
    navigate(`/admin/${tab}`);
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    // Keep the sign-in route from immediately redirecting back to this dashboard.
    sessionStorage.setItem(ADMIN_SIGNED_OUT_KEY, 'true');
    try {
      await logoutAdmin();
    } catch {
      // Redirect even if session was already cleared on the server.
    }
    navigate('/admin/login', { replace: true });
  };

  const handleOnboardInstructor = async (email) => {
    await onBoardInstructor(email);
    try {
      const updatedInstructors = await getAllInstructors();
      setRecords((current) => ({
        ...current,
        instructors: Array.isArray(updatedInstructors) ? updatedInstructors : [],
      }));
    } catch (refreshError) {
      console.error('Instructor invite succeeded, but refreshing the list failed:', refreshError);
    }
  };

  const refreshInstructors = async () => {
    const updatedInstructors = await getAllInstructors();
    setRecords((current) => ({
      ...current,
      instructors: Array.isArray(updatedInstructors) ? updatedInstructors : [],
    }));
  };

  const handleUpdateInstructor = async (instructor, payload) => {
    await updateInstructor(instructor.instructorId || instructor.id, payload);
    await refreshInstructors();
  };

  const handleDeleteInstructor = async (instructor) => {
    await deleteInstructor(instructor.instructorId || instructor.id);
    await refreshInstructors();
  };

  const pendingDemoRequests = records.visitors.filter(
    (visitor) => visitor.demoClassUsed && !visitor.demoClassTaken
  );

  const handleSendDemoClass = async (visitorId, details) => {
    await sendDemoClass(visitorId, details);
    try {
      const updatedVisitors = await getAllVisitors();
      setRecords((current) => ({
        ...current,
        visitors: Array.isArray(updatedVisitors) ? updatedVisitors : updatedVisitors ? [updatedVisitors] : [],
      }));
    } catch (refreshError) {
      console.error('Demo class sent, but refreshing visitors failed:', refreshError);
    }
  };

  const handleRefreshCourses = async () => {
    const courses = await getAllCourses();
    setRecords((current) => ({
      ...current,
      courses: Array.isArray(courses) ? courses : [],
    }));
  };

  if (access === 'checking') return <div className="admin-loading">Checking admin access...</div>;
  if (access === 'unauthorized') return <Navigate to="/admin/login" replace />;
  if (access === 'error') return <div className="admin-loading" role="alert">{error}</div>;
  if (location.pathname === '/admin' || !['dashboard', 'visitors', 'students', 'instructors', 'courses', 'demo-requests'].includes(activeTab)) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'visitors':
        return <VisitorsPage search={search} visitors={records.visitors} />;
      case 'students':
        return <StudentsPage search={search} students={records.students} />;
      case 'instructors':
        return (
          <InstructorsPage
            search={search}
            instructors={records.instructors}
            courses={records.courses}
            onOnboard={handleOnboardInstructor}
            onUpdate={handleUpdateInstructor}
            onDelete={handleDeleteInstructor}
          />
        );
      case 'demo-requests':
        return (
          <DemoRequestsPage
            search={search}
            requests={pendingDemoRequests}
            onSendDemoClass={handleSendDemoClass}
          />
        );
      case 'courses':
        return (
          <CoursesPage
            search={search}
            courses={records.courses}
            onRefresh={handleRefreshCourses}
          />
        );
      case 'dashboard':
      default:
        return <DashboardPage onNavigate={handleNavigate} records={records} />;
    }
  };

  return (
    <div className="admin-shell">
      <Sidebar
        active={activeTab}
        onSelect={handleNavigate}
        onLogout={handleLogout}
        loggingOut={loggingOut}
        counts={{
          visitors: records.visitors.length,
          students: records.students.length,
          instructors: records.instructors.length,
          courses: records.courses.length,
          'demo-requests': pendingDemoRequests.length,
        }}
      />
      <div className="admin-main">
        <Topbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder={SEARCH_PLACEHOLDER_BY_TAB[activeTab]}
          user={adminUser}
        />
        <div className="admin-content">{renderPage()}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
