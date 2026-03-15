import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RegisterJobSeeker from './pages/RegisterJobSeeker';
import RegisterRecruiter from './pages/RegisterRecruiter';
import JobBrowser from './pages/JobBrowser';
import JobDetails from './pages/JobDetails';
import AdminDashboard from './pages/AdminDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import UserDashboard from './pages/UserDashboard';
import ForJobSeekers from './pages/ForJobSeekers';
import ForRecruiters from './pages/ForRecruiters';
import NotFound from './pages/NotFound';

const DASHBOARD_PATHS = ['/admin/dashboard', '/recruiter/dashboard', '/user/dashboard'];

function AppContent() {
  const location = useLocation();
  const isDashboard = DASHBOARD_PATHS.some(p => location.pathname.startsWith(p));

  return (
    <>
      {!isDashboard && <Navbar />}
      <main className={isDashboard ? '' : 'main-content'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register/jobseeker" element={<RegisterJobSeeker />} />
          <Route path="/register/recruiter" element={<RegisterRecruiter />} />
          <Route path="/for-jobseekers" element={<ForJobSeekers />} />
          <Route path="/for-recruiters" element={<ForRecruiters />} />
          <Route path="/jobs" element={<JobBrowser />} />
          <Route path="/jobs/:id" element={<JobDetails />} />

          <Route path="/admin/dashboard" element={
            <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/recruiter/dashboard" element={
            <ProtectedRoute roles={['recruiter']}><RecruiterDashboard /></ProtectedRoute>
          } />
          <Route path="/user/dashboard" element={
            <ProtectedRoute roles={['user']}><UserDashboard /></ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
