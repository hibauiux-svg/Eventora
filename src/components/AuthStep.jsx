import { Emoji } from './Emoji.jsx';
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
  const [googleBusy, setGoogleBusy] = useState(false);

  const isSignup = mode === 'signup';
  const emailOk = EMAIL_RE.test(email.trim());
  const passOk = password.length >= 6;
  const canSubmit = emailOk && passOk && !busy;

  const switchMode = () => {
    setMode(isSignup ? 'login' : 'signup');
    setError('');
    setNotice('');
  };

  const google = async () => {
    if (!supabase) {
      setError('Login is not set up yet (missing Supabase keys).');
      return;
    }
    setError('');
    setNotice('');
    setGoogleBusy(true);
    // Leaves the page for Google, then comes back here already signed in.
    const { error: err } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (err) {
      setGoogleBusy(false);
      setError(friendly(err.message));
    }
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
      <span className="hero-icon"><Emoji e={isSignup ? '🎉' : '👋'} size={36} /></span>
      <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
      <p className="lead">
        {isSignup ? 'Start managing your events in a few minutes.' : 'Log in to continue to your workspace.'}
      </p>

      <button type="button" className="google-btn" onClick={google} disabled={googleBusy}>
        <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
        {googleBusy ? 'Opening Google…' : 'Continue with Google'}
      </button>
      <div className="or-line"><span>or use email</span></div>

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
