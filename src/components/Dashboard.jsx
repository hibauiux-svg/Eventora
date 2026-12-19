import { useMemo, useRef, useState } from 'react';
import { photoFor } from '../avatars.js';
import './dashboard.css';
import { Emoji, EmojiText } from './Emoji.jsx';
import { getFit } from '../fit.js';
import { DashboardIc, EventsIc, TeamIc, ReportsIc, WithdrawsIc, PaymentIc, SearchIc, PlusIc, BellIc, EnquiriesIc, VendorsIc } from './DashIcons.jsx';
import './pages/pages.css';
import { EventsPage, EventDetailsPage, NewEventModal } from './pages/Events.jsx';
import EnquiriesPage from './pages/Enquiries.jsx';
import { TeamPage, VendorsPage, ReportsPage } from './pages/Manage.jsx';
import { WithdrawsPage, PaymentsPage } from './pages/Finance.jsx';
import { SettingsPage, NotificationsPanel } from './pages/Settings.jsx';
import { Modal } from './pages/ui.jsx';
import { ALL_EVENTS, ENQUIRIES, MEMBERS, VENDORS, PAYMENTS, WITHDRAWALS, NOTIFICATIONS } from '../appData.js';

const EVENTS = [
  { id: 'emma', name: 'Emma’s & Ben’s Wedding', when: 'Sat 12 Nov · 9:00 AM · Calicut', inDays: 3, progress: 90, cover: 'cover-gold', img: '/covers/emma.webp',
    checks: [['Venue', 1], ['Catering', 1], ['Decor', 1], ['Guests', 0]] },
  { id: 'amala', name: 'Amala’s Birthday Party', when: 'Mon 14 Nov · 7:00 PM · Calicut', inDays: 5, progress: 45, cover: 'cover-blue', img: '/covers/amala.webp',
    checks: [['Venue', 1], ['Catering', 1], ['Decor', 0], ['Guests', 0]] },
  { id: 'tech', name: 'Tech innovation seminar', when: 'Sat 20 Nov · 10:00 AM · Calicut', inDays: 11, progress: 10, cover: 'cover-slate', img: '/covers/tech.webp',
    checks: [['Venue', 1], ['Guests', 0], ['Decor', 0], ['Catering', 0]] },
  { id: 'akash', name: 'Akash & Reena Wedding', when: 'Sun 4 Dec · 9:00 AM · Calicut', inDays: 15, progress: 0, cover: 'cover-sky', img: '/covers/akash.webp',
    checks: [['Venue', 1], ['Catering', 0], ['Decor', 0], ['Guests', 0]] },
];

const TEAM = [
  { id: 'fz', ini: 'FZ', name: 'Fazil', area: 'Vendors', load: 0, tone: 'green' },
  { id: 'sm', ini: 'SM', name: 'Sneha M.', area: 'Logistics', load: 2, tone: 'blue' },
  { id: 'ak', ini: 'AK', name: 'Anjali K.', area: 'Decor', load: 4, tone: 'amber' },
  { id: 'rn', ini: 'RN', name: 'Rohit N.', area: 'Guests', load: 6, tone: 'red' },
];

const TASKS = {
  emma: [
    { id: 1, icon: '🔊', tone: 'red', name: 'Book replacement sound vendor', meta: 'Vendors · Due today', urgent: true, who: null },
    { id: 2, icon: '🌸', tone: 'amber', name: 'Finalise stage decor layout', meta: 'Decor · Due 10 Nov', who: 'ak' },
    { id: 3, icon: '🍽️', tone: 'green', name: 'Confirm menu tasting with caterer', meta: 'Catering · Due 10 Nov', who: null },
    { id: 4, icon: '📋', tone: 'purple', name: 'Follow up guest RSVPs (120 pending)', meta: 'Guests · Due 11 Nov', who: null },
    { id: 5, icon: '🚐', tone: 'blue', name: 'Arrange guest transport from airport', meta: 'Logistics · Due 11 Nov', who: 'sm' },
  ],
  amala: [
    { id: 6, icon: '🎂', tone: 'amber', name: 'Order 3-tier cake', meta: 'Catering · Due 12 Nov', who: null },
    { id: 7, icon: '🎈', tone: 'blue', name: 'Balloon arch set-up', meta: 'Decor · Due 14 Nov', who: 'ak' },
  ],
  tech: [
    { id: 8, icon: '📽️', tone: 'purple', name: 'Book projector and LED wall', meta: 'Vendors · Due 15 Nov', who: null },
    { id: 9, icon: '🪪', tone: 'green', name: 'Print speaker badges', meta: 'Guests · Due 18 Nov', who: null },
  ],
  akash: [{ id: 10, icon: '🏖️', tone: 'blue', name: 'Shortlist beach venues', meta: 'Venue · Due 20 Nov', who: null }],
};

const ATTENTION = [
  { id: 'a1', kind: 'urgent', tags: [['Urgent', 'solid-red'], ['CEO notified', 'outline-red']], time: '20 min ago',
    title: 'Sound vendor cancelled', meta: 'Emma’s & Ben’s Wedding · Sat 12 Nov · 9:00 AM · Calicut',
    actions: [['Find replacement', 'primary', 'Opening vendor directory…']] },
  { id: 'a2', kind: 'ceo', tags: [['Message from CEO', 'purple']], time: '1 h ago', from: ['RK', 'Rahul Krishnan · CEO', 'purple'],
    body: '“Please share the final budget for Amala’s party before Friday. Client wants to add 40 guests.”',
    meta: 'Amala’s Birthday Party · Mon 14 Nov', actions: [['Reply', 'primary', 'reply'], ['Mark done', 'secondary', 'done']] },
  { id: 'a3', kind: 'help', tags: [['Help requested', 'amber'], ['Needs CEO approval', 'outline-amber']], time: '2 h ago', from: ['AK', 'Anjali K. · Decor lead', 'amber'],
    title: 'Extra stage needed – budget goes over by ₹45,000', meta: 'Tech innovation seminar · Sat 20 Nov',
    actions: [['Discuss with CEO', 'primary', 'Sent to Rahul (CEO) for discussion'], ['Open chat', 'secondary', 'Opening chat with Anjali…']] },
];

const CheckIc = () => (
  <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const AlertIc = () => (
  <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M6 3.6v2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><circle cx="6" cy="8.3" r=".75" fill="currentColor" /></svg>
);

const FILTERS = [['all', 'All'], ['urgent', 'Urgent'], ['ceo', 'CEO'], ['help', 'Help requests']];
function Av({ p, sm }) {
  const cls = `d-av${sm ? ' sm' : ''} tone-${p.tone}`;
  const photo = p.photo || photoFor(p.name);
  return photo ? <img className={`${cls} d-av-photo`} src={photo} alt="" /> : <span className={cls}>{p.ini}</span>;
}

const NAV = [
  ['Manage', [['events', EventsIc, 'Events'], ['enquiries', EnquiriesIc, 'Enquiries'], ['team', TeamIc, 'Team'], ['vendors', VendorsIc, 'Vendors'], ['reports', ReportsIc, 'Reports & Analytics']]],
  ['Finance', [['withdraws', WithdrawsIc, 'Withdraws'], ['payments', PaymentIc, 'Payment Confirmation']]],
];
const PAGES = ['dashboard', 'events', 'event', 'enquiries', 'team', 'vendors', 'reports', 'withdraws', 'payments', 'settings'];

function initialPage() {
  const p = new URLSearchParams(window.location.search).get('page');
  return PAGES.includes(p) ? { id: p, event: 'emma' } : { id: 'dashboard' };
}

export default function Dashboard({ form, role, onLogout, onProfile }) {
  const firstName = form.name.trim().split(/\s+/)[0] || 'Gopika';
  const [toast, setToast] = useState('');
  const timer = useRef();
  const say = (msg) => { setToast(msg); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(''), 2600); };

  // ----- Pages & shared data -----
  const [page, setPage] = useState(initialPage);
  const mainRef = useRef();
  const go = (id, opts = {}) => { setPage({ id, ...opts }); setNotifOpen(false); if (mainRef.current) mainRef.current.scrollTop = 0; };
  const [events, setEvents] = useState(ALL_EVENTS);
  const [enquiries, setEnquiries] = useState(ENQUIRIES);
  const [members, setMembers] = useState(MEMBERS);
  const [vendors, setVendors] = useState(VENDORS);
  const [payments, setPayments] = useState(PAYMENTS);
  const [withdrawals, setWithdrawals] = useState(WITHDRAWALS);
  const [balance, setBalance] = useState(342500);
  const [notifs, setNotifs] = useState(NOTIFICATIONS);
  const [notifOpen, setNotifOpen] = useState(false);
  const [newOpen, setNewOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const unread = notifs.filter((n) => n.unread).length;
  const openEvent = (id) => go('event', { event: id });
  const createEvent = (ev) => { setEvents((l) => [ev, ...l]); setNewOpen(false); say(`${ev.name} created with a ready checklist`); openEvent(ev.id); };
  const convertEnquiry = (q) => {
    const ev = { id: 'e' + Date.now(), name: `${q.name.split(' ')[0]}’s ${q.type}`, type: q.type, emoji: q.emoji, date: q.date.replace(/ 20\d\d$/, ''), time: '10:00 AM', place: q.place, guests: q.guests, budget: q.budget, owner: firstName, progress: 0, status: 'upcoming', inDays: 30 };
    setEvents((l) => [ev, ...l]);
    say(`Event created for ${q.name} · find it in Events`);
  };
  const notifAction = (a) => {
    if (a === 'approve') { say('Budget approved · Rahul notified'); return; }
    if (a.startsWith('event:')) { openEvent(a.slice(6)); return; }
    if (a === 'vendors') { go('vendors', { cat: 'sound' }); return; }
    go(a);
  };
  const activeNav = page.id === 'event' ? 'events' : page.id;

  // ----- Needs your attention -----
  const [items, setItems] = useState(ATTENTION);
  const [filter, setFilter] = useState('all');
  const [replyFor, setReplyFor] = useState(null);
  const [reply, setReply] = useState('');
  const visible = items.filter((i) => filter === 'all' || i.kind === filter);
  const act = (item, what) => {
    if (what === 'reply') { setReplyFor(item.id); return; }
    if (what === 'done') { setItems((l) => l.filter((x) => x.id !== item.id)); say('Marked as done'); return; }
    if (what.startsWith('Opening vendor')) { go('vendors', { cat: 'sound' }); return; }
    say(what);
  };
  const sendReply = (item) => {
    if (!reply.trim()) return;
    setItems((l) => l.filter((x) => x.id !== item.id));
    setReplyFor(null); setReply('');
    say('Reply sent to Rahul (CEO)');
  };

  // ----- Assign work -----
  const [eventId, setEventId] = useState('emma');
  const [tasks, setTasks] = useState(TASKS);
  const [picker, setPicker] = useState(null);
  const [pos, setPos] = useState({});
  const togglePicker = (e, id) => {
    if (picker === id) { setPicker(null); return; }
    // Rects are in screen pixels; the app may be zoomed to fit the window, so convert back.
    const z = getFit();
    const b = e.currentTarget.getBoundingClientRect();
    const r = { top: b.top / z, bottom: b.bottom / z, right: b.right / z };
    const h = 340, below = window.innerHeight / z - r.bottom > h + 12;
    setPos({ left: Math.max(12, r.right - 300), top: below ? r.bottom + 8 : Math.max(12, r.top - h - 8) });
    setPicker(id); setQuery('');
  };
  const [query, setQuery] = useState('');
  const [notify, setNotify] = useState(true);
  const [adding, setAdding] = useState(false);
  const [newTask, setNewTask] = useState('');
  const list = tasks[eventId];
  const open = list.filter((t) => !t.who).length;
  const load = useMemo(() => {
    const extra = {};
    Object.values(tasks).flat().forEach((t) => { if (t.who) extra[t.who] = (extra[t.who] || 0) + 1; });
    const base = Object.values(TASKS).flat().reduce((m, t) => (t.who ? { ...m, [t.who]: (m[t.who] || 0) + 1 } : m), {});
    return Object.fromEntries(TEAM.map((p) => [p.id, p.load + (extra[p.id] || 0) - (base[p.id] || 0)]));
  }, [tasks]);
  const people = TEAM.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).sort((a, b) => load[a.id] - load[b.id]);
  const assign = (taskId, person) => {
    setTasks((all) => ({ ...all, [eventId]: all[eventId].map((t) => (t.id === taskId ? { ...t, who: person.id } : t)) }));
    setPicker(null); setQuery('');
    say(`Assigned to ${person.name}${notify ? ' · WhatsApp sent' : ''}`);
  };
  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const t = { id: Date.now(), icon: '📝', tone: 'purple', name: newTask.trim(), meta: 'New task · No due date', who: null };
    setTasks((all) => ({ ...all, [eventId]: [t, ...all[eventId]] }));
    setNewTask(''); setAdding(false);
    say('Task added – now pick someone to assign it to');
  };

  return (
    <div className="dash">
      <aside className="dash-side">
        <div className="dash-logo">Eventora</div>
        <nav>
          <button type="button" className={`dash-nav top${activeNav === 'dashboard' ? ' active' : ''}`} aria-current={activeNav === 'dashboard' ? 'page' : undefined} onClick={() => go('dashboard')}><DashboardIc />Dashboard</button>
          {NAV.map(([group, links]) => (
            <div key={group}>
              <div className="dash-group">{group}</div>
              {links.map(([id, Ic, label]) => (
                <button key={id} type="button" className={`dash-nav${activeNav === id ? ' active' : ''}`} aria-current={activeNav === id ? 'page' : undefined} onClick={() => go(id)}>
                  <Ic />{label}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <div ref={mainRef} className={`dash-main${page.id === 'dashboard' ? '' : page.id === 'enquiries' ? ' fill' : ' scrolls'}`}>
        <header className="dash-top">
          <label className="dash-search">
            <SearchIc />
            <input placeholder="Search for events, Progress, Assignees……" aria-label="Search" />
          </label>
          <button type="button" className="d-btn primary lg" onClick={() => setNewOpen(true)}><PlusIc />New Event</button>
          <button type="button" className="dash-me" title="Settings" onClick={() => go('settings')}>
            <img className="dash-photo" src={photoFor(form.name) || '/avatar.png'} alt="" />
            <span><b>{firstName}</b><small>{role.title}</small></span>
          </button>
          <button type="button" className={`dash-bell${notifOpen ? ' on' : ''}`} aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`} aria-expanded={notifOpen} onClick={() => setNotifOpen((o) => !o)}><BellIc />{unread > 0 && <i />}</button>
          {onLogout && (
            <button type="button" className="dash-bell dash-logout" aria-label="Log out" title="Log out" onClick={() => setLogoutOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4" />
              </svg>
            </button>
          )}
        </header>

        {page.id === 'events' && <EventsPage events={events} onOpen={openEvent} say={say} />}
        {page.id === 'event' && (() => { const ev = events.find((e) => e.id === page.event) || events[0]; return <EventDetailsPage key={ev.id} ev={ev} back={() => go('events')} go={go} say={say} />; })()}
        {page.id === 'enquiries' && <EnquiriesPage enquiries={enquiries} setEnquiries={setEnquiries} onConvert={convertEnquiry} say={say} />}
        {page.id === 'team' && <TeamPage members={members} setMembers={setMembers} say={say} />}
        {page.id === 'vendors' && <VendorsPage key={page.cat || 'all'} vendors={vendors} setVendors={setVendors} events={events} initialCat={page.cat} say={say} />}
        {page.id === 'reports' && <ReportsPage vendors={vendors} say={say} />}
        {page.id === 'withdraws' && <WithdrawsPage balance={balance} setBalance={setBalance} withdrawals={withdrawals} setWithdrawals={setWithdrawals} say={say} />}
        {page.id === 'payments' && <PaymentsPage payments={payments} setPayments={setPayments} setBalance={setBalance} say={say} />}
        {page.id === 'settings' && <SettingsPage form={form} role={role} onSave={onProfile || (() => {})} say={say} />}

        {page.id === 'dashboard' && <>
        <section className="dash-hero">
          <h1><EmojiText text={`Welcome back, ${firstName} 👋`} /></h1>
          <p>You have 3 pending proposals and 1 new enquiry today</p>
        </section>

        <section className="d-card upcoming">
          <div className="d-head"><h2>Upcoming Events</h2><a href="#" className="view-all" onClick={(e) => { e.preventDefault(); go('events'); }}>View all <span aria-hidden="true">▸</span></a></div>
          <div className="ev-grid">
            {EVENTS.map((ev) => (
              <article key={ev.id} className="ev click" onClick={() => openEvent(ev.id)}>
                <div className={`ev-cover ${ev.cover}`}><img src={ev.img} alt="" loading="lazy" /></div>
                <div className="ev-body">
                  <span className="ev-tab"><em>In {ev.inDays} days</em></span>
                  <h3>{ev.name}</h3>
                  <small>{ev.when}</small>
                  <div className="ev-checks">
                    {ev.checks.map(([l, ok]) => <span key={l} className={ok ? 'ok' : 'no'}>{ok ? <CheckIc /> : <AlertIc />}{l}</span>)}
                  </div>
                  <div className="ev-pct">{ev.progress}%</div>
                  <div className="ev-bar"><i style={{ width: `${ev.progress}%` }} /></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="dash-row">
          <section className="d-card col">
            <div className="d-head">
              <h2>Needs your attention <span className="count">{items.length}</span></h2>
              <a href="#" onClick={(e) => e.preventDefault()}>View all</a>
            </div>
            <div className="filters">
              {FILTERS.map(([id, label]) => {
                const n = id === 'all' ? items.length : items.filter((i) => i.kind === id).length;
                return <button key={id} type="button" className={filter === id ? 'on' : ''} onClick={() => setFilter(id)}>{label} {n}</button>;
              })}
            </div>
            <div className="scroll">
              {visible.length === 0 && <p className="empty"><Emoji e="🎉" /> Nothing needs you here right now.</p>}
              {visible.map((it) => (
                <article key={it.id} className={`att ${it.kind === 'urgent' ? 'urgent' : ''}`}>
                  <div className="att-top">
                    {it.tags.map(([t, c]) => <span key={t} className={`att-tag ${c}`}>{t}</span>)}
                    <span className={`time ${it.kind === 'urgent' ? 'red' : ''}`}>{it.time}</span>
                  </div>
                  <div className="att-row">
                    <div className="att-text">
                      {it.from && <div className="from"><Av p={{ ini: it.from[0], name: it.from[1], tone: it.from[2] }} sm />{it.from[1]}</div>}
                      {it.title && <h3>{it.title}</h3>}
                      {it.body && <p>{it.body}</p>}
                      <small>{it.meta}</small>
                    </div>
                    <div className="att-actions">
                      {it.actions.map(([label, kind, what]) => (
                        <button key={label} type="button" className={`d-btn ${kind}`} onClick={() => act(it, what)}>{label}</button>
                      ))}
                    </div>
                  </div>
                  {replyFor === it.id && (
                    <div className="reply">
                      <textarea autoFocus rows={2} placeholder="Write a reply to Rahul…" value={reply} onChange={(e) => setReply(e.target.value)} />
                      <div>
                        <button type="button" className="d-btn secondary" onClick={() => setReplyFor(null)}>Cancel</button>
                        <button type="button" className="d-btn primary" disabled={!reply.trim()} onClick={() => sendReply(it)}>Send</button>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="d-card col">
            <div className="d-head">
              <div>
                <h2>Assign work</h2>
                <small className={open ? 'red' : 'green'}>{open ? `${open} task${open > 1 ? 's' : ''} need an owner` : 'Everyone has work assigned ✓'}</small>
              </div>
              <select className="ev-select" value={eventId} onChange={(e) => { setEventId(e.target.value); setPicker(null); }} aria-label="Event">
                {EVENTS.map((ev) => <option key={ev.id} value={ev.id}>{ev.name}</option>)}
              </select>
            </div>
            {adding && (
              <form className="add-row" onSubmit={addTask}>
                <input autoFocus placeholder="What needs to be done?" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
                <button type="submit" className="d-btn primary" disabled={!newTask.trim()}>Add</button>
              </form>
            )}
            {picker && <div className="picker-backdrop" onClick={() => setPicker(null)} />}
            <div className="scroll tasks" onScroll={() => setPicker(null)}>
              {list.map((t) => {
                const who = TEAM.find((p) => p.id === t.who);
                return (
                  <div key={t.id} className="task">
                    <span className={`task-ic tone-${t.tone}`}><Emoji e={t.icon} size={20} /></span>
                    <span className="task-text"><b>{t.name}</b><small className={t.urgent && !who ? 'red' : ''}>{t.meta}</small></span>
                    <span className="task-who">
                      {who ? (
                        <button type="button" className="who" onClick={(e) => togglePicker(e, t.id)} title="Change assignee">
                          <Av p={who} sm />{who.name}
                        </button>
                      ) : (
                        <button type="button" className={`assign ${picker === t.id ? 'on' : ''}`} onClick={(e) => togglePicker(e, t.id)}>＋ Assign</button>
                      )}
                      {picker === t.id && (
                        <div className="picker" role="dialog" aria-label="Choose assignee" style={pos}>
                          <b>Assign “{t.name}”</b>
                          <small>Suggested: people with free time first</small>
                          <input autoFocus placeholder="Search team member…" value={query} onChange={(e) => setQuery(e.target.value)} />
                          {people.map((p, i) => (
                            <button key={p.id} type="button" className={`person ${i === 0 && !query ? 'best' : ''}`} onClick={() => assign(t.id, p)}>
                              <Av p={p} />
                              <span className="p-text"><b>{p.name}</b><small className={load[p.id] >= 6 ? 'red' : ''}>{load[p.id] === 0 ? 'Free' : `${load[p.id]} tasks`} · {load[p.id] >= 6 ? 'Busy' : p.area}</small></span>
                              {i === 0 && !query && <span className="best-tag">Best match</span>}
                            </button>
                          ))}
                          <label className="notify"><input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} /> Notify on WhatsApp</label>
                        </div>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
            <button type="button" className="d-btn primary block" onClick={() => setAdding((a) => !a)}>{adding ? 'Cancel' : '＋ Add a task & assign'}</button>
          </section>
        </div>
        </>}
      </div>
      {notifOpen && <NotificationsPanel items={notifs} setItems={setNotifs} onClose={() => setNotifOpen(false)} onAction={notifAction} />}
      {newOpen && <NewEventModal onClose={() => setNewOpen(false)} onCreate={createEvent} />}
      {logoutOpen && (
        <Modal size="md" spread title="Log out of Eventora?" sub="You’ll need to sign in again to see your events." onClose={() => setLogoutOpen(false)}
          footer={<><button type="button" className="d-btn" autoFocus onClick={() => setLogoutOpen(false)}>Stay logged in</button><button type="button" className="d-btn logout-yes" onClick={() => { setLogoutOpen(false); onLogout(); }}>Log out</button></>}>
          <p className="logout-note">Any changes you made are saved.</p>
        </Modal>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
