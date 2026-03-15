import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';
import { FiBell, FiCheck, FiCheckCircle } from 'react-icons/fi';

const DashHeader = ({ activeSection, onSectionChange }) => {
  const { user } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showDropdown) fetchNotifications();
  }, [showDropdown]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchUnreadCount = async () => {
    try {
      const res = await API.get('/notifications/unread-count');
      setUnreadCount(res.data.count);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await API.get('/notifications');
      setNotifications(res.data.notifications.slice(0, 8));
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await API.put('/notifications/read-all');
      setUnreadCount(0);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor((Date.now() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const SERVER_URL = 'http://localhost:5000';

  return (
    <header className="dash-header">
      <div className="dash-header-left">
        <h2 className="dash-header-title">
          {activeSection === 'home' && 'Dashboard'}
          {activeSection === 'browse' && 'Browse Jobs'}
          {activeSection === 'applied' && 'Applied Jobs'}
          {activeSection === 'notifications' && 'Notifications'}
          {activeSection === 'profile' && 'My Profile'}
        </h2>
      </div>

      <div className="dash-header-right">
        {/* Notification Bell */}
        <div className="notif-bell-wrapper" ref={dropdownRef}>
          <button
            className="notif-bell-btn"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <FiBell />
            {unreadCount > 0 && (
              <span className="notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
            )}
          </button>

          {showDropdown && (
            <div className="notif-dropdown">
              <div className="notif-dropdown-header">
                <h4>Notifications</h4>
                {unreadCount > 0 && (
                  <button className="notif-mark-all" onClick={handleMarkAllRead}>
                    <FiCheckCircle /> Mark all read
                  </button>
                )}
              </div>

              <div className="notif-dropdown-list">
                {notifications.length === 0 ? (
                  <p className="notif-empty">No notifications yet</p>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif._id}
                      className={`notif-item ${!notif.isRead ? 'unread' : ''}`}
                    >
                      <div className="notif-dot-wrapper">
                        {!notif.isRead && <span className="notif-dot"></span>}
                      </div>
                      <div className="notif-content">
                        <p className="notif-message">{notif.message}</p>
                        <span className="notif-time">{getTimeAgo(notif.createdAt)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <button
                className="notif-dropdown-footer"
                onClick={() => { setShowDropdown(false); onSectionChange('notifications'); }}
              >
                View All Notifications
              </button>
            </div>
          )}
        </div>

        {/* User Info */}
        <button className="dash-user-info" onClick={() => onSectionChange('profile')}>
          {user?.profilePicture ? (
            <img
              src={`${SERVER_URL}${user.profilePicture}`}
              alt={user.name}
              className="dash-avatar-img"
            />
          ) : (
            <div className="dash-avatar-placeholder">
              {getInitials(user?.name)}
            </div>
          )}
          <span className="dash-user-name">{user?.name}</span>
        </button>
      </div>
    </header>
  );
};

export default DashHeader;
