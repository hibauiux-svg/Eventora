import { LEFT_COPY, CARD_LAYOUT } from '../data.js';
import { Check, Sparkle } from './Icons.jsx';

function LaunchCard({ pos }) {
  return (
    <div className={`illus-card float-a ${pos}`}>
      <div className="illus-head">
        <span className="illus-icon">🚀</span>
        <div>
          <div className="illus-title">Product launch</div>
          <div className="illus-sub">Thu, 14 Mar · 320 guests</div>
        </div>
      </div>
      <div className="illus-row">
        <div className="avatars">
          <span className="av av-purple">AK</span>
          <span className="av av-green">RJ</span>
          <span className="av av-yellow">SM</span>
        </div>
        <span className="illus-sub">+12</span>
      </div>
      <div className="illus-row small">
        <span>Run-of-show</span>
        <strong>80%</strong>
      </div>
      <div className="bar">
        <div className="bar-fill" style={{ width: '80%' }} />
      </div>
    </div>
  );
}

function FestCard({ pos }) {
  return (
    <div className={`illus-card float-b ${pos}`}>
      <div className="illus-head">
        <span className="illus-icon">🎤</span>
        <div>
          <div className="illus-title">Summer music fest</div>
          <div className="illus-sub">3 stages · 48 vendors</div>
        </div>
      </div>
      <div className="pills">
        <span className="pill pill-green">
          <span className="dot" />
          On track
        </span>
        <span className="pill pill-purple">Day 2</span>
      </div>
    </div>
  );
}

function OffsiteCard({ pos }) {
  const items = [
    { label: 'Venue booked', done: true },
    { label: 'Flights for 24', done: true },
    { label: 'Day-2 agenda', done: false },
  ];
  return (
    <div className={`illus-card float-c ${pos}`}>
      <div className="illus-head">
        <span className="illus-icon">🏝️</span>
        <div>
          <div className="illus-title">Team offsite</div>
          <div className="illus-sub">Goa · 3 days</div>
        </div>
      </div>
      <ul className="mini-checklist">
        {items.map((it) => (
          <li key={it.label} className={it.done ? 'done' : ''}>
            {it.done ? (
              <span className="mini-box checked">
                <Check size={11} width={3.5} />
              </span>
            ) : (
              <span className="mini-box" />
            )}
            {it.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LeftPanel({ screen, role }) {
  const copy = LEFT_COPY[screen];
  const title = typeof copy.title === 'function' ? copy.title(role) : copy.title;
  const layout = CARD_LAYOUT[screen];

  return (
    <aside className="left">
      <div className="logo">Eventora</div>

      <div className="left-copy fade" key={screen}>
        <span className="badge">
          <Sparkle />
          {copy.badge}
        </span>
        <h1>{title}</h1>
        <p>{copy.body}</p>
      </div>

      <div className="illus" aria-hidden="true">
        <span className="deco deco-dot-yellow" />
        <span className="deco deco-pill-orange" />
        <span className="deco deco-dot-green" />
        <span className="deco deco-pill-blue" />
        <span className="deco-badge deco-balloon">🎈</span>
        <span className="deco-badge deco-calendar">📅</span>
        {layout.launch && <LaunchCard pos={layout.launch} />}
        {layout.fest && <FestCard pos={layout.fest} />}
        {layout.offsite && <OffsiteCard pos={layout.offsite} />}
      </div>

      <p className="left-foot">Takes about a minute. You can change these later in settings.</p>
    </aside>
  );
}
