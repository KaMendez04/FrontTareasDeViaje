import React from 'react';
import './App.css';
import { useAuth } from './hooks/useAuth';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';

const App: React.FC = () => {
  const { isAuthenticated, usuario, logout } = useAuth();

  // if (!isAuthenticated) {
  //   return <AuthPage />;
  // }

  const Home = HomePage as React.ComponentType<any>;

  return <Home usuario={usuario} onLogout={logout} />;
};

export default App;