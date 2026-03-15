import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiBriefcase, FiLogOut, FiUser, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { useState } from 'react';
import '../../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin': return '/admin/dashboard';
      case 'recruiter': return '/recruiter/dashboard';
      default: return '/user/dashboard';
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <FiBriefcase className="brand-icon" />
          <span>Job<span className="brand-accent">Connect</span></span>
        </Link>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          <Link to="/jobs" className="nav-link" onClick={() => setMenuOpen(false)}>Browse Jobs</Link>

          {!user ? (
            <>
              <Link to="/for-jobseekers" className="nav-link" onClick={() => setMenuOpen(false)}>
                <FiSearch className="nav-icon" /> For Job Seekers
              </Link>
              <Link to="/for-recruiters" className="nav-link" onClick={() => setMenuOpen(false)}>
                <FiBriefcase className="nav-icon" /> For Recruiters
              </Link>
              <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Login</Link>
              <div className="nav-signup-group">
                <Link to="/register/jobseeker" className="btn-nav-signup btn-nav-seeker" onClick={() => setMenuOpen(false)}>
                  Job Seeker Sign Up
                </Link>
                <Link to="/register/recruiter" className="btn-nav-signup btn-nav-recruiter" onClick={() => setMenuOpen(false)}>
                  Recruiter Sign Up
                </Link>
              </div>
            </>
          ) : (
            <>
              <Link to={getDashboardLink()} className="nav-link" onClick={() => setMenuOpen(false)}>
                <FiUser className="nav-icon" /> Dashboard
              </Link>
              <button className="nav-link btn-nav-logout" onClick={handleLogout}>
                <FiLogOut className="nav-icon" /> Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
