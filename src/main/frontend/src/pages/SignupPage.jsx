// SignupPage.jsx — create a new account
// Works with: context/AuthContext.jsx, App.css
// Backend integration: AuthContext calls authService.signup(), which will call POST /api/auth/signup

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName]               = useState('');
  const [email, setEmail]             = useState('');
  const [password, setPassword]       = useState('');
  const [confirm, setConfirm]         = useState('');
  const [error, setError]             = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/.test(email)) {
      setError('Please enter a valid email address (e.g. name@example.com).');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    try {
      const result = await signup(name, email, password);
      if (result.success) {
        navigate('/');
      } else {
        const msg = (result.error || '').toLowerCase();
        if (msg.includes('email') || msg.includes('exist') || msg.includes('duplicate')) {
          setError('An account with this email already exists.');
        } else {
          setError(result.error || 'An account with this email already exists.');
        }
      }
    } catch {
      setError('An account with this email already exists.');
    }
  }

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Create an account</h2>
        <p>Sign up to save recipes, manage your shopping list, and add personal notes.</p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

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
              placeholder="At least 8 characters"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat your password"
              required
            />
          </div>

          <button type="submit" className="form-submit">Create Account</button>
        </form>

        <p className="form-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
