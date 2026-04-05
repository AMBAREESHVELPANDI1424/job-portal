import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/dashboard/Sidebar';
import DashHeader from '../components/dashboard/DashHeader';
import EditProfileModal from '../components/dashboard/EditProfileModal';
import {
  FiBriefcase, FiFileText, FiBell, FiEdit2, FiMapPin, FiPhone, FiMail,
  FiClock, FiDollarSign, FiCheckCircle, FiXCircle, FiEye, FiSend,
  FiUploadCloud, FiUser, FiAward, FiBookOpen, FiCamera
} from 'react-icons/fi';
import '../styles/user-dashboard.css';

const SERVER_URL = 'http://localhost:5000';

const UserDashboard = () => {
  const { user, setUser } = useAuth();
  const [activeSection, setActiveSection] = useState('home');
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeSection === 'applied' || activeSection === 'home') fetchApplications();
    if (activeSection === 'browse' || activeSection === 'home') fetchJobs();
    if (activeSection === 'notifications') fetchNotifications();
  }, [activeSection]);

  const fetchApplications = async () => {
    try {
      const res = await API.get('/applications/my');
      setApplications(res.data.applications);
    } catch (err) { console.error(err); }
  };

  const fetchJobs = async () => {
    try {
      const res = await API.get('/jobs');
      setJobs(res.data.jobs || []);
    } catch (err) { console.error(err); }
  };

  const fetchNotifications = async () => {
    try {
      const res = await API.get('/notifications');
      setNotifications(res.data.notifications);
    } catch (err) { console.error(err); }
  };

  const handleMarkRead = async (id) => {
    try {
      await API.put(`/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch (err) { console.error(err); }
  };

  const handleMarkAllRead = async () => {
    try {
      await API.put('/notifications/read-all');
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (err) { console.error(err); }
  };

  const handleProfileSave = (updatedUser) => {
    setUser(updatedUser);
    setShowEditModal(false);
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleProfilePicUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('profilePicture', file);

    try {
      const uploadRes = await API.post('/upload/profile-picture', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const res = await API.put('/auth/update-profile', {
        profilePicture: uploadRes.data.filePath
      });
      setUser(res.data.user);
      setMessage('Profile picture updated!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to upload picture');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted': return <FiCheckCircle className="status-icon-accepted" />;
      case 'rejected': return <FiXCircle className="status-icon-rejected" />;
      case 'reviewed': return <FiEye className="status-icon-reviewed" />;
      default: return <FiClock className="status-icon-pending" />;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'accepted': return 'status-approved';
      case 'rejected': return 'status-rejected';
      case 'reviewed': return 'status-reviewed';
      default: return 'status-pending';
    }
  };

  const getTimeAgo = (date) => {
    const s = Math.floor((Date.now() - new Date(date)) / 1000);
    if (s < 60) return 'just now';
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="user-dash-layout">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      <div className="user-dash-main">
        <DashHeader activeSection={activeSection} onSectionChange={setActiveSection} />

        {message && <div className="alert alert-success dash-alert">{message}</div>}

        <div className="dash-content">

          {/* ===== HOME SECTION ===== */}
          {activeSection === 'home' && (
            <div className="dash-home">
              <div className="welcome-banner">
                <div className="welcome-text">
                  <h1>Welcome back, <span className="gradient-text">{user?.name}</span> 👋</h1>
                  <p>Here's a quick overview of your job search progress</p>
                </div>
              </div>

              <div className="summary-cards">
                <div className="summary-card sc-blue" onClick={() => setActiveSection('applied')}>
                  <div className="sc-icon"><FiFileText /></div>
                  <div className="sc-info">
                    <h3>{applications.length}</h3>
                    <p>Jobs Applied</p>
                  </div>
                </div>
                <div className="summary-card sc-green" onClick={() => setActiveSection('browse')}>
                  <div className="sc-icon"><FiBriefcase /></div>
                  <div className="sc-info">
                    <h3>{jobs.length || '0'}</h3>
                    <p>Available Jobs</p>
                  </div>
                </div>
                <div className="summary-card sc-purple" onClick={() => setActiveSection('notifications')}>
                  <div className="sc-icon"><FiBell /></div>
                  <div className="sc-info">
                    <h3>{notifications.length || '0'}</h3>
                    <p>Notifications</p>
                  </div>
                </div>
              </div>

              {applications.length > 0 ? (
                <div className="recent-section">
                  <div className="recent-header">
                    <h2>Recent Applications</h2>
                    <button className="btn btn-sm btn-outline" onClick={() => setActiveSection('applied')}>View All</button>
                  </div>
                  <div className="recent-apps">
                    {applications.slice(0, 3).map(app => (
                      <div key={app._id} className="recent-app-card">
                        <div className="recent-app-info">
                          <h4>{app.jobId?.title || 'Untitled Job'}</h4>
                          <p>{app.jobId?.company}</p>
                        </div>
                        <span className={`status-badge ${getStatusClass(app.status)}`}>{app.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="dash-getstarted">
                  <h2>Get Started 🚀</h2>
                  <p>You haven't applied to any jobs yet. Here's what you can do:</p>
                  <div className="getstarted-actions">
                    <button className="gs-card" onClick={() => setActiveSection('browse')}>
                      <div className="gs-icon"><FiBriefcase /></div>
                      <h3>Browse Jobs</h3>
                      <p>Explore {jobs.length} open positions waiting for you</p>
                    </button>
                    <button className="gs-card" onClick={() => setActiveSection('profile')}>
                      <div className="gs-icon"><FiUser /></div>
                      <h3>Complete Profile</h3>
                      <p>Add your skills and resume to stand out to recruiters</p>
                    </button>
                    <button className="gs-card" onClick={() => setActiveSection('notifications')}>
                      <div className="gs-icon"><FiBell /></div>
                      <h3>Notifications</h3>
                      <p>Stay updated on application status and new job alerts</p>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===== BROWSE JOBS ===== */}
          {activeSection === 'browse' && (
            <div className="dash-browse">
              {jobs.length === 0 ? (
                <div className="empty-state-dash">
                  <FiBriefcase className="empty-dash-icon" />
                  <h3>No jobs available right now</h3>
                  <p>Check back later for new opportunities</p>
                </div>
              ) : (
                <div className="job-list-dash">
                  {jobs.map(job => (
                    <div key={job._id} className="job-card-dash">
                      <div className="jcd-header">
                        <div className="jcd-logo">
                          {job.recruiter?.companyLogo ? (
                            <img src={`${SERVER_URL}${job.recruiter.companyLogo}`} alt="" />
                          ) : (
                            <FiBriefcase />
                          )}
                        </div>
                        <div className="jcd-info">
                          <h3>{job.title}</h3>
                          <p className="jcd-company">{job.company}</p>
                        </div>
                        <span className="jcd-type">{job.type}</span>
                      </div>
                      <div className="jcd-meta">
                        <span><FiMapPin /> {job.location}</span>
                        <span><FiDollarSign /> {job.salary}</span>
                        <span><FiClock /> {job.experience}</span>
                      </div>
                      <p className="jcd-desc">{job.description?.substring(0, 120)}...</p>
                      <div className="jcd-actions">
                        <Link to={`/jobs/${job._id}`} className="btn btn-sm btn-outline">
                          <FiEye /> View Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ===== APPLIED JOBS ===== */}
          {activeSection === 'applied' && (
            <div className="dash-applied">
              {applications.length === 0 ? (
                <div className="empty-state-dash">
                  <FiFileText className="empty-dash-icon" />
                  <h3>No applications yet</h3>
                  <p>Start applying to jobs to track them here</p>
                  <button className="btn btn-primary" onClick={() => setActiveSection('browse')}>Browse Jobs</button>
                </div>
              ) : (
                <div className="applied-table-wrapper">
                  <table className="applied-table">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Company</th>
                        <th>Location</th>
                        <th>Applied On</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map(app => (
                        <tr key={app._id}>
                          <td className="at-title">{app.jobId?.title || 'Untitled'}</td>
                          <td>{app.jobId?.company || '—'}</td>
                          <td>{app.jobId?.location || '—'}</td>
                          <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                          <td>
                            <span className={`status-badge ${getStatusClass(app.status)}`}>
                              {getStatusIcon(app.status)} {app.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ===== NOTIFICATIONS ===== */}
          {activeSection === 'notifications' && (
            <div className="dash-notifications">
              <div className="notif-page-header">
                <h2>All Notifications</h2>
                {notifications.some(n => !n.isRead) && (
                  <button className="btn btn-sm btn-outline" onClick={handleMarkAllRead}>Mark all as read</button>
                )}
              </div>
              {notifications.length === 0 ? (
                <div className="empty-state-dash">
                  <FiBell className="empty-dash-icon" />
                  <h3>No notifications</h3>
                  <p>You'll be notified when there are updates on your applications</p>
                </div>
              ) : (
                <div className="notif-list-page">
                  {notifications.map(notif => (
                    <div
                      key={notif._id}
                      className={`notif-page-item ${!notif.isRead ? 'unread' : ''}`}
                      onClick={() => !notif.isRead && handleMarkRead(notif._id)}
                    >
                      <div className="notif-page-dot">
                        {!notif.isRead && <span className="notif-dot"></span>}
                      </div>
                      <div className="notif-page-content">
                        <p>{notif.message}</p>
                        <span className="notif-page-time">{getTimeAgo(notif.createdAt)}</span>
                      </div>
                      {!notif.isRead && (
                        <button className="notif-read-btn">
                          <FiCheckCircle />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ===== PROFILE ===== */}
          {activeSection === 'profile' && (
            <div className="dash-profile">
              <div className="profile-top-card">
                <div className="profile-pic-section">
                  <div className="profile-pic-wrapper">
                    {user?.profilePicture ? (
                      <img src={`${SERVER_URL}${user.profilePicture}`} alt={user.name} className="profile-pic" />
                    ) : (
                      <div className="profile-pic-placeholder">{getInitials(user?.name)}</div>
                    )}
                    <label className="profile-pic-upload" htmlFor="profilePicUpload">
                      <FiCamera />
                    </label>
                    <input
                      type="file"
                      id="profilePicUpload"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleProfilePicUpload}
                    />
                  </div>
                  <div className="profile-name-section">
                    <h2>{user?.name}</h2>
                    <p className="profile-email"><FiMail /> {user?.email}</p>
                    {user?.location && <p className="profile-loc"><FiMapPin /> {user.location}</p>}
                    {user?.phone && <p className="profile-phone"><FiPhone /> {user.phone}</p>}
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => setShowEditModal(true)}>
                  <FiEdit2 /> Edit Profile
                </button>
              </div>

              <div className="profile-details-grid">
                <div className="profile-detail-card">
                  <h3><FiUser /> About</h3>
                  <p>{user?.description || user?.bio || 'No description added yet.'}</p>
                </div>
                <div className="profile-detail-card">
                  <h3><FiAward /> Skills</h3>
                  {user?.skills ? (
                    <div className="profile-skills">
                      {user.skills.split(',').map((skill, i) => (
                        <span key={i} className="skill-tag">{skill.trim()}</span>
                      ))}
                    </div>
                  ) : (
                    <p className="profile-empty">No skills added yet.</p>
                  )}
                </div>
                <div className="profile-detail-card">
                  <h3><FiBookOpen /> Education</h3>
                  <p>{user?.education || 'No education info added yet.'}</p>
                </div>
                <div className="profile-detail-card">
                  <h3><FiBriefcase /> Experience</h3>
                  <p>{user?.experience || 'No experience info added yet.'}</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {showEditModal && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEditModal(false)}
          onSave={handleProfileSave}
        />
      )}
    </div>
  );
};

export default UserDashboard;
