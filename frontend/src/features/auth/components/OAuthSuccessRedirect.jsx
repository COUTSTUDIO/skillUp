import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OAuthSuccessRedirect() {
    const navigate = useNavigate();

    useEffect(() => {
        navigate('/dashboard', { replace: true });
    }, [navigate]);

    return <div>Signing you in...</div>;
}