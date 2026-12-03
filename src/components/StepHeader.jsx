import { ArrowLeft } from './Icons.jsx';

const LABELS = {
  role: 'Step 1 of 2 · Your role',
  details: 'Step 2 of 2 · About you',
  loading: 'Setting up your workspace',
  ready: 'Workspace ready',
};

export default function StepHeader({ screen, onBack }) {
  const step = screen === 'role' ? 1 : 2;
  return (
    <header className="step-header">
      <div className="step-top">
        {screen === 'details' ? (
          <button type="button" className="back" onClick={onBack}>
            <ArrowLeft />
            Back
          </button>
        ) : (
          <span />
        )}
        <span className="step-label">{LABELS[screen]}</span>
      </div>
      <div
        className="progress"
        role="progressbar"
        aria-label="Onboarding progress"
        aria-valuemin={0}
        aria-valuemax={2}
        aria-valuenow={step}
      >
        <span className="seg on" />
        <span className={`seg ${step === 2 ? 'on' : ''}`} />
      </div>
    </header>
  );
}
