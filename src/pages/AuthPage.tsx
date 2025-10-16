import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Login from '../components/login';


const AuthPage: React.FC = () => {
  const { login, loading, error } = useAuth();

  return <Login onLogin={login} loading={loading} error={error} />;
};

export default AuthPage;