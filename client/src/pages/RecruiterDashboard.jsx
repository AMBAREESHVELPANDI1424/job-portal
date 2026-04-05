import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import RecruiterSidebar from '../components/dashboard/RecruiterSidebar';
import {
  FiBriefcase, FiUsers, FiPlusCircle, FiTrash2, FiEye,
  FiCheckCircle, FiXCircle, FiTrendingUp, FiMapPin, FiDollarSign,
  FiClock, FiEdit2, FiSave, FiX, FiGlobe, FiUploadCloud, FiCamera
} from 'react-icons/fi';
import '../styles/user-dashboard.css';
import '../styles/recruiter-dashboard.css';

const SERVER_URL = 'http://localhost:5000';

const RecruiterDashboard = () => {
  const { user, setUser } = useAuth();
  const [activeSection, setActiveSection] = useState('home');
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    title: '', description: '', salary: '', location: '', company: user?.companyName || '',
    type: 'Full-time', experienceLevel: 'Entry', skills: '',
  });
  const [companyForm, setCompanyForm] = useState({
    companyName: user?.companyName || '',
    companyDescription: user?.companyDescription || '',
    companyWebsite: user?.companyWebsite || '',
    phone: user?.phone || '',
    name: user?.name || '',
  });
  const [editingCompany, setEditingCompany] = useState(false);

  useEffect(() => {
    fetchStats();
    fetchJobs();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get('/recruiter/stats');
      setStats(res.data.stats);
    } catch (err) { console.error(err); }
  };

  const fetchJobs = async () => {
    try {
      const res = await API.get('/recruiter/jobs');
      setJobs(res.data.jobs);
    } catch (err) { console.error(err); }
  };

  const fetchApplicants = async (jobId) => {
    try {
      const res = await API.get(`/recruiter/jobs/${jobId}/applicants`);
      setApplicants(res.data.applications);
      setSelectedJobId(jobId);
      setActiveSection('applicants');
    } catch (err) { console.error(err); }
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    try {
      await API.post('/recruiter/jobs', formData);
      showMsg('Job posted successfully!');
      setFormData({ title: '', description: '', salary: '', location: '', company: user?.companyName || '', type: 'Full-time', experienceLevel: 'Entry', skills: '' });
      fetchJobs();
      fetchStats();
      setActiveSection('jobs');
    } catch (err) {
      showMsg(err.response?.data?.message || 'Failed to post job');
    }
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Delete this job posting?')) return;
    try {
      await API.delete(`/recruiter/jobs/${id}`);
      setJobs(jobs.filter(j => j._id !== id));
      showMsg('Job deleted.');
      fetchStats();
    } catch (err) { console.error(err); }
  };

  const handleUpdateStatus = async (appId, status) => {
    try {
      await API.put(`/recruiter/applications/${appId}/status`, { status });
      setApplicants(applicants.map(a => a._id === appId ? { ...a, status } : a));
      showMsg(`Application ${status}!`);
    } catch (err) { console.error(err); }
  };

  const handleUpdateCompany = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put('/recruiter/profile', companyForm);
      setUser(res.data.profile);
      setEditingCompany(false);
      showMsg('Company profile updated!');
    } catch (err) {
      showMsg(err.response?.data?.message || 'Update failed');
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('logo', file);
    try {
      const uploadRes = await API.post('/upload/logo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const res = await API.put('/recruiter/profile', { companyLogo: uploadRes.data.filePath });
      setUser(res.data.profile);
      showMsg('Logo uploaded!');
    } catch (err) {
      showMsg('Failed to upload logo');
    }
  };

  const showMsg = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  const getInitials = (name) => {
    if (!name) return 'R';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getHeaderTitle = () => {
    const titles = { home: 'Dashboard Overview', post: 'Post New Job', jobs: 'My Job Postings', applicants: 'Applicants', company: 'Company Profile' };
    return titles[activeSection] || 'Dashboard';
  };

  return (
    <div className="user-dash-layout">
      <RecruiterSidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      <div className="user-dash-main">
        {/* Header */}
        <header className="dash-header">
          <div className="dash-header-left">
            <h2 className="dash-header-title">{getHeaderTitle()}</h2>
          </div>
          <div className="dash-header-right">
            <button className="dash-user-info" onClick={() => setActiveSection('company')}>
              {user?.companyLogo ? (
                <img src={`${SERVER_URL}${user.companyLogo}`} alt="" className="dash-avatar-img" />
              ) : (
                <div className="dash-avatar-placeholder rec-avatar">{getInitials(user?.companyName || user?.name)}</div>
              )}
              <span className="dash-user-name">{user?.companyName || user?.name}</span>
            </button>
          </div>
        </header>

        {message && <div className="alert alert-success dash-alert">{message}</div>}

        <div className="dash-content">

          {/* ===== OVERVIEW ===== */}
          {activeSection === 'home' && (
            <div className="dash-home">
              <div className="welcome-banner rec-banner">
                <div className="welcome-text">
                  <h1>Welcome, <span className="gradient-text">{user?.companyName || user?.name}</span> 🏢</h1>
                  <p>Here's your hiring overview at a glance</p>
                </div>
              </div>

              {stats && (
                <div className="summary-cards rec-summary">
                  <div className="summary-card sc-blue" onClick={() => setActiveSection('jobs')}>
                    <div className="sc-icon"><FiBriefcase /></div>
                    <div className="sc-info"><h3>{stats.totalJobs}</h3><p>Total Jobs</p></div>
                  </div>
                  <div className="summary-card sc-green">
                    <div className="sc-icon"><FiCheckCircle /></div>
                    <div className="sc-info"><h3>{stats.activeJobs}</h3><p>Active Jobs</p></div>
                  </div>
                  <div className="summary-card sc-purple" onClick={() => setActiveSection('applicants')}>
                    <div className="sc-icon"><FiUsers /></div>
                    <div className="sc-info"><h3>{stats.totalApplications}</h3><p>Total Applicants</p></div>
                  </div>
                  <div className="summary-card sc-orange">
                    <div className="sc-icon"><FiClock /></div>
                    <div className="sc-info"><h3>{stats.pendingApplications}</h3><p>Pending Review</p></div>
                  </div>
                </div>
              )}

              {/* Recent Jobs */}
              {jobs.length > 0 && (
                <div className="recent-section">
                  <div className="recent-header">
                    <h2>Recent Job Postings</h2>
                    <button className="btn btn-sm btn-outline" onClick={() => setActiveSection('jobs')}>View All</button>
                  </div>
                  <div className="recent-apps">
                    {jobs.slice(0, 4).map(j => (
                      <div key={j._id} className="recent-app-card">
                        <div className="recent-app-info">
                          <h4>{j.title}</h4>
                          <p>{j.location} · {j.type}</p>
                        </div>
                        <span className={`status-badge status-${j.isActive ? 'approved' : 'rejected'}`}>
                          {j.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===== POST JOB ===== */}
          {activeSection === 'post' && (
            <div className="rec-post-job">
              <div className="rec-form-card">
                <form onSubmit={handlePostJob} className="rec-job-form">
                  <div className="modal-form-grid">
                    <div className="form-group">
                      <label>Job Title *</label>
                      <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Senior React Developer" required />
                    </div>
                    <div className="form-group">
                      <label>Company *</label>
                      <input type="text" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label>Location *</label>
                      <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. New York, NY" required />
                    </div>
                    <div className="form-group">
                      <label>Salary</label>
                      <input type="text" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} placeholder="e.g. $80,000 - $120,000" />
                    </div>
                    <div className="form-group">
                      <label>Job Type</label>
                      <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                        <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Remote</option><option>Internship</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Experience Level</label>
                      <select value={formData.experienceLevel} onChange={e => setFormData({...formData, experienceLevel: e.target.value})}>
                        <option>Entry</option><option>Mid</option><option>Senior</option><option>Lead</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Required Skills</label>
                    <input type="text" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} placeholder="e.g. React, Node.js, MongoDB (comma separated)" />
                  </div>
                  <div className="form-group">
                    <label>Job Description *</label>
                    <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={6} placeholder="Describe the role, responsibilities, and requirements..." required />
                  </div>
                  <div className="rec-form-actions">
                    <button type="submit" className="btn btn-primary btn-lg">
                      <FiPlusCircle /> Publish Job
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* ===== MY JOBS ===== */}
          {activeSection === 'jobs' && (
            <div className="rec-jobs">
              {jobs.length === 0 ? (
                <div className="empty-state-dash">
                  <FiBriefcase className="empty-dash-icon" />
                  <h3>No jobs posted yet</h3>
                  <p>Start hiring by posting your first job</p>
                  <button className="btn btn-primary" onClick={() => setActiveSection('post')}><FiPlusCircle /> Post a Job</button>
                </div>
              ) : (
                <div className="rec-jobs-list">
                  {jobs.map(job => (
                    <div key={job._id} className="rec-job-card">
                      <div className="rjc-header">
                        <div className="rjc-info">
                          <h3>{job.title}</h3>
                          <div className="rjc-meta">
                            <span><FiMapPin /> {job.location}</span>
                            <span><FiDollarSign /> {job.salary || 'Not specified'}</span>
                            <span><FiClock /> {job.type}</span>
                          </div>
                        </div>
                        <span className={`status-badge status-${job.isActive ? 'approved' : 'rejected'}`}>
                          {job.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="rjc-desc">{job.description?.substring(0, 150)}...</p>
                      {job.skills && job.skills.length > 0 && (
                        <div className="rjc-skills">
                          {job.skills.map((s, i) => <span key={i} className="skill-tag">{s}</span>)}
                        </div>
                      )}
                      <div className="rjc-footer">
                        <span className="rjc-date">Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                        <div className="rjc-actions">
                          <button className="btn btn-sm btn-primary" onClick={() => fetchApplicants(job._id)}>
                            <FiUsers /> View Applicants
                          </button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDeleteJob(job._id)}>
                            <FiTrash2 />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ===== APPLICANTS ===== */}
          {activeSection === 'applicants' && (
            <div className="rec-applicants">
              {!selectedJobId ? (
                <div>
                  <p className="rec-select-job-msg">Select a job from "My Jobs" to view its applicants.</p>
                  {jobs.length > 0 && (
                    <div className="rec-job-picker">
                      {jobs.map(job => (
                        <button key={job._id} className="rec-job-pick-btn" onClick={() => fetchApplicants(job._id)}>
                          <FiBriefcase /> {job.title}
                          <span className="rec-pick-arrow">→</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <div className="rec-app-header">
                    <h3>Applicants for: {jobs.find(j => j._id === selectedJobId)?.title}</h3>
                    <button className="btn btn-sm btn-outline" onClick={() => { setSelectedJobId(null); setApplicants([]); }}>
                      ← Back to Job Picker
                    </button>
                  </div>
                  {applicants.length === 0 ? (
                    <div className="empty-state-dash">
                      <FiUsers className="empty-dash-icon" />
                      <h3>No applicants yet</h3>
                      <p>Applicants will appear here once people apply to this job</p>
                    </div>
                  ) : (
                    <div className="rec-applicant-cards">
                      {applicants.map(app => (
                        <div key={app._id} className="rec-applicant-card">
                          <div className="rac-top">
                            <div className="rac-avatar">
                              {app.userId?.profilePicture ? (
                                <img src={`${SERVER_URL}${app.userId.profilePicture}`} alt="" />
                              ) : (
                                <div className="rac-avatar-ph">{getInitials(app.userId?.name)}</div>
                              )}
                            </div>
                            <div className="rac-info">
                              <h4>{app.userId?.name}</h4>
                              <p>{app.userId?.email}</p>
                            </div>
                            <span className={`status-badge status-${app.status}`}>{app.status}</span>
                          </div>
                          {app.userId?.skills && (
                            <div className="rac-skills">
                              {app.userId.skills.split(',').map((s, i) => (
                                <span key={i} className="skill-tag">{s.trim()}</span>
                              ))}
                            </div>
                          )}
                          <div className="rac-bottom">
                            {app.resumePath && (
                              <a href={`${SERVER_URL}${app.resumePath}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline">
                                <FiEye /> View Resume
                              </a>
                            )}
                            {app.status === 'pending' && (
                              <div className="rac-actions">
                                <button className="btn btn-sm btn-success" onClick={() => handleUpdateStatus(app._id, 'accepted')}>
                                  <FiCheckCircle /> Accept
                                </button>
                                <button className="btn btn-sm btn-danger" onClick={() => handleUpdateStatus(app._id, 'rejected')}>
                                  <FiXCircle /> Reject
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ===== COMPANY PROFILE ===== */}
          {activeSection === 'company' && (
            <div className="rec-company">
              <div className="rec-company-top">
                <div className="rec-company-logo-section">
                  <div className="rec-logo-wrapper">
                    {user?.companyLogo ? (
                      <img src={`${SERVER_URL}${user.companyLogo}`} alt="" className="rec-logo-img" />
                    ) : (
                      <div className="rec-logo-placeholder"><FiBriefcase /></div>
                    )}
                    <label className="rec-logo-upload" htmlFor="logoUpload"><FiCamera /></label>
                    <input type="file" id="logoUpload" accept="image/*" style={{ display: 'none' }} onChange={handleLogoUpload} />
                  </div>
                  <div className="rec-company-info">
                    <h2>{user?.companyName || 'Your Company'}</h2>
                    <p>{user?.name}</p>
                    {user?.companyWebsite && (
                      <a href={user.companyWebsite} target="_blank" rel="noopener noreferrer" className="rec-website-link">
                        <FiGlobe /> {user.companyWebsite}
                      </a>
                    )}
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => setEditingCompany(!editingCompany)}>
                  {editingCompany ? <><FiX /> Cancel</> : <><FiEdit2 /> Edit Profile</>}
                </button>
              </div>

              {editingCompany ? (
                <div className="rec-form-card" style={{ marginTop: '24px' }}>
                  <form onSubmit={handleUpdateCompany} className="rec-job-form">
                    <div className="modal-form-grid">
                      <div className="form-group">
                        <label>Company Name</label>
                        <input value={companyForm.companyName} onChange={e => setCompanyForm({...companyForm, companyName: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label>Contact Name</label>
                        <input value={companyForm.name} onChange={e => setCompanyForm({...companyForm, name: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label>Website</label>
                        <input value={companyForm.companyWebsite} onChange={e => setCompanyForm({...companyForm, companyWebsite: e.target.value})} placeholder="https://" />
                      </div>
                      <div className="form-group">
                        <label>Phone</label>
                        <input value={companyForm.phone} onChange={e => setCompanyForm({...companyForm, phone: e.target.value})} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Company Description</label>
                      <textarea value={companyForm.companyDescription} onChange={e => setCompanyForm({...companyForm, companyDescription: e.target.value})} rows={4} placeholder="Tell us about your company..." />
                    </div>
                    <div className="rec-form-actions">
                      <button type="submit" className="btn btn-primary"><FiSave /> Save Changes</button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="rec-company-details">
                  <div className="profile-detail-card">
                    <h3><FiBriefcase /> About the Company</h3>
                    <p>{user?.companyDescription || 'No company description added yet.'}</p>
                  </div>
                  <div className="rec-company-stats">
                    {stats && (
                      <>
                        <div className="rec-stat-mini"><strong>{stats.totalJobs}</strong><span>Jobs Posted</span></div>
                        <div className="rec-stat-mini"><strong>{stats.activeJobs}</strong><span>Active</span></div>
                        <div className="rec-stat-mini"><strong>{stats.totalApplications}</strong><span>Applicants</span></div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
