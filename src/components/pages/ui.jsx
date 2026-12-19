import { photoFor } from '../../avatars.js';
import { useEffect } from 'react';
import { Emoji } from '../Emoji.jsx';

export const Pill = ({ kind = 'info', children }) => <span className={`pill pill-${kind}`}>{children}</span>;

export function PageHead({ title, sub, children, crumb }) {
  return (
    <div className="pg-head">
      <div>
        {crumb}
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children && <div className="pg-actions">{children}</div>}
    </div>
  );
}

export function Tabs({ items, value, onChange, small }) {
  return (
    <div className={`tabs${small ? ' sm' : ''}`} role="tablist">
      {items.map(([id, label, n, icon]) => (
        <button key={id} type="button" role="tab" aria-selected={value === id} className={value === id ? 'on' : ''} onClick={() => onChange(id)}>
          {icon && <Emoji e={icon} size={14} />}{label}{n !== undefined && <b>{n}</b>}
        </button>
      ))}
    </div>
  );
}

const TONES = ['blue', 'peach', 'mint', 'lilac', 'lemon', 'rose'];
export function Avatar({ name, photo, size = 34 }) {
  photo = photo || photoFor(name);
  const tone = TONES[name.charCodeAt(0) % TONES.length];
  const st = { width: size, height: size, fontSize: Math.round(size * 0.4) };
  return photo ? <img className="av" src={photo} alt="" style={st} /> : <span className={`av av-${tone}`} style={st}>{name[0]}</span>;
}

export const Ico = ({ e, tone = 'blue', size = 40 }) => (
  <span className={`ico ico-${tone}`} style={{ width: size, height: size, borderRadius: size * 0.28 }}><Emoji e={e} size={Math.round(size * 0.5)} /></span>
);

export const Bar = ({ pct, tone, h = 6 }) => (
  <span className="bar" style={{ height: h }}><i className={tone ? `t-${tone}` : ''} style={{ width: `${Math.max(pct, 0)}%` }} /></span>
);

export function Card({ title, sub, link, onLink, className = '', children, head }) {
  return (
    <section className={`pg-card ${className}`}>
      {(title || head) && (
        <div className="pg-card-head">
          <div>{title && <h2>{title}</h2>}{sub && <small>{sub}</small>}</div>
          {head}
          {link && <button type="button" className="link" onClick={onLink}>{link}</button>}
        </div>
      )}
      {children}
    </section>
  );
}

// size: sm 480 · md 520 · lg 560 (Figma final). spread: footer buttons at both ends.
export function Modal({ title, sub, onClose, children, footer, size = 'sm', spread }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="modal-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal modal-${size}${spread ? ' spread' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <div><h2>{title}</h2>{sub && <small>{sub}</small>}</div>
          <button type="button" className="x" aria-label="Close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return <label className="fld"><span>{label}</span>{children}</label>;
}

export function Toggle({ on, onChange, label }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={`tog${on ? ' on' : ''}`} onClick={() => onChange(!on)}><i /></button>;
}

export const Search = ({ value, onChange, placeholder }) => (
  <label className="pg-search">
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M17.5 17.5l-3.62-3.62M15.83 9.17a6.67 6.67 0 1 1-13.33 0 6.67 6.67 0 0 1 13.33 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
  </label>
);
