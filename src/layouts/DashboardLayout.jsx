import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Home, PieChart, User, LogOut, BookOpen, Bell } from 'lucide-react';
import '../dashboard.css';

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="hub-layout">
      {/* Top Navigation Bar */}
      <nav className="hub-topbar glass-panel">
        <div className="hub-brand">
          <BookOpen className="brand-icon" size={24} />
          <span className="brand-text">UNSAAC Hub</span>
        </div>

        <div className="hub-nav-links">
          <NavLink to="/dashboard" end className={({isActive}) => `hub-nav-item ${isActive ? 'active' : ''}`}>
            <Home size={18} /><span>Inicio</span>
          </NavLink>
          <NavLink to="/dashboard/estadisticas" className={({isActive}) => `hub-nav-item ${isActive ? 'active' : ''}`}>
            <PieChart size={18} /><span>Rendimiento</span>
          </NavLink>
        </div>

        <div className="hub-user-actions">
          <button className="icon-btn" aria-label="Notificaciones">
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>
          
          <div className="user-menu-trigger">
            <div className="avatar-small">LD</div>
            <span className="user-name-small">Luis</span>
          </div>

          <button className="icon-btn logout-btn" onClick={handleLogout} aria-label="Cerrar Sesión">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      {/* Main Content Area - Full Width */}
      <main className="hub-main-content">
        <Outlet />
      </main>
    </div>
  );
}
