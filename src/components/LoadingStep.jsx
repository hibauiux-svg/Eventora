import { Check } from './Icons.jsx';

const RADIUS = 56;
const CIRC = 2 * Math.PI * RADIUS;

export default function LoadingStep({ progress, form, role, types }) {
  const company = form.company.trim() || 'your company';
  const firstName = form.name.trim().split(/\s+/)[0] || 'there';
  const names = types.map((t) => t.label);
  const typeText =
    names.length > 2 ? `${names.slice(0, 2).join(', ')} +${names.length - 2} more` : names.join(' and ');

  const steps = [
    { label: `Creating the ${company} workspace`, sub: 'Your private space for events, clients and files' },
    { label: 'Adding requirement checklists', sub: `Templates for ${typeText}` },
    { label: `Building your ${role.title.toLowerCase()} dashboard`, sub: 'Active events, pending approvals and overdue tasks' },
    { label: 'Preparing tasks, vendors and alerts', sub: 'So nothing has to live in a notebook again' },
  ];
  const activeIdx = Math.min(3, Math.floor(progress / 25));

  return (
    <section className="step fade" aria-live="polite">
      <div className="ring">
        <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
          <circle cx="66" cy="66" r={RADIUS} className="ring-track" />
          <circle
            cx="66"
            cy="66"
            r={RADIUS}
            className="ring-fill"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - progress / 100)}
          />
        </svg>
        <span className="ring-label">{progress}%</span>
      </div>

      <h2 className="mt-28">Setting up your workspace</h2>
      <p className="lead">
        Hang tight, {firstName}. We’re tailoring Eventora to the way {company} works.
      </p>

      <ol className="setup-list">
        {steps.map((s, i) => {
          const done = progress >= (i + 1) * 25;
          const active = !done && i === activeIdx;
          const state = done ? 'done' : active ? 'active' : 'pending';
          return (
            <li key={s.label} className={`setup-item ${state}`}>
              {done && (
                <span className="status status-done">
                  <Check />
                </span>
              )}
              {active && <span className="status status-active spin" />}
              {!done && !active && <span className="status status-pending" />}
              <span className="setup-text">
                <span className="setup-label">{s.label}</span>
                <span className="setup-sub">{s.sub}</span>
              </span>
              <span className="sr-only">{done ? 'Done' : active ? 'In progress' : 'Waiting'}</span>
            </li>
          );
        })}
      </ol>
      <p className="hint mt-24">This usually takes a few seconds. Please don’t close this tab.</p>
    </section>
  );
}
