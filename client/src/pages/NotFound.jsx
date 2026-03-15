import { Link } from 'react-router-dom';
import { FiAlertTriangle } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="page-container">
      <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
        <FiAlertTriangle style={{ fontSize: '4rem', color: 'var(--accent)' }} />
        <h1 style={{ fontSize: '6rem', margin: '10px 0', color: 'var(--text-primary)' }}>404</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '30px' }}>
          The page you're looking for doesn't exist.
        </p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    </div>
  );
};

export default NotFound;
