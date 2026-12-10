import { apiUrl } from '../../../shared/config/api';
const SIGNED_OUT_KEY = 'skillup.student.signedOut';

export const isStudentSignedOut = () =>
    localStorage.getItem(SIGNED_OUT_KEY) === 'true';

export const getGoogleAuthorization = () => {
    localStorage.removeItem(SIGNED_OUT_KEY);
    window.location.href = apiUrl('/oauth2/authorization/google');
};
export const loginUser = async (userData) => {
    try {
        const response = await fetch(apiUrl('/auth/user/login'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(userData),
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data?.message || 'Login failed');
        }
        localStorage.removeItem(SIGNED_OUT_KEY);
        return data;
    } catch (error) {
        console.error('Error logging in user:', error);
        throw error;
    }
}
export async function logoutUser() {
    const response = await fetch(apiUrl('/auth/user/logout'), {
        method: 'POST',
        credentials: 'include',
    });
    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(data?.message || `Logout failed (${response.status})`);
    }
    localStorage.setItem(SIGNED_OUT_KEY, 'true');
    return data;
}

export async function getCurrentUser() {
    const response = await fetch(
        apiUrl('/auth/user/authorize'),
        {
            method: 'GET',
            credentials: 'include',
        }
    );

    if (!response.ok) {
        return null;
    }
    const msg = await response.json();
    return msg;
}

export const registerUser = async (userData) => {
    try {
        const response = await fetch(
            apiUrl('/auth/user/signup'),
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(userData),
            }
        );

        const data = await response.json();
        if(response.ok) {
            localStorage.setItem('user', JSON.stringify(data));
            localStorage.removeItem(SIGNED_OUT_KEY);
        }
        if (!response.ok) {
            throw new Error(
                data?.message || 'Registration failed'
            );
        }

        return data;

    } catch (error) {
        console.error('Error registering user:', error);
        throw error;
    }
};

export const validateInstructorInvitation = (token) =>
    fetch(apiUrl(`/instructor/public/invitation/${encodeURIComponent(token)}`));
