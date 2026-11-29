import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setFormData((previous) => ({ ...previous, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.password || !formData.confirmPassword) {
      setError("Please fill in all fields."); return;
    }
    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters."); return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match."); return;
    }
    setSubmitting(true);
    try {
      await register({ fullName: formData.fullName.trim(), email: formData.email.trim(), password: formData.password });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="signup-page">
      <header className="signup-header">
        <div className="signup-logo">Expense Tracker</div>
        <div className="signup-nav"><Link to="/login" className="nav-login">Login</Link></div>
      </header>
      <main className="signup-main">
        <div className="signup-card">
          <div className="signup-user-icon">♟</div>
          <h1>Create Your Account</h1>
          <p className="signup-description">Join Expense Tracker and take control of your finances</p>
          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="signup-field"><label>Full Name</label><div className="input-wrapper"><div className="input-icon">♙</div><input type="text" name="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={handleChange} required autoComplete="name" /></div></div>
            <div className="signup-field"><label>Email Address</label><div className="input-wrapper"><div className="input-icon">✉</div><input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required autoComplete="email" /></div></div>
            <div className="signup-field"><label>Password</label><div className="input-wrapper"><div className="input-icon">🔒</div><input type="password" name="password" placeholder="Create a password (8+ characters)" value={formData.password} onChange={handleChange} required minLength={8} autoComplete="new-password" /></div></div>
            <div className="signup-field"><label>Confirm Password</label><div className="input-wrapper"><div className="input-icon">🔒</div><input type="password" name="confirmPassword" placeholder="Confirm your password" value={formData.confirmPassword} onChange={handleChange} required autoComplete="new-password" /></div></div>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button type="submit" className="create-account-button" disabled={submitting}>{submitting ? "CREATING ACCOUNT..." : "Create Account"}</button>
          </form>
          <div className="signup-divider"><span></span><p>OR</p><span></span></div>
          <p className="already-account">Already have an account? <Link to="/login">Login</Link></p>
        </div>
        <p className="signup-footer">© 2025 Expense Tracker. All rights reserved.</p>
      </main>
      <div className="decor decor-top-left"></div><div className="decor decor-bottom-right"></div>
      <div className="decor-dot dot-one"></div><div className="decor-dot dot-two"></div><div className="decor-dot dot-three"></div>
      <div className="motivation motivation-left"><span>Small</span><span>Steps</span><span>Big Results</span></div>
      <div className="motivation motivation-right"><span>Track</span><span>Plan</span><span>Save</span><span>Achieve</span></div>
    </div>
  );
}
export default Signup;
