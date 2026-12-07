export const ROLES = [
  { id: 'owner', emoji: '👑', title: 'Owner / CEO', greet: 'Owner', desc: 'Oversee strategy, budgets and company-wide events' },
  { id: 'manager', emoji: '🎯', title: 'Event manager', greet: 'Event Manager', desc: 'Plan and run events from brief to wrap-up' },
  { id: 'member', emoji: '✅', title: 'Team member', greet: 'Team Member', desc: 'Complete tasks assigned to you' },
];

export const EVENT_TYPES = [
  { id: 'conf', emoji: '🎤', label: 'Conferences' },
  { id: 'wed', emoji: '💍', label: 'Weddings' },
  { id: 'concert', emoji: '🎸', label: 'Concerts' },
  { id: 'offsite', emoji: '🏢', label: 'Corporate offsites' },
  { id: 'fest', emoji: '🎪', label: 'Festivals' },
  { id: 'workshop', emoji: '🛠️', label: 'Workshops' },
  { id: 'party', emoji: '🎂', label: 'Private parties' },
  { id: 'other', emoji: '＋', label: 'Something else' },
];

export const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', digits: 10 },
  { code: '+971', flag: '🇦🇪', digits: 9 },
  { code: '+44', flag: '🇬🇧', digits: 10 },
  { code: '+1', flag: '🇺🇸', digits: 10 },
];

export const LEFT_COPY = {
  auth: {
    badge: 'Free to start',
    title: 'Welcome to Eventora 🎉',
    body: 'Plan, coordinate and deliver every event from one workspace. Create your account to get started.',
  },
  role: {
    badge: '2 quick steps',
    title: 'Welcome to Eventora 🎉',
    body: 'Plan, coordinate and deliver every event from one workspace. Two quick steps and you’re set up.',
  },
  details: {
    badge: 'Almost there',
    title: (role) => `Welcome, ${role.greet} ${role.emoji}`,
    body: 'Let’s get to know you. Then we’ll set up everything you need to plan, run and track your events.',
  },
  loading: {
    badge: 'Setting up',
    title: 'Getting things ready 🎈',
    body: 'We’re bringing your enquiries, events, vendors and approvals into one place.',
  },
  ready: {
    badge: 'All done',
    title: 'Let’s run great events 🚀',
    body: 'No more notebooks, scattered sheets or chasing calls. Everything for your events now lives here.',
  },
};

// Which illustration cards show on each screen, and where.
export const CARD_LAYOUT = {
  role: { launch: 'pos-a', fest: 'pos-b' },
  details: { fest: 'pos-c', offsite: 'pos-d' },
  loading: { launch: 'pos-a', offsite: 'pos-d' },
  ready: { offsite: 'pos-c', fest: 'pos-b' },
};

export const DEMO_USER = {
  role: 'manager',
  name: 'Arjun Menon',
  company: 'Starlight Events',
  email: 'arjun@starlightevents.in',
  phone: '9876543210',
  picked: ['conf', 'wed', 'offsite'],
};
