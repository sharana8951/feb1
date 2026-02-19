import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Register from './pages/Register';
import Login from './pages/Login';
import Browse from './pages/Browse';
import './App.css';

function ProtectedRoute({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <div className="app-loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function PublicRedirect({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <div className="app-loading">Loading...</div>;
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<PublicRedirect><Register /></PublicRedirect>} />
        <Route path="/login" element={<PublicRedirect><Login /></PublicRedirect>} />
        <Route path="/" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
