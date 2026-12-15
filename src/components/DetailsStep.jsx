import { Emoji } from './Emoji.jsx';
import { useState } from 'react';
import { EVENT_TYPES, COUNTRY_CODES } from '../data.js';
import { Check, Lock } from './Icons.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function DetailsStep({ form, update, onSubmit, saving = false, error = '' }) {
  const [touched, setTouched] = useState({});
  const touch = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const country = COUNTRY_CODES.find((c) => c.code === form.countryCode) || COUNTRY_CODES[0];
  const digits = form.phone.replace(/\D/g, '');
  const emailOk = EMAIL_RE.test(form.email.trim());
  const phoneOk = digits.length === country.digits;
  const canSubmit = Boolean(form.name.trim() && form.company.trim() && emailOk && phoneOk);

  const emailError = touched.email && form.email.length > 0 && !emailOk;
  const phoneError = touched.phone && form.phone.length > 0 && !phoneOk;

  const toggleType = (id) =>
    update({ picked: form.picked.includes(id) ? form.picked.filter((x) => x !== id) : [...form.picked, id] });

  const submit = (e) => {
    e.preventDefault();
    if (saving) return;
    if (canSubmit) onSubmit();
    else setTouched({ email: true, phone: true });
  };

  return (
    <form className="step compact fade" onSubmit={submit} noValidate>
      <span className="hero-icon"><Emoji e="✍️" size={36} /></span>
      <h2>Tell us about you</h2>
      <p className="lead">We’ll use this to set up your event workspace.</p>

      <div className="field-grid">
        <div className="field">
          <label htmlFor="name">
            Full name <span className="req">*</span>
          </label>
          <input
            id="name"
            className="input"
            autoComplete="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={(e) => update({ name: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="company">
            Company name <span className="req">*</span>
          </label>
          <input
            id="company"
            className="input"
            autoComplete="organization"
            placeholder="Enter your company name"
            value={form.company}
            onChange={(e) => update({ company: e.target.value })}
          />
        </div>
      </div>

      <div className="field-grid">
      <div className="field">
        <label htmlFor="email">
          Work email <span className="req">*</span>
        </label>
        <input
          id="email"
          type="email"
          className={`input ${emailError ? 'error' : ''}`}
          autoComplete="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={(e) => update({ email: e.target.value })}
          onBlur={touch('email')}
          aria-invalid={emailError}
          aria-describedby={emailError ? 'email-err' : undefined}
        />
        {emailError && (
          <span id="email-err" className="field-error">
            Enter a valid email, like name@company.com
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="phone">
          Phone number <span className="req">*</span>
        </label>
        <div className="phone-row">
          <select
            className="input country"
            aria-label="Country code"
            value={form.countryCode}
            onChange={(e) => update({ countryCode: e.target.value })}
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.code}
              </option>
            ))}
          </select>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            className={`input ${phoneError ? 'error' : ''}`}
            autoComplete="tel-national"
            placeholder={`${country.digits}-digit mobile number`}
            value={form.phone}
            onChange={(e) => update({ phone: e.target.value.replace(/[^\d\s]/g, '').slice(0, 14) })}
            onBlur={touch('phone')}
            aria-invalid={phoneError}
            aria-describedby={phoneError ? 'phone-err' : undefined}
          />
        </div>
        {phoneError && (
          <span id="phone-err" className="field-error">
            Phone number should be {country.digits} digits
          </span>
        )}
      </div>
      </div>

      <fieldset className="types">
        <legend>
          What kinds of events do you run? <span className="muted">Pick any</span>
        </legend>
        <div className="chips">
          {EVENT_TYPES.map((t) => {
            const on = form.picked.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                className={`chip ${on ? 'on' : ''}`}
                aria-pressed={on}
                onClick={() => toggleType(t.id)}
              >
                <Emoji e={t.emoji} size={18} />
                {t.label}
                {on && <Check size={16} width={2.5} />}
              </button>
            );
          })}
        </div>
        {form.picked.includes('other') && (
          <div className="field other fade">
            <label htmlFor="other" className="sr-only">What else do you run?</label>
            <input
              id="other"
              className="input"
              placeholder="What else do you run? e.g. Exhibitions"
              value={form.other}
              onChange={(e) => update({ other: e.target.value })}
            />
          </div>
        )}
      </fieldset>

      {error && <p className="auth-msg error" role="alert">{error}</p>}

      <div className="step-actions mt-form">
        <span className="hint with-icon">
          <Lock />
          {canSubmit ? 'Only used to set up your workspace' : 'Fill in the required fields to continue'}
        </span>
        <button type="submit" className="btn-primary" disabled={!canSubmit || saving}>
          {saving ? 'Saving…' : 'Create my workspace'}
        </button>
      </div>
    </form>
  );
}
