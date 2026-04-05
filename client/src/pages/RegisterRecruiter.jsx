import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiBriefcase, FiArrowLeft } from 'react-icons/fi';
import '../styles/forms.css';

const RegisterRecruiter = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(name, email, password, 'recruiter');
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div className="pending-icon">⏳</div>
          <h2 style={{ marginBottom: '12px' }}>Registration Submitted!</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '24px' }}>
            Your recruiter account has been created and is now <strong style={{ color: 'var(--orange)' }}>pending admin approval</strong>. 
            You'll be able to access the recruiter dashboard once an admin approves your account.
          </p>
          <Link to="/login" className="btn btn-primary">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <button className="auth-back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft /> Back
      </button>
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon" style={{ background: 'linear-gradient(135deg, #a855f7, #6366f1)' }}><FiBriefcase /></div>
          <h1>Recruiter Sign Up</h1>
          <p>Register your company to start hiring</p>
        </div>

        <div className="alert alert-info">
          ⚠️ Recruiter accounts require <strong>admin approval</strong> before you can access the dashboard and post jobs.
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="rec-name"><FiUser className="input-icon" /> Full Name</label>
            <input id="rec-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required />
          </div>

          <div className="form-group">
            <label htmlFor="rec-company"><FiBriefcase className="input-icon" /> Company Name</label>
            <input id="rec-company" type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Your company name" required />
          </div>

          <div className="form-group">
            <label htmlFor="rec-email"><FiMail className="input-icon" /> Email</label>
            <input id="rec-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your work email" required />
          </div>

          <div className="form-group">
            <label htmlFor="rec-password"><FiLock className="input-icon" /> Password</label>
            <input id="rec-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password (min 6 chars)" minLength={6} required />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit for Approval'}
          </button>
        </form>

        <p className="auth-footer">
          Looking for a job? <Link to="/register/jobseeker">Sign up as Job Seeker</Link>
        </p>
        <p className="auth-footer" style={{ marginTop: '8px' }}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterRecruiter;
