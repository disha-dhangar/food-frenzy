// LoginPage.jsx — email/password login form
// Works with: context/AuthContext.jsx, App.css
// Backend integration: AuthContext calls authService.login(), which will call POST /api/auth/login

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      const result = await login(email, password);
      if (result.success) {
        navigate('/');
      } else {
        setError('Incorrect email or password.');
      }
    } catch {
      setError('Incorrect email or password.');
    }
  }

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Welcome back</h2>
        <p>Log in to access your saved recipes and shopping list.</p>

        {/* Demo credentials so teammates can test without signing up */}
        <div className="form-hint">
          Demo login: <strong>test@recipevault.com</strong> / <strong>password123</strong>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              required
            />
          </div>

          <button type="submit" className="form-submit">Log In</button>
        </form>

        <p className="form-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
