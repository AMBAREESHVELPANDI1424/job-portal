import { Link } from 'react-router-dom';
import { FiSearch, FiUploadCloud, FiCheckCircle, FiArrowRight, FiFileText, FiStar, FiBell } from 'react-icons/fi';
import '../styles/global.css';

const ForJobSeekers = () => {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero role-hero">
        <div className="hero-bg-shapes">
          <div className="shape shape-1" style={{ background: '#3b82f6' }}></div>
          <div className="shape shape-2" style={{ background: '#06b6d4' }}></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge" style={{ background: 'rgba(59,130,246,0.2)', borderColor: 'rgba(59,130,246,0.4)', color: '#60a5fa' }}>🔍 For Job Seekers</div>
          <h1>Land Your <span className="gradient-text" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>Perfect Job</span></h1>
          <p className="hero-subtitle">
            Create your profile, browse thousands of opportunities, and apply with just one click. Your next career move starts here.
          </p>
          <div className="hero-actions">
            <Link to="/register/jobseeker" className="btn btn-lg" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', color: 'white', boxShadow: '0 0 30px rgba(59,130,246,0.3)' }}>
              Create Free Account <FiArrowRight />
            </Link>
            <Link to="/jobs" className="btn btn-outline btn-lg">
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Everything You Need to <span className="gradient-text">Get Hired</span></h2>
            <p>Powerful tools to accelerate your job search</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon icon-blue"><FiSearch /></div>
              <h3>Smart Job Search</h3>
              <p>Filter jobs by title, location, type, and experience level to find the perfect match.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-green"><FiUploadCloud /></div>
              <h3>Resume Upload</h3>
              <p>Upload your PDF resume once and apply to multiple positions instantly.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-purple"><FiFileText /></div>
              <h3>Application Tracking</h3>
              <p>Monitor the status of all your applications in one dashboard — pending, reviewed, accepted.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-orange"><FiBell /></div>
              <h3>Status Updates</h3>
              <p>Get real-time updates when recruiters review your application or change its status.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="recruiter-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Three simple steps to your dream job</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Sign Up & Build Profile</h3>
              <p>Create your account, add your skills, and upload your resume.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Search & Apply</h3>
              <p>Browse jobs, filter by your preferences, and apply with one click.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Get Hired</h3>
              <p>Track your applications and hear back from top companies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Start Your Job Search?</h2>
            <p>Join thousands of job seekers who found their dream job through JobConnect.</p>
            <div className="hero-actions">
              <Link to="/register/jobseeker" className="btn btn-lg" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', color: 'white' }}>
                Sign Up as Job Seeker <FiArrowRight />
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

export default ForJobSeekers;
