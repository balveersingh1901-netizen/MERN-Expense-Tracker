import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-container">
          <h1 className="login-title">Expense Tracker</h1>
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Please enter your details to log in</p>
          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
            </div>
            <div className="login-options">
              <label><input type="checkbox" /> Remember me</label>
              <span>Forgot Password?</span>
            </div>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button type="submit" className="login-button" disabled={submitting}>{submitting ? "PLEASE WAIT..." : "LOGIN"}</button>
            <div className="or-divider"><span>OR</span></div>
            <button type="button" className="google-button" onClick={() => setError("Google sign-in is not connected yet.")}>Continue with Google</button>
          </form>
          <p className="signup-text">Don't have an account? <Link to="/signup">Sign Up</Link></p>
        </div>
      </div>
      <div className="login-right">
        <div className="decor-circle circle-one"></div><div className="decor-circle circle-two"></div><div className="decor-circle circle-three"></div>
        <div className="illustration-content">
          <div className="hero-icon">💰</div>
          <h2>Take Control<br />Of Your Finances</h2>
          <p>Track your income, manage your expenses,<br />and understand your spending better.</p>
          <div className="features-card">
            <div className="feature"><div className="feature-icon">✓</div><h3>Secure</h3><p>Your data is<br />securely stored</p></div>
            <div className="feature"><div className="feature-icon">◕</div><h3>Analyze</h3><p>Beautiful charts<br />and insights</p></div>
            <div className="feature"><div className="feature-icon">◎</div><h3>Achieve</h3><p>Reach your financial<br />goals faster</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;
