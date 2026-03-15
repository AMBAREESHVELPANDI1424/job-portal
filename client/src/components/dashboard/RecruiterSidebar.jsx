import { useAuth } from '../../context/AuthContext';
import {
  FiHome, FiBriefcase, FiPlusCircle, FiUsers, FiSettings, FiLogOut
} from 'react-icons/fi';

const RecruiterSidebar = ({ activeSection, onSectionChange }) => {
  const { logout } = useAuth();

  const menuItems = [
    { key: 'home', icon: <FiHome />, label: 'Overview' },
    { key: 'post', icon: <FiPlusCircle />, label: 'Post Job' },
    { key: 'jobs', icon: <FiBriefcase />, label: 'My Jobs' },
    { key: 'applicants', icon: <FiUsers />, label: 'Applicants' },
    { key: 'company', icon: <FiSettings />, label: 'Company Profile' },
  ];

  return (
    <aside className="dash-sidebar rec-sidebar">
      <div className="sidebar-brand">
        <FiBriefcase className="sidebar-brand-icon" />
        <span>Job<span className="brand-accent">Connect</span></span>
      </div>

      <div className="sidebar-role-badge">Recruiter Panel</div>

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

export default RecruiterSidebar;
