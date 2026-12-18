
import './Login.css';
import { useState } from 'react';
import { Droplets, Eye, EyeOff, Lock, Mail } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert('Please enter your email and password.');
      return;
    }

    onLogin(email, password);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="logo-icon">
            <Droplets size={30} />
          </div>

          <h1>AQVERA</h1>
          <p>Pure Water. Better Living.</p>
        </div>

        <div className="login-heading">
          <h2>Admin Portal</h2>
          <p>Sign in to manage your business</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div className="input-wrapper">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <label>Password</label>

          <div className="input-wrapper">
            <Lock size={19} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button type="submit" className="login-button">
            Sign In to Dashboard
          </button>
        </form>

        <p className="login-footer">
          Secure Administrator Access
        </p>
      </div>
    </div>
  );
}
