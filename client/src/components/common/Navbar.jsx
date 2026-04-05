import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiBriefcase, FiLogOut, FiUser, FiMenu, FiX, FiSearch, FiChevronDown } from 'react-icons/fi';
import { useState } from 'react';
import '../../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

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

              {/* Single Sign Up dropdown instead of two big buttons */}
              <div className="nav-signup-dropdown" onMouseLeave={() => setSignupOpen(false)}>
                <button
                  className="btn-nav-signup"
                  onMouseEnter={() => setSignupOpen(true)}
                  onClick={() => setSignupOpen(!signupOpen)}
                >
                  Sign Up <FiChevronDown className={`signup-chevron ${signupOpen ? 'open' : ''}`} />
                </button>
                {signupOpen && (
                  <div className="signup-dropdown-menu">
                    <Link
                      to="/register/jobseeker"
                      className="signup-dropdown-item"
                      onClick={() => { setMenuOpen(false); setSignupOpen(false); }}
                    >
                      <FiSearch /> Job Seeker
                    </Link>
                    <Link
                      to="/register/recruiter"
                      className="signup-dropdown-item"
                      onClick={() => { setMenuOpen(false); setSignupOpen(false); }}
                    >
                      <FiBriefcase /> Recruiter
                    </Link>
                  </div>
                )}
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
