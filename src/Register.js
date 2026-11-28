import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import service from './service.js';
import './styles/base.css';
import './styles/auth.css';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setError('יש להזין שם משתמש');
      return;
    }

    if (password !== confirmPassword) {
      setError('הסיסמאות אינן תואמות');
      return;
    }

    setIsSubmitting(true);

    try {
      await service.register(trimmedUsername, password);
      navigate('/login');
    } catch {
      setError('ההרשמה נכשלה. נסי שוב.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1 className="page-title">המשימות שלי</h1>
        <p className="page-lead">פותחים חשבון כדי לשמור רשימת משימות אישית.</p>
      </header>
      <section className="sheet">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="field-label" htmlFor="register-username">שם משתמש</label>
            <input
              id="register-username"
              className="field-input"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="register-password">סיסמה</label>
            <input
              id="register-password"
              className="field-input"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="register-confirm-password">אימות סיסמה</label>
            <input
              id="register-confirm-password"
              className="field-input"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'נרשמת...' : 'הרשמה'}
          </button>
        </form>
      </section>
      <p className="auth-switch">
        <Link className="text-link" to="/login">כבר יש לך חשבון? להתחברות</Link>
      </p>
    </main>
  );
}


export default Register;