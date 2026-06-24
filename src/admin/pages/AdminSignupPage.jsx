import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setLoggedIn } from '../utils/adminAuth';
import '../../styles/auth.css';

const FEATURES = [
  { icon: 'bi-shop', label: 'Vendor dashboard access' },
  { icon: 'bi-truck', label: 'Real-time order tracking' },
  { icon: 'bi-egg-fried', label: 'Menu and kitchen management' },
  { icon: 'bi-bell-fill', label: 'Notifications for new orders' },
];

function AdminSignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  function handleRegister(event) {
    event.preventDefault();
    setMessage('');

    if (!name.trim() || !email.trim() || !phone.trim() || !password || !confirmPassword) {
      setMessage('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    // Demo registration only — no real backend behind this dashboard yet.
    setLoggedIn(email.trim(), false);
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      navigate('/admin/login');
    }, 1800);
  }

  return (
    <div className="login-container">
      <div className="login-brand">
        <div className="login-brand-logo">🍴</div>
        <h1>Join FoodMitra</h1>
        <p>Create your vendor account and manage orders, menus, and delivery with ease.</p>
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
            <h2>Create Your Account</h2>
            <p>Enter your details to register as a FoodMitra vendor.</p>
          </div>

          {message && <div className="error-message show">{message}</div>}

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="John Doe"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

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
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="123-456-7890"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                minLength={6}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Create Account
            </button>
          </form>

          <div className="signup-link">
            Already have an account? <Link to="/admin/login">Sign in</Link>
          </div>
        </div>
      </div>

      {success && (
        <div className="success-popup show">
          <div className="success-popup-box">
            <i className="bi bi-check-circle-fill"></i>
            <h3>Account created successfully!</h3>
            <p>Redirecting you to sign in...</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminSignupPage;
