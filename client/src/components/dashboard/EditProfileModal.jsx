import { useState } from 'react';
import API from '../../api/axios';
import { FiX, FiSave } from 'react-icons/fi';

const EditProfileModal = ({ user, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    skills: user?.skills || '',
    education: user?.education || '',
    experience: user?.experience || '',
    description: user?.description || '',
    bio: user?.bio || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await API.put('/auth/update-profile', form);
      onSave(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Profile</h2>
          <button className="modal-close" onClick={onClose}><FiX /></button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 890" />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="City, Country" />
            </div>
            <div className="form-group">
              <label>Skills (comma separated)</label>
              <input name="skills" value={form.skills} onChange={handleChange} placeholder="JavaScript, React, Node.js" />
            </div>
          </div>

          <div className="form-group">
            <label>Education</label>
            <textarea name="education" value={form.education} onChange={handleChange} rows={2} placeholder="B.Tech in Computer Science — MIT (2020-2024)" />
          </div>
          <div className="form-group">
            <label>Experience</label>
            <textarea name="experience" value={form.experience} onChange={handleChange} rows={2} placeholder="Software Engineer at Google (2024-Present)" />
          </div>
          <div className="form-group">
            <label>About Me</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief description about yourself..." />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : <><FiSave /> Save Changes</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
