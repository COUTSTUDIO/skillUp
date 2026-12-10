import { Navigate, Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCurrentUser, isStudentSignedOut } from '../api/auth';

export default function ProtectedRoute() {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        let active = true;
        const checkAuthentication = async () => {
            try {
                const data = await getCurrentUser();
                if (
                    data?.authenticated &&
                    data?.user &&
                    (!data.user.role || data.user.role === 'STUDENT')
                ) {
                    if (active) setUser(data.user);
                }
            } catch {
                if (active) setUser(null);
            } finally {
                if (active) setLoading(false);
            }
        };

        checkAuthentication();
        return () => { active = false; };
    }, []);

    if (isStudentSignedOut()) {
        return <Navigate to="/login" replace />;
    }

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet context={user} />;
}