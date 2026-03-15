import { Link } from 'react-router-dom';
import { FiBriefcase, FiUsers, FiCheckCircle, FiArrowRight, FiBarChart2, FiShield, FiFileText, FiEye } from 'react-icons/fi';
import '../styles/global.css';

const ForRecruiters = () => {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero role-hero">
        <div className="hero-bg-shapes">
          <div className="shape shape-1" style={{ background: '#a855f7' }}></div>
          <div className="shape shape-2" style={{ background: '#6366f1' }}></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge" style={{ background: 'rgba(168,85,247,0.2)', borderColor: 'rgba(168,85,247,0.4)', color: '#c084fc' }}>🏢 For Recruiters</div>
          <h1>Hire The <span className="gradient-text" style={{ background: 'linear-gradient(135deg, #a855f7, #6366f1)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>Best Talent</span></h1>
          <p className="hero-subtitle">
            Post job openings, review qualified candidates, and build your dream team — all from one powerful dashboard.
          </p>
          <div className="hero-actions">
            <Link to="/register/recruiter" className="btn btn-lg" style={{ background: 'linear-gradient(135deg, #a855f7, #6366f1)', color: 'white', boxShadow: '0 0 30px rgba(168,85,247,0.3)' }}>
              Register Your Company <FiArrowRight />
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Recruiter Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Powerful Tools to <span className="gradient-text">Find Talent</span></h2>
            <p>Everything you need to streamline your hiring process</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon icon-purple"><FiBriefcase /></div>
              <h3>Post Jobs</h3>
              <p>Create detailed job listings with skills, salary, and experience requirements.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-blue"><FiUsers /></div>
              <h3>Review Applicants</h3>
              <p>View applicant profiles, download resumes, and evaluate candidates easily.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-green"><FiCheckCircle /></div>
              <h3>Accept / Reject</h3>
              <p>Update candidate status with one click. Applicants are notified instantly.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-orange"><FiBarChart2 /></div>
              <h3>Analytics Dashboard</h3>
              <p>Track your job postings, application counts, and hiring pipeline performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="recruiter-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get started in four easy steps</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Register</h3>
              <p>Sign up with your company details and submit for admin verification.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Get Approved</h3>
              <p>Our admin team verifies your company and activates your account.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Post Jobs</h3>
              <p>Create job listings and reach thousands of qualified candidates.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Hire Talent</h3>
              <p>Review applications, interview candidates, and make your hire.</p>
            </div>
          </div>

          <div className="approval-notice">
            <FiShield className="notice-icon" />
            <div>
              <strong>Admin Verified</strong>
              <p>All recruiter accounts are verified by our admin team to ensure platform integrity and protect job seekers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Find Your Next Great Hire?</h2>
            <p>Join thousands of companies already hiring on JobConnect.</p>
            <div className="hero-actions">
              <Link to="/register/recruiter" className="btn btn-lg" style={{ background: 'linear-gradient(135deg, #a855f7, #6366f1)', color: 'white' }}>
                Sign Up as Recruiter <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p className="footer-text">© 2024 JobConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ForRecruiters;
