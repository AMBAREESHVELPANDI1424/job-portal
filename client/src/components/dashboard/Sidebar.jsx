import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FiHome, FiBriefcase, FiFileText, FiBell, FiUser, FiLogOut
} from 'react-icons/fi';

const Sidebar = ({ activeSection, onSectionChange }) => {
  const { logout } = useAuth();

  const menuItems = [
    { key: 'home', icon: <FiHome />, label: 'Home' },
    { key: 'browse', icon: <FiBriefcase />, label: 'Browse Jobs' },
    { key: 'applied', icon: <FiFileText />, label: 'Applied Jobs' },
    { key: 'notifications', icon: <FiBell />, label: 'Notifications' },
    { key: 'profile', icon: <FiUser />, label: 'Profile' },
  ];

  return (
    <aside className="dash-sidebar">
      <div className="sidebar-brand">
        <FiBriefcase className="sidebar-brand-icon" />
        <span>Job<span className="brand-accent">Connect</span></span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.key}
            className={`sidebar-link ${activeSection === item.key ? 'active' : ''}`}
            onClick={() => onSectionChange(item.key)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-link sidebar-logout" onClick={logout}>
          <span className="sidebar-icon"><FiLogOut /></span>
          <span className="sidebar-label">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
