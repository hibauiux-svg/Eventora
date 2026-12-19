import { useMemo, useState } from 'react';
import { Emoji } from '../Emoji.jsx';
import { PageHead, Tabs, Pill, Avatar, Ico, Bar, Card, Modal, Field } from './ui.jsx';
import { CHECKLISTS, DEFAULT_CHECKLIST, EVENT_VENDORS, BUDGET_SPLIT, EVENT_TYPE_OPTIONS, inr } from '../../appData.js';

export function eventStatus(ev) {
  if (ev.status === 'completed') return ['Completed', 'ok'];
  if (ev.inDays !== undefined && ev.inDays <= 15) return [`In ${ev.inDays} days`, ev.inDays <= 3 ? 'warn' : 'info'];
  return ['Planning', 'grey'];
}

const CheckIc = () => (
  <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const AlertIc = () => (
  <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M6 3.6v2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><circle cx="6" cy="8.3" r=".75" fill="currentColor" /></svg>
);
const DEFAULT_CHECKS = [['Venue', 0], ['Catering', 0], ['Decor', 0], ['Guests', 0]];
const PREVIEW_ROWS = 5;

export function EventsPage({ events, onOpen, say }) {
  const [tab, setTab] = useState('all');
  const [sort, setSort] = useState('date');
  const [showAll, setShowAll] = useState(false);
  const count = (s) => (s === 'all' ? events.length : events.filter((e) => e.status === s).length);
  const rows = useMemo(() => {
    const l = events.filter((e) => tab === 'all' || e.status === tab);
    const order = (e) => (e.status === 'completed' ? 999 : e.inDays ?? 500);
    return [...l].sort((a, b) => (sort === 'date' ? order(a) - order(b) : b.progress - a.progress));
  }, [events, tab, sort]);
  const cards = events.filter((e) => e.status !== 'completed').sort((a, b) => (a.inDays ?? 99) - (b.inDays ?? 99)).slice(0, 4);
  const upcoming = events.filter((e) => e.status !== 'completed' && (e.inDays ?? 99) <= 7).length;

  return (
    <div className="pg">
      <PageHead title="Events" sub={`${events.length} events · ${upcoming} happening this week`}>
        <button type="button" className="d-btn" onClick={() => say('Exported events.csv')}>Export</button>
      </PageHead>
      <div className="pg-row">
        <Tabs value={tab} onChange={setTab} items={[['all', 'All', count('all')], ['upcoming', 'Upcoming', count('upcoming')], ['progress', 'In progress', count('progress')], ['completed', 'Completed', count('completed')]]} />
        <label className="sort-by">Sort by:
          <select className="ev-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="date">Event date</option><option value="progress">Progress</option>
          </select>
        </label>
      </div>
      {tab !== 'completed' && (
        <div className="ev-grid page">
          {cards.map((ev) => (
            <article key={ev.id} className="ev click" onClick={() => onOpen(ev.id)}>
              <div className={`ev-cover ${ev.img ? '' : 'noimg'}`}>{ev.img ? <img src={ev.img} alt="" loading="lazy" /> : <Emoji e={ev.emoji} size={40} />}</div>
              <div className="ev-body">
                <span className="ev-tab"><em>{eventStatus(ev)[0]}</em></span>
                <h3>{ev.name}</h3>
                <small>{ev.date} · {ev.time} · {ev.place.split(', ').pop()}</small>
                <div className="ev-checks">
                  {(ev.checks || DEFAULT_CHECKS).map(([l, ok]) => <span key={l} className={ok ? 'ok' : 'no'}>{ok ? <CheckIc /> : <AlertIc />}{l}</span>)}
                </div>
                <div className="ev-pct">{ev.progress}%</div>
                <div className="ev-bar"><i style={{ width: `${ev.progress}%` }} /></div>
              </div>
            </article>
          ))}
        </div>
      )}
      <Card title={tab === 'all' ? 'All events' : `${count(tab)} ${tab === 'progress' ? 'in progress' : tab} events`}
        sub={rows.length > PREVIEW_ROWS && !showAll ? `Showing ${PREVIEW_ROWS} of ${rows.length}` : `Showing ${rows.length} of ${rows.length}`}
        link={rows.length > PREVIEW_ROWS ? (showAll ? 'Show less' : 'View all') : undefined} onLink={() => setShowAll((v) => !v)}>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Event</th><th>Date</th><th>Type</th><th>Owner</th><th>Progress</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {(showAll ? rows : rows.slice(0, PREVIEW_ROWS)).map((ev) => {
                const [st, k] = eventStatus(ev);
                return (
                  <tr key={ev.id} className="click" onClick={() => onOpen(ev.id)}>
                    <td><span className="cell"><Ico e={ev.emoji} size={34} /><span className="strong">{ev.name}</span></span></td>
                    <td className="muted">{ev.date} · {ev.time}</td>
                    <td><Pill kind="violet">{ev.type}</Pill></td>
                    <td><span className="cell"><Avatar name={ev.owner} size={28} />{ev.owner}</span></td>
                    <td><span className="prog"><Bar pct={ev.progress} tone={ev.progress === 100 ? 'green' : ''} /><b>{ev.progress}%</b></span></td>
                    <td><Pill kind={k}>{st}</Pill></td>
                    <td className="row-more"><button type="button" className="more-btn" aria-label={`Open ${ev.name}`} title="Open event" onClick={(e) => { e.stopPropagation(); onOpen(ev.id); }}>•••</button></td>
                  </tr>
                );
              })}
              {rows.length === 0 && <tr><td colSpan={7} className="empty-row">No events here yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function EventDetailsPage({ ev, back, go, say }) {
  const [tasks, setTasks] = useState(() => (CHECKLISTS[ev.id] || DEFAULT_CHECKLIST).map(([name, who, done, due], i) => ({ id: i, name, who, done, due })));
  const [adding, setAdding] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const vendors = EVENT_VENDORS[ev.id] || [['🍽️', 'Catering', 'Malabar Kitchens', 'Pending', 'warn'], ['🌸', 'Decor', 'Petal & Pine', 'Pending', 'warn'], ['📸', 'Photography', 'Frame Story', 'Not booked', 'grey']];
  const lines = BUDGET_SPLIT.map(([n, f]) => [n, ev.budget * f]);
  const spent = lines.reduce((s, [, v]) => s + v, 0) * (ev.progress >= 50 ? 1 : 0.35);
  const [paid, setPaid] = useState(ev.id === 'emma' ? 900000 : Math.round((ev.budget * ev.progress) / 130 / 1000) * 1000);
  const done = tasks.filter((t) => t.done).length;
  const pct = Math.round((done / tasks.length) * 100);
  const [st, k] = eventStatus(ev);
  const toggle = (id) => setTasks((l) => l.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const add = (e) => { e.preventDefault(); if (!adding.trim()) return; setTasks((l) => [...l, { id: Date.now(), name: adding.trim(), who: 'Gopika', done: false, due: 'No date' }]); setAdding(''); say('Task added'); };
  const record = () => { const n = Number(amount.replace(/[^\d]/g, '')); if (!n) return; setPaid((p) => p + n); setPayOpen(false); setAmount(''); say(`${inr(n)} recorded – sent to Payment confirmation`); };
  const tone = ['#8b6cf0', '#a991f4', '#c9b9fa', '#f0a3c1', '#ffc9b0'];

  return (
    <div className="pg">
      <PageHead
        crumb={<div className="crumb"><button type="button" onClick={back}>Events</button>/<span>{ev.name}</span></div>}
        title={ev.name}
        sub={<span className="chips" style={{ marginTop: 6 }}><Pill kind={k}>{st}</Pill><Pill kind="violet">{ev.type}</Pill>{pct >= 80 && ev.status !== 'completed' && <Pill kind="ok">On track</Pill>}</span>}>
        <button type="button" className="d-btn" onClick={() => say('Share link copied')}>Share</button>
        <button type="button" className="d-btn primary" onClick={() => say('Editing is coming soon')}>Edit event</button>
      </PageHead>
      <div className="ev-banner">
        {[['📅', 'Date', `${ev.date} · ${ev.time}`], ['📍', 'Venue', ev.place], ['👥', 'Guests', `${ev.guests} guests`], ['🎯', 'Owner', `${ev.owner} (Event manager)`]].map(([e, l, v]) => (
          <div key={l}><small><Emoji e={e} size={14} />{l}</small><b>{v}</b></div>
        ))}
        <div>
          <div className="pct"><small>Overall progress</small><strong>{pct}%</strong></div>
          <Bar pct={pct} tone="white" h={8} />
          <small>{done} of {tasks.length} tasks done</small>
        </div>
      </div>
      <div className="cols-3 ev-cols">
        <Card title="Checklist" sub={`${done} of ${tasks.length} tasks done`} link={addOpen ? 'Close' : '+ Add task'} onLink={() => setAddOpen((o) => !o)}>
          {addOpen && (
            <form className="add-row" onSubmit={add} style={{ marginBottom: 6 }}>
              <input autoFocus placeholder="Add a task…" value={adding} onChange={(e) => setAdding(e.target.value)} />
              <button type="submit" className="d-btn primary" disabled={!adding.trim()}>Add</button>
            </form>
          )}
          {tasks.map((t) => (
            <div key={t.id} className="chk">
              <button type="button" className={`chk-box${t.done ? ' on' : ''}`} aria-label={t.done ? 'Mark not done' : 'Mark done'} onClick={() => toggle(t.id)}>{t.done && <CheckIc />}</button>
              <span className={`chk-name${t.done ? ' done' : ''}`}>{t.name}</span>
              <Avatar name={t.who} size={26} />
              <Pill kind={t.done ? 'ok' : t.due === 'Today' ? 'err' : 'grey'}>{t.done ? 'Done' : t.due}</Pill>
            </div>
          ))}
        </Card>
        <Card title="Vendors" sub={`${vendors.filter((v) => v[4] === 'ok').length} confirmed · ${vendors.filter((v) => v[4] !== 'ok').length} open`} link="View all" onLink={() => go('vendors')}>
          {vendors.map(([e, cat, name, s, kk]) => (
            <div key={name} className="vrow">
              <Ico e={e} tone={kk === 'err' ? 'red' : 'blue'} size={40} />
              <span><b>{name}</b><small>{cat}</small></span>
              {kk === 'err' ? <button type="button" className="pill pill-err" style={{ border: 0, cursor: 'pointer' }} onClick={() => go('vendors', { cat: 'sound' })}>{s} →</button> : <Pill kind={kk}>{s}</Pill>}
            </div>
          ))}
        </Card>
        <Card title="Budget" sub={`Client budget ${inr(ev.budget)}`}>
          <div className="big-num">{inr(spent)}</div>
          <small className="muted sm-t">spent of {inr(ev.budget)}</small>
          <div style={{ margin: '12px 0 8px' }}><Bar pct={(spent / ev.budget) * 100} h={8} /></div>
          {lines.map(([n, v], i) => <div key={n} className="bline"><i style={{ background: tone[i] }} />{n}<b>{inr(v)}</b></div>)}
          <div className="paybox"><span><small>Client paid</small><b>{inr(paid)}</b></span><span><small>Due</small><b className="red">{inr(Math.max(0, ev.budget - paid))}</b></span></div>
          <button type="button" className="d-btn primary full" onClick={() => setPayOpen(true)}>Record payment</button>
        </Card>
      </div>
      {payOpen && (
        <Modal title="Record a payment" sub={ev.name} onClose={() => setPayOpen(false)}
          footer={<><button type="button" className="d-btn" onClick={() => setPayOpen(false)}>Cancel</button><button type="button" className="d-btn primary" onClick={record} disabled={!Number(amount.replace(/[^\d]/g, ''))}>Save payment</button></>}>
          <Field label="Amount received (₹)"><input autoFocus inputMode="numeric" placeholder="50,000" value={amount} onChange={(e) => setAmount(e.target.value)} /></Field>
          <Field label="Method"><select defaultValue="UPI"><option>UPI</option><option>Bank transfer</option><option>Cash</option><option>Cheque</option></select></Field>
        </Modal>
      )}
    </div>
  );
}

const fmtDate = (v) => (v ? new Date(v + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '') : 'Date to be fixed');

export function NewEventModal({ onClose, onCreate }) {
  const [f, setF] = useState({ name: '', type: 'Wedding', date: '', time: '09:00', place: '', guests: '', budget: '', client: '' });
  const up = (k) => (e) => setF((o) => ({ ...o, [k]: e.target.value }));
  const [tried, setTried] = useState(false);
  const emoji = (EVENT_TYPE_OPTIONS.find(([t]) => t === f.type) || [, '✨'])[1];
  const submit = () => {
    setTried(true);
    if (!f.name.trim()) return;
    const days = f.date ? Math.max(0, Math.round((new Date(f.date + 'T00:00') - new Date()) / 864e5)) : undefined;
    const [h, m] = f.time.split(':').map(Number);
    onCreate({
      id: 'e' + Date.now(), name: f.name.trim(), type: f.type, emoji, date: fmtDate(f.date),
      time: new Date(2000, 0, 1, h, m).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      place: f.place.trim() || 'Venue to be fixed', guests: Number(f.guests) || 0, budget: Number(String(f.budget).replace(/[^\d]/g, '')) || 0,
      owner: 'Gopika', progress: 0, status: 'upcoming', inDays: days,
    });
  };
  return (
    <Modal title="Create new event" sub="Add the basics now – you can change them later" onClose={onClose} size="lg" spread
      footer={<><button type="button" className="d-btn" onClick={onClose}>Cancel</button><button type="button" className="d-btn primary" onClick={submit}>Create event</button></>}>
      <Field label="Event name"><input autoFocus placeholder="e.g. Akash & Reena Wedding" value={f.name} onChange={up('name')} /></Field>
      {tried && !f.name.trim() && <span className="err-t">Please give the event a name.</span>}
      <div className="fld"><span>Event type</span>
        <div className="chips">
          {EVENT_TYPE_OPTIONS.map(([t, e]) => (
            <button key={t} type="button" className={`chip-btn${f.type === t ? ' on' : ''}`} onClick={() => setF((o) => ({ ...o, type: t }))}><Emoji e={e} size={15} />{t}</button>
          ))}
        </div>
      </div>
      <div className="fld-row">
        <Field label="Date"><input type="date" value={f.date} onChange={up('date')} /></Field>
        <Field label="Start time"><input type="time" value={f.time} onChange={up('time')} /></Field>
      </div>
      <Field label="Venue"><input placeholder="Search a venue or add new…" value={f.place} onChange={up('place')} /></Field>
      <div className="fld-row">
        <Field label="Guests"><input inputMode="numeric" placeholder="250" value={f.guests} onChange={up('guests')} /></Field>
        <Field label="Budget (₹)"><input inputMode="numeric" placeholder="12,00,000" value={f.budget} onChange={up('budget')} /></Field>
      </div>
      <Field label="Client name"><input placeholder="Who is this event for?" value={f.client} onChange={up('client')} /></Field>
      <div className="fld"><span>Start from a checklist</span>
        <div className="tpl"><Ico e="📋" tone="green" size={38} /><span><b>{f.type} – full checklist</b><small>Ready-made tasks you can edit</small></span><Pill kind="ok">Recommended</Pill></div>
      </div>
    </Modal>
  );
}
