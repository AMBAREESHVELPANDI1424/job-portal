import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // Block unapproved recruiters
  if (user.role === 'recruiter' && user.status !== 'approved') {
    return (
      <div className="pending-container">
        <div className="pending-card">
          <div className="pending-icon">⏳</div>
          <h2>Account Pending Approval</h2>
          <p>Your recruiter account is currently under review by our admin team. You'll receive access once your account is approved.</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
