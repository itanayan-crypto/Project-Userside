import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setLoggedIn, getRememberedEmail } from '../utils/adminAuth';
import '../../styles/auth.css';

const FEATURES = [
  { icon: 'bi-stars', label: 'AI Mood-Based Food Recommendations' },
  { icon: 'bi-people-fill', label: 'Group Ordering System' },
  { icon: 'bi-house-heart-fill', label: 'Homemade & Tiffin Support' },
  { icon: 'bi-heart-pulse-fill', label: 'Smart Health Food Filter' },
  { icon: 'bi-cup-hot-fill', label: 'Catering Services' },
  { icon: 'bi-calendar-check-fill', label: 'Smart Subscriptions' },
  { icon: 'bi-lightning-charge-fill', label: 'Hyperlocal Delivery' },
];

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(() => getRememberedEmail());
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => Boolean(getRememberedEmail()));
  const [error, setError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  function handleLogin(event) {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSigningIn(true);

    // Demo auth only — no real backend behind this dashboard yet.
    setTimeout(() => {
      setLoggedIn(email.trim(), rememberMe);
      navigate('/admin');
    }, 400);
  }

  function handleSendReset() {
    if (!forgotEmail.trim()) return;
    setForgotOpen(false);
    setResetSent(true);
    setTimeout(() => setResetSent(false), 3500);
  }

  return (
    <div className="login-container">
      <div className="login-brand">
        <div className="login-brand-logo">🍴</div>
        <h1>FoodMitra</h1>
        <p>Manage your restaurant network with powerful insights and smart features</p>
        <div className="login-features">
          {FEATURES.map((feature) => (
            <div className="login-feature-item" key={feature.label}>
              <i className={`bi ${feature.icon}`}></i>
              <span>{feature.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="login-form-container">
        <div className="login-form-box">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to your FoodMitra account</p>
          </div>

          {error && <div className="error-message show">{error}</div>}

          <div className="social-login">
            <button className="social-btn" title="Google" type="button">
              <i className="bi bi-google"></i>
            </button>
            <button className="social-btn" title="Facebook" type="button">
              <i className="bi bi-facebook"></i>
            </button>
            <button className="social-btn" title="GitHub" type="button">
              <i className="bi bi-github"></i>
            </button>
          </div>

          <div className="divider">
            <span>Or continue with email</span>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="password-toggle">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((show) => !show)}
                  aria-label="Toggle password visibility"
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'}`}></i>
                </button>
              </div>
            </div>

            <div className="form-check">
              <input
                type="checkbox"
                id="adminRememberMe"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              <label htmlFor="adminRememberMe">Remember me</label>
              <a
                href="#"
                className="form-check-link"
                onClick={(event) => {
                  event.preventDefault();
                  setForgotEmail(email);
                  setForgotOpen(true);
                }}
              >
                Forgot password?
              </a>
            </div>

            <button type="submit" className="login-btn" disabled={signingIn}>
              {signingIn ? 'Signing in…' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="signup-link">
            Don't have an account? <Link to="/admin/signup">Create one</Link>
          </div>
        </div>
      </div>

      {forgotOpen && (
        <div className="forgot-popup">
          <div className="forgot-popup-content">
            <h3>Forgot Password</h3>
            <p>Enter your email to receive reset instructions.</p>
            <input
              type="email"
              className="form-control"
              placeholder="you@example.com"
              value={forgotEmail}
              onChange={(event) => setForgotEmail(event.target.value)}
            />
            <div className="forgot-popup-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setForgotOpen(false)}>
                Cancel
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSendReset}>
                Send Reset Link
              </button>
            </div>
          </div>
        </div>
      )}

      {resetSent && (
        <div className="success-popup show">
          <div className="success-popup-box">
            <i className="bi bi-envelope-open-fill"></i>
            <h3>Reset link sent</h3>
            <p>If an account exists for this email, a reset link has been sent to your inbox.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminLoginPage;
