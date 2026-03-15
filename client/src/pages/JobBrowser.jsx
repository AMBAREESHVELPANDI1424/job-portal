import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { FiSearch, FiMapPin, FiBriefcase, FiDollarSign, FiClock } from 'react-icons/fi';
import '../styles/cards.css';

const JobBrowser = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (location) params.location = location;
      if (type) params.type = type;
      const res = await API.get('/jobs', { params });
      setJobs(res.data.jobs);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Browse <span className="gradient-text">Jobs</span></h1>
          <p>Discover your next career opportunity</p>
        </div>

        <form className="search-bar" onSubmit={handleSearch}>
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

        {loading ? (
          <div className="loading-screen"><div className="spinner"></div></div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <FiBriefcase className="empty-icon" />
            <h3>No jobs found</h3>
            <p>Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <Link to={`/jobs/${job._id}`} key={job._id} className="job-card">
                <div className="job-card-header">
                  <div className="company-logo-small">
                    {job.createdBy?.companyLogo ? (
                      <img src={job.createdBy.companyLogo} alt={job.company} />
                    ) : (
                      <FiBriefcase />
                    )}
                  </div>
                  <div>
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                  </div>
                </div>
                <div className="job-meta">
                  <span><FiMapPin /> {job.location}</span>
                  <span><FiDollarSign /> {job.salary}</span>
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
        )}
      </div>
    </div>
  );
};

export default JobBrowser;
