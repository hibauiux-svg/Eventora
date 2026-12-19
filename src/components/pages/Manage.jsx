import { useState } from 'react';
import { Emoji } from '../Emoji.jsx';
import { PageHead, Tabs, Pill, Avatar, Ico, Bar, Card, Modal, Field, Search } from './ui.jsx';
import { VENDOR_CATS, REVENUE, EVENT_MIX, lakh } from '../../appData.js';

/* ---------------- Team ---------------- */
const ROLE_PILL = { 'Owner / CEO': 'dark', 'Event manager': 'violet', Coordinator: 'info', 'Team member': 'grey' };
const STATUS_PILL = { Busy: 'warn', Available: 'ok', Free: 'ok', Overloaded: 'err', 'Invite pending': 'grey' };

export function TeamPage({ members, setMembers, say }) {
  const [q, setQ] = useState('');
  const [inv, setInv] = useState(false);
  const [f, setF] = useState({ email: '', role: 'Coordinator' });
  const list = members.filter((m) => `${m.name} ${m.email} ${m.role}`.toLowerCase().includes(q.toLowerCase()));
  const n = (fn) => members.filter(fn).length;
  const invite = () => {
    const name = f.email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    setMembers((l) => [...l, { name, email: f.email.trim(), role: f.role, events: 0, tasks: 0, status: 'Invite pending' }]);
    setInv(false); setF({ email: '', role: 'Coordinator' }); say(`Invite sent to ${f.email.trim()}`);
  };
  return (
    <div className="pg">
      <PageHead title="Team" sub={`${members.length} members · ${n((m) => m.status === 'Invite pending')} pending invite${n((m) => m.status === 'Invite pending') === 1 ? '' : 's'}`}>
        <button type="button" className="d-btn" onClick={() => say('Role settings are coming soon')}>Manage roles</button>
        <button type="button" className="d-btn primary" onClick={() => setInv(true)}>+ Invite member</button>
      </PageHead>
      <div className="grid-4 team-stats">
        {[['👥', 'blue', 'Total members', members.length], ['🎯', 'peach', 'Event managers', n((m) => m.role === 'Event manager')], ['🧩', 'purple', 'Coordinators', n((m) => m.role === 'Coordinator')], ['🟢', 'green', 'Free today', n((m) => m.status === 'Free' || m.status === 'Available')]].map(([e, t, l, v]) => (
          <div key={l} className="stat"><Ico e={e} tone={t} size={48} /><span><small>{l}</small><b>{v}</b></span></div>
        ))}
      </div>
      <Card title="Members" sub="Manage roles, workload and access" head={<div style={{ width: 280 }}><Search value={q} onChange={setQ} placeholder="Search members…" /></div>}>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Member</th><th>Role</th><th>Active events</th><th>Workload</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {list.map((m) => {
                const pct = Math.min(100, m.tasks * 10);
                return (
                  <tr key={m.email}>
                    <td><span className="cell"><Avatar name={m.name} photo={m.photo} size={36} /><span><span className="strong">{m.name}</span><small>{m.email}</small></span></span></td>
                    <td><Pill kind={ROLE_PILL[m.role]}>{m.role}</Pill></td>
                    <td className="strong">{m.events}</td>
                    <td><span className="prog" style={{ minWidth: 200 }}><Bar pct={pct} tone={pct > 80 ? 'red' : pct > 60 ? 'amber' : ''} /><b style={{ width: 60 }}>{m.tasks} tasks</b></span></td>
                    <td><Pill kind={STATUS_PILL[m.status]}>{m.status}</Pill></td>
                    <td className="row-more"><button type="button" className="more-btn" aria-label={`More options for ${m.name}`} title="More options" onClick={() => say(`Role and access options for ${m.name} are coming soon`)}>•••</button></td>
                  </tr>
                );
              })}
              {list.length === 0 && <tr><td colSpan={6} className="empty-row">No one matches “{q}”.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
      {inv && (
        <Modal title="Invite a team member" sub="They’ll get an email and a WhatsApp message" onClose={() => setInv(false)}
          footer={<><button type="button" className="d-btn" onClick={() => setInv(false)}>Cancel</button><button type="button" className="d-btn primary" disabled={!/^\S+@\S+\.\S+$/.test(f.email)} onClick={invite}>Send invite</button></>}>
          <Field label="Work email"><input autoFocus type="email" placeholder="name@company.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
          <Field label="Role"><select value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}><option>Event manager</option><option>Coordinator</option><option>Team member</option></select></Field>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- Vendors ---------------- */
export function VendorsPage({ vendors, setVendors, events, initialCat, say }) {
  const [cat, setCat] = useState(initialCat || 'all');
  const [addTo, setAddTo] = useState(null);
  const [evId, setEvId] = useState(events[0]?.id);
  const [adding, setAdding] = useState(false);
  const [nv, setNv] = useState({ name: '', cat: 'catering', city: '', price: '' });
  const list = vendors.filter((v) => (cat === 'all' || v.cat === cat));
  const icon = (c) => VENDOR_CATS.find(([id]) => id === c)[1];
  const label = (c) => VENDOR_CATS.find(([id]) => id === c)[2];
  const toggle = (id) => setVendors((l) => l.map((v) => (v.id === id ? { ...v, saved: !v.saved } : v)));
  const confirmAdd = () => {
    const ev = events.find((e) => e.id === evId);
    setVendors((l) => l.map((v) => (v.id === addTo.id ? { ...v, booked: v.booked + 1 } : v)));
    say(`${addTo.name} added to ${ev.name} · WhatsApp sent`); setAddTo(null);
  };
  const addVendor = () => {
    setVendors((l) => [{ id: 'v' + Date.now(), cat: nv.cat, name: nv.name.trim(), city: nv.city.trim() || 'Kerala', rating: 0, reviews: 0, avail: ['New', 'info'], price: nv.price || '—', booked: 0 }, ...l]);
    setAdding(false); setCat('all'); say(`${nv.name.trim()} added to your vendors`); setNv({ name: '', cat: 'catering', city: '', price: '' });
  };
  return (
    <div className="pg">
      <PageHead title="Vendors" sub={`${vendors.length} vendors · ${VENDOR_CATS.length} categories`}>
        <button type="button" className="d-btn" onClick={() => say('Import from a spreadsheet is coming soon')}>Import</button>
        <button type="button" className="d-btn primary" onClick={() => setAdding(true)}>+ Add vendor</button>
      </PageHead>
      <Tabs small value={cat} onChange={setCat} items={[['all', 'All', vendors.length], ...VENDOR_CATS.map(([id, e, l]) => [id, l, vendors.filter((v) => v.cat === id).length, e])]} />
      {cat === 'sound' && <div className="bubble"><Emoji e="🔊" size={15} /> Calicut Beats cancelled Emma & Ben’s Wedding. These sound vendors are free on <b>Sat 12 Nov</b> – best rated first.</div>}
      <div className="v-grid">
        {[...list].sort((a, b) => (cat === 'sound' ? b.rating - a.rating : 0)).map((v) => {
          const bad = v.avail[1] === 'err';
          return (
            <article key={v.id} className={`vcard${bad ? ' bad' : ''}`}>
              <div className="vcard-cover" />
              <button type="button" className={`heart${v.saved ? ' on' : ''}`} aria-label={v.saved ? 'Remove from saved' : 'Save vendor'} onClick={() => toggle(v.id)}>{v.saved ? <Emoji e="❤️" size={18} /> : '♡'}</button>
              <div className="vcard-body">
                <Ico e={icon(v.cat)} tone="white" size={58} />
                <div className="vname">
                  <span><b>{v.name}</b><small>{label(v.cat)} · {v.city}</small></span>
                  {v.reviews > 0 && <span className={`rate${v.rating < 4 ? ' low' : ''}`}>★ {v.rating}<small>({v.reviews})</small></span>}
                </div>
                <span><Pill kind={v.avail[1]}>{v.avail[0]}</Pill></span>
                <div className="vfoot">
                  <span><small>Starts at</small><b>{v.price}</b></span>
                  <span><small>Booked</small><b>{v.booked} events</b></span>
                  {bad ? <button type="button" className="d-btn danger" onClick={() => setCat(v.cat)}>Find similar</button>
                    : <button type="button" className="d-btn primary" onClick={() => setAddTo(v)}>+ Add to event</button>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {list.length === 0 && <p className="empty">No vendors match.</p>}
      {addTo && (
        <Modal title={`Add ${addTo.name}`} sub={`${label(addTo.cat)} · ${addTo.price}`} onClose={() => setAddTo(null)}
          footer={<><button type="button" className="d-btn" onClick={() => setAddTo(null)}>Cancel</button><button type="button" className="d-btn primary" onClick={confirmAdd}>Add to event</button></>}>
          <Field label="Which event?"><select value={evId} onChange={(e) => setEvId(e.target.value)}>{events.filter((e) => e.status !== 'completed').map((e) => <option key={e.id} value={e.id}>{e.name} · {e.date}</option>)}</select></Field>
          <label className="notify"><input type="checkbox" defaultChecked /> Send booking request on WhatsApp</label>
        </Modal>
      )}
      {adding && (
        <Modal size="md" title="Add a vendor" onClose={() => setAdding(false)}
          footer={<><button type="button" className="d-btn" onClick={() => setAdding(false)}>Cancel</button><button type="button" className="d-btn primary" disabled={!nv.name.trim()} onClick={addVendor}>Add vendor</button></>}>
          <Field label="Vendor name"><input autoFocus value={nv.name} onChange={(e) => setNv({ ...nv, name: e.target.value })} /></Field>
          <div className="fld-row">
            <Field label="Category"><select value={nv.cat} onChange={(e) => setNv({ ...nv, cat: e.target.value })}>{VENDOR_CATS.map(([id, , l]) => <option key={id} value={id}>{l}</option>)}</select></Field>
            <Field label="City"><input value={nv.city} onChange={(e) => setNv({ ...nv, city: e.target.value })} /></Field>
          </div>
          <Field label="Starting price"><input placeholder="₹50,000" value={nv.price} onChange={(e) => setNv({ ...nv, price: e.target.value })} /></Field>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- Reports ---------------- */
const VENDOR_REVENUE = { v1: 620000, v2: 390000, v3: 270000 };

export function ReportsPage({ vendors, say }) {
  const [range, setRange] = useState('month');
  const max = 10;
  let acc = 0;
  const conic = EVENT_MIX.map(([, p, c]) => { const s = acc; acc += p; return `${c} ${s}% ${acc}%`; }).join(', ');
  const top = [...vendors].sort((a, b) => b.booked - a.booked).slice(0, 3);
  const kpis = range === 'month'
    ? [['💰', 'Revenue', '₹8,40,000', '+12% vs Oct', 'ok'], ['✅', 'Events completed', '9', '+3 vs Oct', 'ok'], ['📈', 'Avg. margin', '22%', '+2.4 pts', 'ok'], ['⏳', 'Pending payments', '₹1,60,000', '4 clients', 'warn']]
    : [['💰', 'Revenue', '₹62,30,000', '+31% vs 2025', 'ok'], ['✅', 'Events completed', '32', '+9 vs 2025', 'ok'], ['📈', 'Avg. margin', '20%', '+1.8 pts', 'ok'], ['⏳', 'Pending payments', '₹1,60,000', '4 clients', 'warn']];
  return (
    <div className="pg">
      <PageHead title="Reports & Analytics" sub={range === 'month' ? 'Performance for Nov 2026' : 'Performance for 2026 so far'}>
        <select className="ev-select btn-select" value={range} onChange={(e) => setRange(e.target.value)} aria-label="Period"><option value="month">This month</option><option value="year">This year</option></select>
        <button type="button" className="d-btn primary" onClick={() => say('Report downloaded as PDF')}>Download report</button>
      </PageHead>
      <div className="grid-4 team-stats">
        {kpis.map(([e, l, v, d, k]) => (
          <div key={l} className="kpi"><div className="kpi-top"><Ico e={e} size={40} />{l}</div><div className="kpi-bot"><b>{v}</b><Pill kind={k}>{d}</Pill></div></div>
        ))}
      </div>
      <div className="rep">
        <Card className="chart-card" title="Revenue by month" sub="Jan – Nov 2026 · in ₹ lakh" link="View details" onLink={() => say('Monthly breakdown is coming soon')}>
          <div className="chart">
            <div className="chart-plot">
              {[0, 2, 4, 6, 8, 10].map((v) => <div key={v} className="tick" style={{ bottom: `${(v / max) * 100}%` }}><span>{v}</span></div>)}
              {REVENUE.map(([m, v], i) => (
                <div key={m} className={`col-b${i === REVENUE.length - 1 ? ' last' : ''}`}>
                  <em style={{ bottom: `${(v / max) * 100}%` }}>{m} · ₹{v}L</em>
                  <i style={{ height: `${(v / max) * 100}%` }} />
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <div className="rep-side">
          <Card title="Events by type" sub="32 events this year">
            <div className="donut-wrap">
              <div className="donut" style={{ background: `conic-gradient(${conic})` }}><b>32<small>events</small></b></div>
              <div className="legend">{EVENT_MIX.map(([n, p, c]) => <div key={n}><i style={{ background: c }} />{n}<b>{p}%</b></div>)}</div>
            </div>
          </Card>
          <Card title="Top vendors" sub="By bookings this year">
            {top.map((v) => (
              <div key={v.id} className="vrow"><Ico e={VENDOR_CATS.find(([id]) => id === v.cat)[1]} size={36} /><span><b>{v.name}</b><small>{v.booked} events</small></span><b>{lakh(VENDOR_REVENUE[v.id] || v.booked * 30000)}</b></div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
