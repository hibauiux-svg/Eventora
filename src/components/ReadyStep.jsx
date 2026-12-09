import { ArrowRight, ChevronRight } from './Icons.jsx';
import { Emoji } from './Emoji.jsx';

const NEXT_STEPS = [
  { emoji: '📋', tint: 'tint-yellow', title: 'Add your first enquiry', sub: 'Capture client requirements with a ready checklist' },
  { emoji: '👥', tint: 'tint-blue', title: 'Invite your team', sub: 'Add assignees so you can hand out tasks' },
  { emoji: '🏪', tint: 'tint-green', title: 'Add your vendors', sub: 'Keep caterers, decor and sound teams in one directory' },
];

export default function ReadyStep({ form, role, types, onDashboard }) {
  const company = form.company.trim() || 'your company';
  const firstName = form.name.trim().split(/\s+/)[0] || 'there';

  return (
    <section className="step fade">
      <span className="hero-icon tint-green"><Emoji e="🎉" size={36} /></span>
      <h2>You’re all set, {firstName}!</h2>
      <p className="lead">The {company} workspace is ready. Here’s what we set up for you.</p>

      <div className="summary">
        <div className="summary-col">
          <span className="summary-label">Your role</span>
          <span className="summary-value">
            <Emoji e={role.emoji} size={22} /> {role.title}
          </span>
        </div>
        <div className="summary-col">
          <span className="summary-label">Checklist templates added</span>
          <span className="tag-list">
            {types.map((t) => (
              <span key={t.id} className="tag">
                <Emoji e={t.emoji} size={15} /> {t.label}
              </span>
            ))}
          </span>
        </div>
      </div>

      <h3 className="subhead">Suggested first steps</h3>
      <div className="next-list">
        {NEXT_STEPS.map((n) => (
          <a key={n.title} href="#" className="next-item" onClick={(e) => e.preventDefault()}>
            <span className={`next-icon ${n.tint}`} aria-hidden="true">
              <Emoji e={n.emoji} size={26} />
            </span>
            <span className="next-text">
              <span className="next-title">{n.title}</span>
              <span className="next-sub">{n.sub}</span>
            </span>
            <ChevronRight />
          </a>
        ))}
      </div>

      <div className="step-actions end">
        <button type="button" className="btn-primary" onClick={onDashboard}>
          Go to dashboard
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
