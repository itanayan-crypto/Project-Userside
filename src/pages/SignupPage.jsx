import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { emailExists, saveUser } from '../utils/authStorage';
import '../styles/auth.css';

const FEATURES = [
  { icon: 'bi-shop', label: 'Vendor dashboard access' },
  { icon: 'bi-truck', label: 'Real-time order tracking' },
  { icon: 'bi-egg-fried', label: 'Menu and kitchen management' },
  { icon: 'bi-bell-fill', label: 'Notifications for new orders' },
];

function SignupPage() {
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

    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match.");
      return;
    }

    if (emailExists(email)) {
      setMessage('❌ Email already registered. Please sign in.');
      return;
    }

    saveUser({ name, email, phone, password });
    setMessage('');
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      navigate('/login');
    }, 1600);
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

          <div className="social-login">
            <button className="social-btn" title="Google" type="button">
              <i className="bi bi-google"></i>
            </button>
            <button className="social-btn" title="Facebook" type="button">
              <i className="bi bi-facebook"></i>
            </button>
          </div>

          <div className="divider">
            <span>Or continue with email</span>
          </div>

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
            Already have an account? <Link to="/login">Sign in</Link>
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

export default SignupPage;
