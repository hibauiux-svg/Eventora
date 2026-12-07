import { useEffect, useMemo, useState } from 'react';
import { ROLES, EVENT_TYPES, DEMO_USER } from './data.js';
import LeftPanel from './components/LeftPanel.jsx';
import StepHeader from './components/StepHeader.jsx';
import RoleStep from './components/RoleStep.jsx';
import DetailsStep from './components/DetailsStep.jsx';
import LoadingStep from './components/LoadingStep.jsx';
import ReadyStep from './components/ReadyStep.jsx';
import Dashboard from './components/Dashboard.jsx';

const SCREENS = ['role', 'details', 'loading', 'ready', 'dashboard'];

// Optional URL params for reviewing a single screen:
//   ?screen=details | loading | ready | dashboard    &frozen=1 keeps the loading screen still
function readInitial() {
  const params = new URLSearchParams(window.location.search);
  const screen = SCREENS.includes(params.get('screen')) ? params.get('screen') : 'role';
  const frozen = params.get('frozen') === '1';
  const demo = screen === 'loading' || screen === 'ready' || screen === 'dashboard';
  return {
    screen,
    frozen,
    form: {
      role: screen === 'role' ? null : 'manager',
      name: demo ? DEMO_USER.name : '',
      company: demo ? DEMO_USER.company : '',
      email: demo ? DEMO_USER.email : '',
      countryCode: '+91',
      phone: demo ? DEMO_USER.phone : '',
      picked: demo ? DEMO_USER.picked : [],
      other: '',
    },
    progress: screen === 'ready' || screen === 'dashboard' ? 100 : screen === 'loading' && frozen ? 55 : 0,
  };
}

export default function App() {
  const initial = useMemo(readInitial, []);
  const [screen, setScreen] = useState(initial.screen);
  const [form, setForm] = useState(initial.form);
  const [progress, setProgress] = useState(initial.progress);

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));
  const role = ROLES.find((r) => r.id === form.role) || ROLES[1];

  const pickedTypes = EVENT_TYPES.filter((t) => form.picked.includes(t.id) && t.id !== 'other');
  if (form.picked.includes('other') && form.other.trim()) {
    pickedTypes.push({ id: 'other', emoji: '✨', label: form.other.trim() });
  }
  const typesForSetup = pickedTypes.length ? pickedTypes : [{ id: 'general', emoji: '📋', label: 'General events' }];

  // Drive the loading screen, then move to "ready".
  useEffect(() => {
    if (screen !== 'loading' || initial.frozen) return undefined;
    if (progress >= 100) {
      const t = setTimeout(() => setScreen('ready'), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setProgress((p) => Math.min(100, p + 1)), 50);
    return () => clearTimeout(t);
  }, [screen, progress, initial.frozen]);

  const startSetup = () => {
    setProgress(0);
    setScreen('loading');
  };

  if (screen === 'dashboard') return <Dashboard form={form} role={role} />;

  return (
    <div className="shell">
      <LeftPanel screen={screen} role={role} />

      <main className="main">
        <div className="main-inner">
          <StepHeader screen={screen} onBack={() => setScreen('role')} />

          {screen === 'role' && (
            <RoleStep value={form.role} onChange={(id) => update({ role: id })} onContinue={() => setScreen('details')} />
          )}
          {screen === 'details' && <DetailsStep form={form} update={update} onSubmit={startSetup} />}
          {screen === 'loading' && (
            <LoadingStep progress={progress} form={form} role={role} types={typesForSetup} />
          )}
          {screen === 'ready' && (
            <ReadyStep form={form} role={role} types={typesForSetup} onDashboard={() => setScreen('dashboard')} />
          )}
        </div>
      </main>
    </div>
  );
}
