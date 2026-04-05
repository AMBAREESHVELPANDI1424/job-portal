import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import {
  FiUsers, FiBriefcase, FiFileText, FiCheckCircle, FiXCircle,
  FiClock, FiTrash2, FiTrendingUp, FiSearch, FiActivity,
  FiShield, FiRefreshCw, FiAlertCircle, FiLogOut
} from 'react-icons/fi';
import '../styles/admin-dashboard.css';

/* ── tiny helpers ── */
const initials = (name = '') =>
  name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || '?';

const fmtDate = d => new Date(d).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric'
});

/* animated counter */
const Counter = ({ target }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    if (target == null) return;
    let start = null;
    const duration = 900;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.round(p * target));
      if (p < 1) ref.current = requestAnimationFrame(step);
    };
    ref.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(ref.current);
  }, [target]);
  return <span>{val}</span>;
};

/* ── nav config ── */
const NAV = [
  { key: 'stats',        icon: <FiActivity />,     label: 'Overview' },
  { key: 'pending',      icon: <FiAlertCircle />,  label: 'Pending',     badge: true },
  { key: 'recruiters',   icon: <FiBriefcase />,    label: 'Recruiters' },
  { key: 'users',        icon: <FiUsers />,         label: 'Users' },
  { key: 'jobs',         icon: <FiTrendingUp />,   label: 'Jobs' },
  { key: 'applications', icon: <FiFileText />,      label: 'Applications' },
];

const STAT_META = [
  { key: 'totalUsers',        label: 'Job Seekers',       icon: <FiUsers />,        color: 'blue'   },
  { key: 'totalRecruiters',   label: 'Recruiters',        icon: <FiBriefcase />,    color: 'purple' },
  { key: 'pendingRecruiters', label: 'Pending Approvals', icon: <FiClock />,        color: 'orange' },
  { key: 'totalJobs',         label: 'Total Jobs',        icon: <FiTrendingUp />,   color: 'teal'   },
  { key: 'activeJobs',        label: 'Active Jobs',       icon: <FiCheckCircle />,  color: 'green'  },
  { key: 'totalApplications', label: 'Applications',      icon: <FiFileText />,     color: 'red'    },
];

/* ── main component ── */
const AdminDashboard = () => {
  const [activeTab, setActiveTab]             = useState('stats');
  const [stats, setStats]                     = useState(null);
  const [pendingRecruiters, setPendingRecruiters] = useState([]);
  const [allUsers, setAllUsers]               = useState([]);
  const [allJobs, setAllJobs]                 = useState([]);
  const [allApplications, setAllApplications] = useState([]);
  const [allRecruiters, setAllRecruiters]     = useState([]);
  const [loading, setLoading]                 = useState(true);
  const [toast, setToast]                     = useState(null);
  const { user, logout }                       = useAuth();
  const navigate                               = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  const [search, setSearch]                   = useState('');
  const [refreshing, setRefreshing]           = useState(false);

  /* toast helper */
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => { fetchStats(); }, []);
  useEffect(() => {
    setSearch('');
    if (activeTab === 'pending')      fetchPending();
    else if (activeTab === 'users')   fetchUsers();
    else if (activeTab === 'jobs')    fetchJobs();
    else if (activeTab === 'applications') fetchApplications();
    else if (activeTab === 'recruiters')   fetchRecruiters();
  }, [activeTab]);

  const fetchStats = async () => {
    try { const r = await API.get('/admin/stats'); setStats(r.data.stats); }
    catch (e) { console.error(e); }
    setLoading(false);
  };

  const fetchPending    = async () => { try { const r = await API.get('/admin/recruiters/pending'); setPendingRecruiters(r.data.recruiters); } catch(e){console.error(e);} };
  const fetchRecruiters = async () => { try { const r = await API.get('/admin/recruiters');         setAllRecruiters(r.data.recruiters); }       catch(e){console.error(e);} };
  const fetchUsers      = async () => { try { const r = await API.get('/admin/users');              setAllUsers(r.data.users); }                 catch(e){console.error(e);} };
  const fetchJobs       = async () => { try { const r = await API.get('/admin/jobs');               setAllJobs(r.data.jobs); }                   catch(e){console.error(e);} };
  const fetchApplications = async () => { try { const r = await API.get('/admin/applications');     setAllApplications(r.data.applications); }   catch(e){console.error(e);} };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchStats();
    if (activeTab === 'pending')      await fetchPending();
    else if (activeTab === 'users')   await fetchUsers();
    else if (activeTab === 'jobs')    await fetchJobs();
    else if (activeTab === 'applications') await fetchApplications();
    else if (activeTab === 'recruiters')   await fetchRecruiters();
    setTimeout(() => setRefreshing(false), 600);
  };

  const handleApprove = async (id) => {
    try {
      await API.put(`/admin/recruiters/${id}/approve`);
      showToast('Recruiter approved! ✓');
      setPendingRecruiters(p => p.filter(r => r._id !== id));
      fetchStats();
    } catch(e){ console.error(e); }
  };

  const handleReject = async (id) => {
    try {
      await API.put(`/admin/recruiters/${id}/reject`);
      showToast('Recruiter rejected.', 'error');
      setPendingRecruiters(p => p.filter(r => r._id !== id));
    } catch(e){ console.error(e); }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Remove this user permanently?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      setAllUsers(u => u.filter(x => x._id !== id));
      showToast('User removed.');
    } catch(e){ console.error(e); }
  };

  /* search filter */
  const q = search.toLowerCase();
  const filteredUsers   = allUsers.filter(u => u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q));
  const filteredRecruiters = allRecruiters.filter(r => r.name?.toLowerCase().includes(q) || r.email?.toLowerCase().includes(q) || r.companyName?.toLowerCase().includes(q));
  const filteredJobs    = allJobs.filter(j => j.title?.toLowerCase().includes(q) || j.company?.toLowerCase().includes(q));
  const filteredApps    = allApplications.filter(a => a.userId?.name?.toLowerCase().includes(q) || a.jobId?.title?.toLowerCase().includes(q));
  const filteredPending = pendingRecruiters.filter(r => r.name?.toLowerCase().includes(q) || r.email?.toLowerCase().includes(q));

  if (loading) return (
    <div className="adm-loading">
      <div className="adm-spinner" />
      <p>Loading dashboard…</p>
    </div>
  );

  const currentLabel = NAV.find(n => n.key === activeTab)?.label;

  return (
    <div className="adm-root">
      {/* ── SIDEBAR ── */}
      <aside className="adm-sidebar">
        <div className="adm-sidebar-brand">
          <FiShield className="adm-brand-icon" />
          <div>
            <span className="adm-brand-name">Admin</span>
            <span className="adm-brand-sub">Control Panel</span>
          </div>
        </div>

        <nav className="adm-nav">
          {NAV.map(item => (
            <button
              key={item.key}
              className={`adm-nav-item ${activeTab === item.key ? 'active' : ''}`}
              onClick={() => setActiveTab(item.key)}
            >
              <span className="adm-nav-icon">{item.icon}</span>
              <span className="adm-nav-label">{item.label}</span>
              {item.badge && stats?.pendingRecruiters > 0 && (
                <span className="adm-nav-badge">{stats.pendingRecruiters}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="adm-sidebar-footer">
          {/* user info */}
          <div className="adm-sidebar-user">
            <div className="adm-sidebar-avatar">
              {initials(user?.name)}
            </div>
            <div className="adm-sidebar-user-info">
              <span className="adm-sidebar-user-name">{user?.name || 'Admin'}</span>
              <span className="adm-sidebar-user-role">Administrator</span>
            </div>
          </div>

          <button className={`adm-refresh-btn ${refreshing ? 'spinning' : ''}`} onClick={handleRefresh}>
            <FiRefreshCw /> Refresh
          </button>

          <button className="adm-logout-btn" onClick={handleLogout}>
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="adm-main">
        {/* top bar */}
        <div className="adm-topbar">
          <div>
            <h1 className="adm-page-title">{currentLabel}</h1>
            <p className="adm-page-sub">
              {activeTab === 'stats' ? 'Platform-wide statistics at a glance' : `Manage all ${currentLabel.toLowerCase()} on the platform`}
            </p>
          </div>
          {activeTab !== 'stats' && (
            <div className="adm-search-wrap">
              <FiSearch className="adm-search-icon" />
              <input
                className="adm-search-input"
                placeholder={`Search ${currentLabel.toLowerCase()}…`}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* toast */}
        {toast && (
          <div className={`adm-toast adm-toast-${toast.type}`}>
            {toast.type === 'success' ? <FiCheckCircle /> : <FiXCircle />}
            {toast.msg}
          </div>
        )}

        {/* ── STATS ── */}
        {activeTab === 'stats' && stats && (
          <div className="adm-stats-grid">
            {STAT_META.map(s => (
              <div key={s.key} className={`adm-stat-card adm-stat-${s.color}`}>
                <div className={`adm-stat-icon-wrap adm-icon-${s.color}`}>{s.icon}</div>
                <div className="adm-stat-body">
                  <div className="adm-stat-number"><Counter target={stats[s.key]} /></div>
                  <div className="adm-stat-label">{s.label}</div>
                </div>
                <div className="adm-stat-glow" />
              </div>
            ))}
          </div>
        )}

        {/* ── PENDING ── */}
        {activeTab === 'pending' && (
          <div className="adm-panel">
            <div className="adm-panel-head">
              <h2>Pending Recruiter Approvals</h2>
              <span className="adm-count-badge">{filteredPending.length}</span>
            </div>
            {filteredPending.length === 0 ? (
              <div className="adm-empty">
                <FiCheckCircle className="adm-empty-icon" />
                <p>All caught up — no pending approvals!</p>
              </div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead><tr>
                    <th>Recruiter</th><th>Email</th><th>Company</th><th>Applied</th><th>Actions</th>
                  </tr></thead>
                  <tbody>
                    {filteredPending.map(r => (
                      <tr key={r._id}>
                        <td>
                          <div className="adm-user-cell">
                            <div className="adm-avatar adm-avatar-orange">{initials(r.name)}</div>
                            <span>{r.name}</span>
                          </div>
                        </td>
                        <td className="adm-muted">{r.email}</td>
                        <td>{r.companyName || '—'}</td>
                        <td className="adm-muted">{fmtDate(r.createdAt)}</td>
                        <td>
                          <div className="adm-action-group">
                            <button className="adm-btn adm-btn-approve" onClick={() => handleApprove(r._id)}>
                              <FiCheckCircle /> Approve
                            </button>
                            <button className="adm-btn adm-btn-reject" onClick={() => handleReject(r._id)}>
                              <FiXCircle /> Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── RECRUITERS ── */}
        {activeTab === 'recruiters' && (
          <div className="adm-panel">
            <div className="adm-panel-head">
              <h2>All Recruiters</h2>
              <span className="adm-count-badge">{filteredRecruiters.length}</span>
            </div>
            {filteredRecruiters.length === 0 ? (
              <div className="adm-empty"><FiBriefcase className="adm-empty-icon" /><p>No recruiters found.</p></div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead><tr>
                    <th>Recruiter</th><th>Email</th><th>Company</th><th>Status</th><th>Joined</th>
                  </tr></thead>
                  <tbody>
                    {filteredRecruiters.map(r => (
                      <tr key={r._id}>
                        <td>
                          <div className="adm-user-cell">
                            <div className="adm-avatar adm-avatar-purple">{initials(r.name)}</div>
                            <span>{r.name}</span>
                          </div>
                        </td>
                        <td className="adm-muted">{r.email}</td>
                        <td>{r.companyName || '—'}</td>
                        <td><span className={`adm-badge adm-badge-${r.status}`}>{r.status}</span></td>
                        <td className="adm-muted">{fmtDate(r.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── USERS ── */}
        {activeTab === 'users' && (
          <div className="adm-panel">
            <div className="adm-panel-head">
              <h2>All Job Seekers</h2>
              <span className="adm-count-badge">{filteredUsers.length}</span>
            </div>
            {filteredUsers.length === 0 ? (
              <div className="adm-empty"><FiUsers className="adm-empty-icon" /><p>No users found.</p></div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead><tr>
                    <th>User</th><th>Email</th><th>Joined</th><th>Action</th>
                  </tr></thead>
                  <tbody>
                    {filteredUsers.map(u => (
                      <tr key={u._id}>
                        <td>
                          <div className="adm-user-cell">
                            <div className="adm-avatar adm-avatar-blue">{initials(u.name)}</div>
                            <span>{u.name}</span>
                          </div>
                        </td>
                        <td className="adm-muted">{u.email}</td>
                        <td className="adm-muted">{fmtDate(u.createdAt)}</td>
                        <td>
                          <button className="adm-btn adm-btn-ghost-danger" onClick={() => handleDeleteUser(u._id)}>
                            <FiTrash2 />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── JOBS ── */}
        {activeTab === 'jobs' && (
          <div className="adm-panel">
            <div className="adm-panel-head">
              <h2>All Job Postings</h2>
              <span className="adm-count-badge">{filteredJobs.length}</span>
            </div>
            {filteredJobs.length === 0 ? (
              <div className="adm-empty"><FiTrendingUp className="adm-empty-icon" /><p>No jobs found.</p></div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead><tr>
                    <th>Job Title</th><th>Company</th><th>Location</th><th>Type</th><th>Posted By</th><th>Status</th>
                  </tr></thead>
                  <tbody>
                    {filteredJobs.map(j => (
                      <tr key={j._id}>
                        <td><strong>{j.title}</strong></td>
                        <td>{j.company}</td>
                        <td className="adm-muted">{j.location}</td>
                        <td><span className="adm-type-pill">{j.type}</span></td>
                        <td className="adm-muted">{j.createdBy?.name || '—'}</td>
                        <td>
                          <span className={`adm-badge ${j.isActive ? 'adm-badge-approved' : 'adm-badge-rejected'}`}>
                            {j.isActive ? 'Active' : 'Inactive'}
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

        {/* ── APPLICATIONS ── */}
        {activeTab === 'applications' && (
          <div className="adm-panel">
            <div className="adm-panel-head">
              <h2>All Applications</h2>
              <span className="adm-count-badge">{filteredApps.length}</span>
            </div>
            {filteredApps.length === 0 ? (
              <div className="adm-empty"><FiFileText className="adm-empty-icon" /><p>No applications found.</p></div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead><tr>
                    <th>Applicant</th><th>Job</th><th>Company</th><th>Status</th><th>Applied</th>
                  </tr></thead>
                  <tbody>
                    {filteredApps.map(a => (
                      <tr key={a._id}>
                        <td>
                          <div className="adm-user-cell">
                            <div className="adm-avatar adm-avatar-teal">{initials(a.userId?.name)}</div>
                            <span>{a.userId?.name || '—'}</span>
                          </div>
                        </td>
                        <td><strong>{a.jobId?.title || '—'}</strong></td>
                        <td className="adm-muted">{a.jobId?.company || '—'}</td>
                        <td><span className={`adm-badge adm-badge-${a.status}`}>{a.status}</span></td>
                        <td className="adm-muted">{fmtDate(a.appliedAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
