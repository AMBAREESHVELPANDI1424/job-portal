import { Link } from 'react-router-dom';
import { FiSearch, FiBriefcase, FiArrowRight } from 'react-icons/fi';
import '../styles/forms.css';

const Register = () => {
  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: '560px' }}>
        <div className="auth-header">
          <h1>Join <span className="gradient-text">JobConnect</span></h1>
          <p>Choose how you want to use the platform</p>
        </div>

        <div className="role-cards">
          <Link to="/register/jobseeker" className="role-card">
            <div className="role-card-icon icon-blue"><FiSearch /></div>
            <div className="role-card-content">
              <h3>Job Seeker</h3>
              <p>Browse jobs, upload your resume, and apply to positions</p>
            </div>
            <FiArrowRight className="role-card-arrow" />
          </Link>

          <Link to="/register/recruiter" className="role-card">
            <div className="role-card-icon icon-purple"><FiBriefcase /></div>
            <div className="role-card-content">
              <h3>Recruiter</h3>
              <p>Post job openings and find the best candidates for your company</p>
            </div>
            <FiArrowRight className="role-card-arrow" />
          </Link>
        </div>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
