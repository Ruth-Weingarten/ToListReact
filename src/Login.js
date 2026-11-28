import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import service from './service.js';
import './styles/base.css';
import './styles/auth.css';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await service.login(username, password);
      navigate("/todos");
    } catch {
      setError("שם משתמש או סיסמה שגויים");
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1 className="page-title">המשימות שלי</h1>
        <p className="page-lead">רשימת משימות אישית. מתחברים כדי לראות ולנהל את המשימות.</p>
      </header>
      <section className="sheet">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="field-label" htmlFor="login-username">שם משתמש</label>
            <input id="login-username" className="field-input" autoComplete="username"
                   value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="login-password">סיסמה</label>
            <input id="login-password" className="field-input" type="password" autoComplete="current-password"
                   value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button" type="submit">התחברות</button>
        </form>
      </section>
      <p className="auth-switch">
        <Link className="text-link" to="/register">אין לך חשבון? להרשמה</Link>
      </p>
    </main>
  );
}


export default Login;