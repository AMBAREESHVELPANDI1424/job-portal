import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import {
  FiBriefcase, FiUsers, FiSearch, FiArrowRight, FiCheckCircle,
  FiUploadCloud, FiMapPin, FiDollarSign, FiClock, FiTrendingUp, FiShield
} from 'react-icons/fi';
import '../styles/global.css';
import '../styles/cards.css';

const SERVER_URL = 'http://localhost:5000';

const Home = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (location) params.location = location;
      if (type) params.type = type;
      const res = await API.get('/jobs', { params });
      setJobs(res.data.jobs || []);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="home-page">

      {/* ===== HERO SECTION ===== */}
      <section className="hero">
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">🚀 #1 Job Platform</div>
          <h1>Find Your <span className="gradient-text">Dream Job</span> Today</h1>
          <p className="hero-subtitle">
            Connect with top companies, discover amazing opportunities, and take the next step in your career journey.
          </p>

          {/* Search Bar in Hero */}
          <form className="search-bar hero-search" onSubmit={handleSearch}>
            <div className="search-input-group">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Job title, company, or keywords..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="search-input-group">
              <FiMapPin className="search-icon" />
              <input
                type="text"
                placeholder="Location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <select value={type} onChange={(e) => setType(e.target.value)} className="search-select">
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Remote">Remote</option>
              <option value="Internship">Internship</option>
            </select>
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Active Jobs</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">5K+</span>
              <span className="stat-label">Companies</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Job Seekers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BROWSE JOBS SECTION ===== */}
      <section className="browse-section" id="browse-jobs">
        <div className="container">
          <div className="section-header">
            <h2>Browse <span className="gradient-text">Jobs</span></h2>
            <p>Discover your next career opportunity from top companies</p>
          </div>

          {loading ? (
            <div className="loading-screen"><div className="spinner"></div></div>
          ) : jobs.length === 0 ? (
            <div className="empty-state">
              <FiBriefcase className="empty-icon" />
              <h3>No jobs found</h3>
              <p>Check back later or try different search terms</p>
            </div>
          ) : (
            <>
              <div className="jobs-grid">
                {jobs.slice(0, 6).map((job) => (
                  <Link to={`/jobs/${job._id}`} key={job._id} className="job-card">
                    <div className="job-card-header">
                      <div className="company-logo-small">
                        {job.createdBy?.companyLogo ? (
                          <img src={`${SERVER_URL}${job.createdBy.companyLogo}`} alt={job.company} />
                        ) : (
                          <FiBriefcase />
                        )}
                      </div>
                      <div>
                        <h3 className="job-title">{job.title}</h3>
                        <p className="job-company">{job.company}</p>
                      </div>
                    </div>
                    <p className="job-desc-preview">{job.description?.substring(0, 100)}...</p>
                    <div className="job-meta">
                      <span><FiMapPin /> {job.location}</span>
                      <span><FiDollarSign /> {job.salary || 'Competitive'}</span>
                      <span><FiClock /> {job.type}</span>
                    </div>
                    <div className="job-skills">
                      {job.skills?.slice(0, 3).map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>

              {jobs.length > 6 && (
                <div className="browse-all-cta">
                  <Link to="/jobs" className="btn btn-primary btn-lg">
                    View All Jobs <FiArrowRight />
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ===== CHOOSE YOUR PATH ===== */}
      {!user && (
        <section className="path-section">
          <div className="container">
            <div className="section-header">
              <h2>Choose Your Path</h2>
              <p>Whether you're hiring or looking for work, we've got you covered</p>
            </div>
            <div className="path-grid">
              <Link to="/for-jobseekers" className="path-card path-jobseeker">
                <div className="path-card-glow"></div>
                <div className="path-card-content">
                  <div className="path-icon"><FiSearch /></div>
                  <h3>I'm a Job Seeker</h3>
                  <p>Browse thousands of jobs, upload your resume, and get hired by top companies.</p>
                  <ul className="path-features">
                    <li><FiCheckCircle /> Search & filter jobs</li>
                    <li><FiCheckCircle /> One-click apply</li>
                    <li><FiCheckCircle /> Track applications</li>
                  </ul>
                  <span className="path-cta">Get Started <FiArrowRight /></span>
                </div>
              </Link>

              <Link to="/for-recruiters" className="path-card path-recruiter">
                <div className="path-card-glow"></div>
                <div className="path-card-content">
                  <div className="path-icon"><FiBriefcase /></div>
                  <h3>I'm a Recruiter</h3>
                  <p>Post job openings, review applicants, and find the perfect candidates.</p>
                  <ul className="path-features">
                    <li><FiCheckCircle /> Post unlimited jobs</li>
                    <li><FiCheckCircle /> Manage applicants</li>
                    <li><FiCheckCircle /> Dashboard analytics</li>
                  </ul>
                  <span className="path-cta">Start Hiring <FiArrowRight /></span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ===== WHY JOBCONNECT ===== */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why <span className="gradient-text">JobConnect</span>?</h2>
            <p>Everything you need to accelerate your career or build your team</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon icon-blue"><FiSearch /></div>
              <h3>Smart Job Search</h3>
              <p>Filter jobs by title, location, type, and experience level to find your perfect match.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-green"><FiUploadCloud /></div>
              <h3>Easy Application</h3>
              <p>Upload your resume once and apply to multiple positions with just one click.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-purple"><FiTrendingUp /></div>
              <h3>Track Progress</h3>
              <p>Real-time updates on your applications — shortlisted, selected, or need attention.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon icon-orange"><FiShield /></div>
              <h3>Verified Companies</h3>
              <p>All recruiters go through an admin approval process to ensure quality listings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="features-section hiw-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get started in 4 simple steps</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Create Account</h3>
              <p>Sign up as a Job Seeker or Recruiter in seconds</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Build Profile</h3>
              <p>Add your skills, experience, and upload your resume</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Browse & Apply</h3>
              <p>Search jobs and apply with a single click</p>
            </div>
            <div className="step-connector"></div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Get Hired</h3>
              <p>Track your applications and land your dream job</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      {!user && (
        <section className="cta-section">
          <div className="container">
            <div className="cta-card">
              <h2>Ready to Start Your Journey?</h2>
              <p>Join thousands of professionals who found their dream job through JobConnect</p>
              <div className="hero-actions">
                <Link to="/register/jobseeker" className="btn btn-primary btn-lg">
                  <FiSearch /> Find Jobs
                </Link>
                <Link to="/register/recruiter" className="btn btn-outline btn-lg">
                  <FiBriefcase /> Post a Job
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <FiBriefcase className="brand-icon" />
              <span>Job<span className="brand-accent">Connect</span></span>
            </div>
            <p className="footer-text">© 2024 JobConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
