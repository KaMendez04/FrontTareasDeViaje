import React from 'react';

interface NavbarProps {
  usuario?: any;
  onLogout?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ usuario, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="navbar-icon">🧳</span>
          <h1 className="navbar-title">Gestor de Tareas de Viaje</h1>
        </div>
        
        {usuario && (
          <div className="navbar-user">
            <span className="navbar-user-name">👤 {usuario.nombre}</span>
            {onLogout && (
              <button onClick={onLogout} className="navbar-logout-btn">
                🚪 Salir
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;