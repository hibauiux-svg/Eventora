import { useState } from 'react';
import { supabase } from '../supabase.js';
import './auth.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function friendly(msg = '') {
  const m = msg.toLowerCase();
  if (m.includes('invalid login')) return 'Email or password is wrong. Please try again.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'This email already has an account. Log in instead.';
  if (m.includes('email not confirmed')) return 'Please confirm your email first. Check your inbox for the link.';
  if (m.includes('rate limit')) return 'Too many attempts. Please wait a minute and try again.';
  if (m.includes('failed to fetch') || m.includes('network')) return 'Can’t reach the server. Check your internet and try again.';
  return msg || 'Something went wrong. Please try again.';
}

export default function AuthStep() {
  const [mode, setMode] = useState('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [touched, setTouched] = useState(false);

  const isSignup = mode === 'signup';
  const emailOk = EMAIL_RE.test(email.trim());
  const passOk = password.length >= 6;
  const canSubmit = emailOk && passOk && !busy;

  const switchMode = () => {
    setMode(isSignup ? 'login' : 'signup');
    setError('');
    setNotice('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!emailOk || !passOk || busy) return;
    if (!supabase) {
      setError('Login is not set up yet (missing Supabase keys).');
      return;
    }
    setBusy(true);
    setError('');
    setNotice('');
    const creds = { email: email.trim(), password };
    const { data, error: err } = isSignup
      ? await supabase.auth.signUp({ ...creds, options: { emailRedirectTo: window.location.origin } })
      : await supabase.auth.signInWithPassword(creds);
    setBusy(false);
    if (err) {
      setError(friendly(err.message));
      return;
    }
    // Sign-up with "Confirm email" turned on returns no session until the link is clicked.
    if (isSignup && !data.session) {
      setNotice(`We sent a confirmation link to ${creds.email}. Open it, then log in here.`);
      setMode('login');
      setPassword('');
    }
    // Otherwise App picks up the new session and moves on.
  };

  return (
    <form className="step fade auth" onSubmit={submit} noValidate>
      <span className="hero-icon">{isSignup ? '🎉' : '👋'}</span>
      <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
      <p className="lead">
        {isSignup ? 'Start managing your events in a few minutes.' : 'Log in to continue to your workspace.'}
      </p>

      <div className="field">
        <label htmlFor="auth-email">Work email</label>
        <input
          id="auth-email"
          type="email"
          className={`input ${touched && !emailOk ? 'error' : ''}`}
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {touched && !emailOk && <span className="field-error">Enter a valid email, like name@company.com</span>}
      </div>

      <div className="field">
        <label htmlFor="auth-pass">Password</label>
        <input
          id="auth-pass"
          type="password"
          className={`input ${touched && !passOk ? 'error' : ''}`}
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          placeholder={isSignup ? 'At least 6 characters' : 'Your password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {touched && !passOk && <span className="field-error">Password needs at least 6 characters</span>}
      </div>

      {error && <p className="auth-msg error" role="alert">{error}</p>}
      {notice && <p className="auth-msg ok" role="status">{notice}</p>}

      <div className="step-actions">
        <span className="hint">
          {isSignup ? 'Already have an account?' : 'New to Eventora?'}{' '}
          <button type="button" className="link-btn" onClick={switchMode}>
            {isSignup ? 'Log in' : 'Create account'}
          </button>
        </span>
        <button type="submit" className="btn-primary" disabled={!canSubmit && touched}>
          {busy ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}
        </button>
      </div>
    </form>
  );
}
