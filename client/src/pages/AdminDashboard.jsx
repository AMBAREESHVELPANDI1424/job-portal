import { useState, useEffect } from 'react';
import API from '../api/axios';
import { FiUsers, FiBriefcase, FiFileText, FiCheckCircle, FiXCircle, FiClock, FiTrash2, FiTrendingUp } from 'react-icons/fi';
import '../styles/dashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [pendingRecruiters, setPendingRecruiters] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allJobs, setAllJobs] = useState([]);
  const [allApplications, setAllApplications] = useState([]);
  const [allRecruiters, setAllRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'pending') fetchPending();
    else if (activeTab === 'users') fetchUsers();
    else if (activeTab === 'jobs') fetchJobs();
    else if (activeTab === 'applications') fetchApplications();
    else if (activeTab === 'recruiters') fetchRecruiters();
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const res = await API.get('/admin/stats');
      setStats(res.data.stats);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const fetchPending = async () => {
    try { const res = await API.get('/admin/recruiters/pending'); setPendingRecruiters(res.data.recruiters); }
    catch (err) { console.error(err); }
  };

  const fetchRecruiters = async () => {
    try { const res = await API.get('/admin/recruiters'); setAllRecruiters(res.data.recruiters); }
    catch (err) { console.error(err); }
  };

  const fetchUsers = async () => {
    try { const res = await API.get('/admin/users'); setAllUsers(res.data.users); }
    catch (err) { console.error(err); }
  };

  const fetchJobs = async () => {
    try { const res = await API.get('/admin/jobs'); setAllJobs(res.data.jobs); }
    catch (err) { console.error(err); }
  };

  const fetchApplications = async () => {
    try { const res = await API.get('/admin/applications'); setAllApplications(res.data.applications); }
    catch (err) { console.error(err); }
  };

  const handleApprove = async (id) => {
    try {
      await API.put(`/admin/recruiters/${id}/approve`);
      setMessage('Recruiter approved!');
      setPendingRecruiters(pendingRecruiters.filter(r => r._id !== id));
      fetchStats();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) { console.error(err); }
  };

  const handleReject = async (id) => {
    try {
      await API.put(`/admin/recruiters/${id}/reject`);
      setMessage('Recruiter rejected.');
      setPendingRecruiters(pendingRecruiters.filter(r => r._id !== id));
      setTimeout(() => setMessage(''), 3000);
    } catch (err) { console.error(err); }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to remove this user?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      setAllUsers(allUsers.filter(u => u._id !== id));
      setMessage('User removed.');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1>Admin <span className="gradient-text">Dashboard</span></h1>
          <p>Manage the entire platform</p>
        </div>

        {message && <div className="alert alert-success">{message}</div>}

        <div className="dashboard-tabs">
          {[
            { key: 'stats', icon: <FiTrendingUp />, label: 'Statistics' },
            { key: 'pending', icon: <FiClock />, label: 'Pending' },
            { key: 'recruiters', icon: <FiBriefcase />, label: 'Recruiters' },
            { key: 'users', icon: <FiUsers />, label: 'Users' },
            { key: 'jobs', icon: <FiBriefcase />, label: 'Jobs' },
            { key: 'applications', icon: <FiFileText />, label: 'Applications' },
          ].map(tab => (
            <button
              key={tab.key}
              className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="dashboard-content">
          {activeTab === 'stats' && stats && (
            <div className="stats-grid">
              <div className="stat-card stat-blue"><FiUsers className="stat-icon" /><div><h3>{stats.totalUsers}</h3><p>Job Seekers</p></div></div>
              <div className="stat-card stat-green"><FiBriefcase className="stat-icon" /><div><h3>{stats.totalRecruiters}</h3><p>Recruiters</p></div></div>
              <div className="stat-card stat-orange"><FiClock className="stat-icon" /><div><h3>{stats.pendingRecruiters}</h3><p>Pending Approvals</p></div></div>
              <div className="stat-card stat-purple"><FiBriefcase className="stat-icon" /><div><h3>{stats.totalJobs}</h3><p>Total Jobs</p></div></div>
              <div className="stat-card stat-teal"><FiCheckCircle className="stat-icon" /><div><h3>{stats.activeJobs}</h3><p>Active Jobs</p></div></div>
              <div className="stat-card stat-red"><FiFileText className="stat-icon" /><div><h3>{stats.totalApplications}</h3><p>Applications</p></div></div>
            </div>
          )}

          {activeTab === 'pending' && (
            <div className="table-container">
              <h2>Pending Recruiter Approvals</h2>
              {pendingRecruiters.length === 0 ? <p className="empty-text">No pending approvals</p> : (
                <table className="data-table">
                  <thead><tr><th>Name</th><th>Email</th><th>Company</th><th>Date</th><th>Actions</th></tr></thead>
                  <tbody>
                    {pendingRecruiters.map(r => (
                      <tr key={r._id}>
                        <td>{r.name}</td><td>{r.email}</td><td>{r.companyName || '—'}</td>
                        <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                        <td className="action-cell">
                          <button className="btn btn-sm btn-success" onClick={() => handleApprove(r._id)}><FiCheckCircle /> Approve</button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleReject(r._id)}><FiXCircle /> Reject</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'recruiters' && (
            <div className="table-container">
              <h2>All Recruiters</h2>
              <table className="data-table">
                <thead><tr><th>Name</th><th>Email</th><th>Company</th><th>Status</th><th>Joined</th></tr></thead>
                <tbody>
                  {allRecruiters.map(r => (
                    <tr key={r._id}>
                      <td>{r.name}</td><td>{r.email}</td><td>{r.companyName || '—'}</td>
                      <td><span className={`status-badge status-${r.status}`}>{r.status}</span></td>
                      <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="table-container">
              <h2>All Users</h2>
              <table className="data-table">
                <thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {allUsers.map(u => (
                    <tr key={u._id}>
                      <td>{u.name}</td><td>{u.email}</td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td><button className="btn btn-sm btn-danger" onClick={() => handleDeleteUser(u._id)}><FiTrash2 /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'jobs' && (
            <div className="table-container">
              <h2>All Job Postings</h2>
              <table className="data-table">
                <thead><tr><th>Title</th><th>Company</th><th>Location</th><th>Type</th><th>Posted By</th><th>Active</th></tr></thead>
                <tbody>
                  {allJobs.map(j => (
                    <tr key={j._id}>
                      <td>{j.title}</td><td>{j.company}</td><td>{j.location}</td><td>{j.type}</td>
                      <td>{j.createdBy?.name || '—'}</td>
                      <td><span className={`status-badge status-${j.isActive ? 'approved' : 'rejected'}`}>{j.isActive ? 'Active' : 'Inactive'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="table-container">
              <h2>All Applications</h2>
              <table className="data-table">
                <thead><tr><th>Applicant</th><th>Job</th><th>Company</th><th>Status</th><th>Applied</th></tr></thead>
                <tbody>
                  {allApplications.map(a => (
                    <tr key={a._id}>
                      <td>{a.userId?.name || '—'}</td><td>{a.jobId?.title || '—'}</td><td>{a.jobId?.company || '—'}</td>
                      <td><span className={`status-badge status-${a.status}`}>{a.status}</span></td>
                      <td>{new Date(a.appliedAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
