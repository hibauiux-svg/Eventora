import { ROLES } from '../data.js';
import { Check } from './Icons.jsx';
import { Emoji } from './Emoji.jsx';

export default function RoleStep({ value, onChange, onContinue }) {
  return (
    <section className="step fade">
      <span className="hero-icon"><Emoji e="👋" size={36} /></span>
      <h2>What’s your role in the team?</h2>
      <p className="lead">Choose the one that fits best. We’ll set up your dashboard around it.</p>

      <div className="role-list" role="radiogroup" aria-label="Your role">
        {ROLES.map((r) => {
          const selected = value === r.id;
          return (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`role-card ${selected ? 'selected' : ''}`}
              onClick={() => onChange(r.id)}
            >
              <span className="role-icon" aria-hidden="true">
                <Emoji e={r.emoji} size={34} />
              </span>
              <span className="role-text">
                <span className="role-title">{r.title}</span>
                <span className="role-desc">{r.desc}</span>
              </span>
              <span className={`radio ${selected ? 'on' : ''}`}>{selected && <Check />}</span>
            </button>
          );
        })}
      </div>

      <div className="step-actions">
        <span className="hint">Not sure? Your admin can change roles later.</span>
        <button type="button" className="btn-primary" disabled={!value} onClick={onContinue}>
          Continue
        </button>
      </div>
    </section>
  );
}
