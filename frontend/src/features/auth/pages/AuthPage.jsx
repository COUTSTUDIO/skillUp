import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../../app/layouts/AuthLayout';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import ForgotPasswordForm from '../components/ForgotPasswordForm';
import { checkAuthorizationAdmin } from '../../admin';

const ADMIN_SIGNED_OUT_KEY = 'skillup.admin.signedOut';

export default function AuthPage({ initialMode = 'login', adminMode = false }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot'
  const [checkingAdminSession, setCheckingAdminSession] = useState(adminMode);

  useEffect(() => {
    if (!adminMode) return undefined;
    if (sessionStorage.getItem(ADMIN_SIGNED_OUT_KEY) === 'true') {
      setCheckingAdminSession(false);
      return undefined;
    }
    let active = true;
    checkAuthorizationAdmin()
      .then((data) => {
        if (active && data?.authenticated) navigate('/admin/dashboard', { replace: true });
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCheckingAdminSession(false);
      });
    return () => { active = false; };
  }, [adminMode, navigate]);

  const getHeaderProps = () => {
    switch (mode) {
      case 'register':
        return {
          title: 'Start Learning Today',
          subtitle: 'Create an account to access courses and career support'
        };
      case 'forgot':
        return {
          title: 'Reset Password',
          subtitle: 'Enter your email to receive password reset instructions'
        };
      case 'login':
      default:
        return {
          title: 'Welcome Back',
          subtitle: 'Sign in to continue your learning journey'
        };
    }
  };

  const headerProps = adminMode
    ? { title: 'Admin Sign In', subtitle: 'Sign in to access the admin dashboard' }
    : getHeaderProps();

  if (checkingAdminSession) return <div>Checking admin access...</div>;

  return (
    <AuthLayout title={headerProps.title} subtitle={headerProps.subtitle}>
      {mode === 'login' && (
        <LoginForm
          adminMode={adminMode}
          onSwitchToRegister={() => setMode('register')}
          onSwitchToForgot={() => setMode('forgot')}
        />
      )}
      {mode === 'register' && (
        <RegisterForm onSwitchToLogin={() => setMode('login')} />
      )}
      {mode === 'forgot' && (
        <ForgotPasswordForm onSwitchToLogin={() => setMode('login')} />
      )}
    </AuthLayout>
  );
}
