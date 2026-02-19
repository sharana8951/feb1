import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email.trim(), password);
    if (result.ok) navigate('/', { replace: true });
    else setError(result.error || 'Login failed');
  };

  return (
    <div className="auth-page login-page">
      <div className="auth-bg">
        <div className="auth-gradient" />
        <div className="auth-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
      </div>
      <div className="auth-card">
        <h1 className="auth-logo">NETFLIX</h1>
        <h2>Sign in</h2>
        <p className="auth-sub">Welcome back. Browse movies from OMDB.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="auth-input"
            required
            autoComplete="email"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="auth-input"
            required
            autoComplete="current-password"
          />
          <button type="submit" className="auth-btn">Sign in</button>
        </form>
        <p className="auth-footer">
          New to Netflix? <Link to="/register">Sign up now</Link>
        </p>
      </div>
    </div>
  );
}
