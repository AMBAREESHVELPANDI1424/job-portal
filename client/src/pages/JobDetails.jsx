import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { FiMapPin, FiDollarSign, FiClock, FiBriefcase, FiArrowLeft, FiSend, FiCheckCircle } from 'react-icons/fi';
import '../styles/cards.css';
import '../styles/forms.css';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await API.get(`/jobs/${id}`);
        setJob(res.data.job);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();

    // Check if user already applied
    if (user && user.role === 'user') {
      const checkApplied = async () => {
        try {
          const res = await API.get('/applications/my');
          const applied = res.data.applications.some(app => app.jobId?._id === id);
          setHasApplied(applied);
        } catch (err) {
          console.error(err);
        }
      };
      checkApplied();
    }
  }, [id, user]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplying(true);
    setMessage({ type: '', text: '' });

    try {
      const formData = new FormData();
      if (resume) formData.append('resume', resume);
      formData.append('coverLetter', coverLetter);

      await API.post(`/applications/${id}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setMessage({ type: 'success', text: 'Application submitted successfully!' });
      setShowApplyForm(false);
      setHasApplied(true);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to apply' });
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!job) return <div className="page-container"><div className="container"><h2>Job not found</h2></div></div>;

  return (
    <div className="page-container">
      <div className="container">
        <button className="btn btn-outline btn-sm" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>

        <div className="job-detail-card">
          <div className="job-detail-header">
            <div className="company-logo-large">
              {job.createdBy?.companyLogo ? (
                <img src={job.createdBy.companyLogo} alt={job.company} />
              ) : (
                <FiBriefcase />
              )}
            </div>
            <div>
              <h1>{job.title}</h1>
              <p className="job-company-name">{job.company}</p>
            </div>
          </div>

          <div className="job-detail-meta">
            <span><FiMapPin /> {job.location}</span>
            <span><FiDollarSign /> {job.salary}</span>
            <span><FiClock /> {job.type}</span>
            <span><FiBriefcase /> {job.experienceLevel} Level</span>
          </div>

          {job.skills?.length > 0 && (
            <div className="job-detail-skills">
              <h3>Required Skills</h3>
              <div className="skills-list">
                {job.skills.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          )}

          <div className="job-detail-desc">
            <h3>Job Description</h3>
            <p>{job.description}</p>
          </div>

          {job.createdBy && (
            <div className="job-company-info">
              <h3>About the Company</h3>
              <p>{job.createdBy.companyDescription || 'No description provided.'}</p>
              {job.createdBy.companyWebsite && (
                <a href={job.createdBy.companyWebsite} target="_blank" rel="noopener noreferrer" className="company-link">
                  Visit Website
                </a>
              )}
            </div>
          )}

          {message.text && (
            <div className={`alert alert-${message.type}`}>{message.text}</div>
          )}

          {/* Already Applied */}
          {user && user.role === 'user' && hasApplied && !showApplyForm && (
            <button className="btn btn-lg btn-applied" disabled>
              <FiCheckCircle /> Applied
            </button>
          )}

          {/* Apply Now */}
          {user && user.role === 'user' && !hasApplied && !showApplyForm && !message.text && (
            <button className="btn btn-primary btn-lg" onClick={() => setShowApplyForm(true)}>
              <FiSend /> Apply Now
            </button>
          )}

          {!user && (
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Login to Apply
            </button>
          )}

          {showApplyForm && (
            <form onSubmit={handleApply} className="apply-form">
              <h3>Apply for this Position</h3>
              <div className="form-group">
                <label>Cover Letter (optional)</label>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Tell the recruiter why you're a great fit..."
                  rows={4}
                />
              </div>
              <div className="form-group">
                <label>Resume (PDF)</label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setResume(e.target.files[0])}
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={applying}>
                  {applying ? 'Submitting...' : 'Submit Application'}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setShowApplyForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetails;

