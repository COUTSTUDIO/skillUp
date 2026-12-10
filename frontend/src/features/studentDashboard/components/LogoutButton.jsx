import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import { logoutUser } from '../../auth';

export default function LogoutButton() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setError('');

    try {
      await logoutUser();
      localStorage.removeItem('user');
      navigate('/login', { replace: true });
    } catch (logoutError) {
      setError(logoutError.message || 'Unable to sign out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <Button variant="outline" size="sm" onClick={handleLogout} disabled={isLoggingOut}>
        {isLoggingOut ? 'Signing out...' : 'Sign out'}
      </Button>
      {error && <p role="alert" className="type-caption text-danger">{error}</p>}
    </div>
  );
}
