import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCurrentUser, isStudentSignedOut } from '../api/auth';

export default function PublicRoute() {
    const location = useLocation();

    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {

        const checkAuthentication = async () => {

            try {
                const data = await getCurrentUser();

                if (
                    data?.authenticated &&
                    data?.user &&
                    (!data.user.role || data.user.role === 'STUDENT')
                ) {
                    setAuthenticated(true);
                }

            } catch (error) {
                console.error('Authentication check failed:', error);
            } finally {
                setLoading(false);
            }
        };

        checkAuthentication();

    }, []);

    if (loading) {
        return <div>Checking authentication...</div>;
    }

    if (isStudentSignedOut()) {
        return <Outlet />;
    }

    const isCourseDetailsRoute = location.pathname.startsWith('/courses/');

    if (authenticated && !isCourseDetailsRoute) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}
