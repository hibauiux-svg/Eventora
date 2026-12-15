import { useEffect, useMemo, useRef, useState } from 'react';
import { ROLES, EVENT_TYPES, DEMO_USER } from './data.js';
import LeftPanel from './components/LeftPanel.jsx';
import StepHeader from './components/StepHeader.jsx';
import RoleStep from './components/RoleStep.jsx';
import DetailsStep from './components/DetailsStep.jsx';
import LoadingStep from './components/LoadingStep.jsx';
import ReadyStep from './components/ReadyStep.jsx';
import Dashboard from './components/Dashboard.jsx';
import AuthStep from './components/AuthStep.jsx';
import Landing from './components/Landing.jsx';
import { setFit } from './fit.js';
import { supabase, profileToForm, formToProfile } from './supabase.js';

const EMPTY_FORM = { role: null, name: '', company: '', email: '', countryCode: '+91', phone: '', picked: [], other: '' };
const SCREENS = ['landing', 'role', 'details', 'loading', 'ready', 'dashboard'];

// Optional URL params for reviewing a single screen:
//   ?screen=landing | details | loading | ready | dashboard    &frozen=1 keeps the loading screen still
//   ?screen=dashboard&page=events | event | enquiries | team | vendors | reports | withdraws | payments | settings
function readInitial() {
  const params = new URLSearchParams(window.location.search);
  const review = SCREENS.includes(params.get('screen'));
  // Real visitors land on the marketing page first; ?screen=… previews skip it.
  // Coming back from Google / an email link carries auth tokens: carry on into the app.
  const authReturn = /access_token=|error_description=/.test(window.location.hash) || params.has('code');
  const screen = review ? params.get('screen') : supabase && authReturn ? 'boot' : 'landing';
  const frozen = params.get('frozen') === '1';
  const demo = screen === 'loading' || screen === 'ready' || screen === 'dashboard';
  return {
    screen,
    review,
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

  // ----- Login / session -----
  const [user, setUser] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const handledUser = useRef(null);
  const nextScreen = useRef(null); // where "Get started" leads once we know who is signed in
  const goTo = (next) => {
    nextScreen.current = next;
    setScreen((s) => (s === 'landing' ? s : next)); // stay on the landing page until they click
  };

  useEffect(() => {
    if (initial.review || !supabase) return undefined;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user || null;
      if (handledUser.current === (u?.id || 'none')) return; // ignore token refreshes etc.
      handledUser.current = u?.id || 'none';
      setUser(u);
      if (!u) {
        setForm(EMPTY_FORM);
        goTo('auth');
        return;
      }
      // Run outside the auth callback (Supabase recommends not awaiting inside it).
      setTimeout(async () => {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', u.id).maybeSingle();
        if (profile?.onboarding_completed) {
          setForm(profileToForm(profile, u.email));
          goTo('dashboard');
        } else {
          setForm({ ...EMPTY_FORM, email: u.email || '', name: u.user_metadata?.full_name || u.user_metadata?.name || '' });
          goTo('role');
        }
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, [initial.review]);

  const startSetup = async () => {
    if (user && supabase) {
      setSaving(true);
      setSaveError('');
      const { error } = await supabase.from('profiles').upsert({ id: user.id, ...formToProfile(form) });
      setSaving(false);
      if (error) {
        setSaveError('Couldn’t save your details. Please check your internet and try again.');
        return;
      }
    }
    setProgress(0);
    setScreen('loading');
  };

  const logout = async () => {
    if (supabase && user) await supabase.auth.signOut();
    else setScreen('landing');
  };

  // The landing page scrolls like a normal website; the app screens fit the window.
  useEffect(() => {
    setFit(screen !== 'landing');
    if (screen === 'landing') window.scrollTo(0, 0);
  }, [screen]);

  const start = () => setScreen(nextScreen.current || (supabase ? 'auth' : 'role'));
  const login = () => setScreen(user ? nextScreen.current || 'dashboard' : supabase ? 'auth' : 'role');

  if (screen === 'boot') return <div className="boot" aria-busy="true" />;
  const saveProfile = async (patch) => {
    const next = { ...form, ...patch };
    setForm(next);
    if (user && supabase) await supabase.from('profiles').upsert({ id: user.id, ...formToProfile(next) });
  };

  if (screen === 'landing') return <Landing onStart={start} onLogin={login} loggedIn={!!user} />;
  if (screen === 'dashboard') return <Dashboard form={form} role={role} onLogout={user ? logout : null} onProfile={saveProfile} />;

  return (
    <div className="shell">
      <LeftPanel screen={screen} role={role} onHome={() => setScreen('landing')} />

      <main className="main">
        <div className="main-inner">
          {screen !== 'auth' && <StepHeader screen={screen} onBack={() => setScreen('role')} />}
          {screen === 'auth' && <AuthStep />}

          {screen === 'role' && (
            <RoleStep value={form.role} onChange={(id) => update({ role: id })} onContinue={() => setScreen('details')} />
          )}
          {screen === 'details' && (
            <DetailsStep form={form} update={update} onSubmit={startSetup} saving={saving} error={saveError} />
          )}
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
