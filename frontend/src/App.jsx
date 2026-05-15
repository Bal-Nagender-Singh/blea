import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PublicVoting from './pages/PublicVoting';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/login" element={<div className="container" style={{ padding: '2rem 20px' }}><Login /></div>} />
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<ProtectedRoute><div className="container" style={{ padding: '2rem 20px' }}><UserDashboard /></div></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><div className="container" style={{ padding: '2rem 20px' }}><AdminDashboard /></div></ProtectedRoute>} />
            <Route path="/public" element={<ProtectedRoute><div className="container" style={{ padding: '2rem 20px' }}><PublicVoting /></div></ProtectedRoute>} />
            <Route path="/leaderboard" element={<ProtectedRoute><div className="container" style={{ padding: '2rem 20px' }}><Leaderboard /></div></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><div className="container" style={{ padding: '2rem 20px' }}><Profile /></div></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}

export default App;
