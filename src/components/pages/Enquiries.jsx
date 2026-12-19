import { useState } from 'react';
import { Emoji } from '../Emoji.jsx';
import { PageHead, Tabs, Pill, Avatar, Ico, Card, Modal, Field, Search } from './ui.jsx';
import { ENQ_STATUS, inr, lakh } from '../../appData.js';

const SRC = { Instagram: 'pink', WhatsApp: 'green', Website: 'info', Call: 'violet', Referral: 'warn' };
const STATUS_PILL = { new: ['New', 'info'], contacted: ['Contacted', 'grey'], proposal: ['Proposal sent', 'violet'], won: ['Won', 'ok'], lost: ['Lost', 'err'] };

export default function EnquiriesPage({ enquiries, setEnquiries, onConvert, say }) {
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(enquiries[0]?.id);
  const [adding, setAdding] = useState(false);
  const [source, setSource] = useState('all');
  const list = enquiries.filter((e) => (tab === 'all' || e.status === tab) && (source === 'all' || e.source === source) && `${e.name} ${e.type} ${e.phone} ${e.place}`.toLowerCase().includes(q.toLowerCase()));
  const cur = enquiries.find((e) => e.id === sel) || list[0];
  const newCount = enquiries.filter((e) => e.status === 'new').length;
  const set = (id, patch) => setEnquiries((l) => l.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  const open = (e) => { setSel(e.id); if (e.unread) set(e.id, { unread: false }); };

  const proposal = () => { set(cur.id, { status: 'proposal', log: [...(cur.log || []), ['📨', 'Proposal sent to ' + cur.name, 'Just now']] }); say(`Proposal sent to ${cur.name} on WhatsApp`); };
  const convert = () => { set(cur.id, { status: 'won', log: [...(cur.log || []), ['🎉', 'Converted to an event', 'Just now']] }); onConvert(cur); };
  const lost = () => { set(cur.id, { status: 'lost' }); say(`${cur.name} marked as lost`); };

  return (
    <div className="pg">
      <PageHead title="Enquiries" sub={`${newCount} new · ${enquiries.filter((e) => e.unread).length} waiting for your reply`}>
        <button type="button" className="d-btn" onClick={() => say('Import from a spreadsheet is coming soon')}>Import</button>
        <button type="button" className="d-btn primary" onClick={() => setAdding(true)}>+ Add enquiry</button>
      </PageHead>
      <div className="pg-row">
        <Tabs value={tab} onChange={setTab} items={ENQ_STATUS.map(([id, l]) => [id, l, id === 'all' ? enquiries.length : enquiries.filter((e) => e.status === id).length])} />
        <label className="sort-by">Source:
          <select className="ev-select" value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="all">All</option>
            {Object.keys(SRC).map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      </div>
      <div className="split">
        <section className="pg-card list-card">
          <Search value={q} onChange={setQ} placeholder="Search by name, event or phone…" />
          <div className="list">
            {list.map((e) => (
              <button key={e.id} type="button" className={`enq${cur && cur.id === e.id ? ' on' : ''}`} onClick={() => open(e)}>
                <Avatar name={e.name} size={38} />
                <span className="enq-main">
                  <b>{e.name}</b><small>{e.type} · {e.guests} guests</small>
                  <span className="enq-tags"><Pill kind={SRC[e.source]}>{e.source}</Pill><Pill kind="grey"><Emoji e="📅" size={12} />{e.date}</Pill><Pill kind="info">{lakh(e.budget)}</Pill></span>
                </span>
                <span className="enq-time">{e.time}</span>
                {e.unread && <i className="udot" />}
              </button>
            ))}
            {list.length === 0 && <p className="empty">No enquiries match.</p>}
          </div>
        </section>
        {cur ? (
          <section className="pg-card detail">
            <div className="who-head">
              <Avatar name={cur.name} size={52} />
              <div><h2>{cur.name}</h2><small>{cur.phone} · {cur.email}</small></div>
              <span className="chips"><Pill kind={STATUS_PILL[cur.status][1]}>{STATUS_PILL[cur.status][0]}</Pill><Pill kind={SRC[cur.source]}>{cur.source}</Pill></span>
            </div>
            <div className="sec-t">Event details</div>
            <div className="facts">
              {[[cur.emoji, 'Event type', cur.type], ['📅', 'Date', cur.date], ['👥', 'Guests', cur.guests], ['💰', 'Budget', inr(cur.budget)], ['📍', 'Location', cur.place], ['🏛️', 'Venue', cur.venue]].map(([e, l, v]) => (
                <div key={l} className="fact"><Ico e={e} tone="white" size={38} /><span><small>{l}</small><b>{v}</b></span></div>
              ))}
            </div>
            <div className="sec-t">Message</div>
            <div className="bubble">“{cur.msg}”<small>via {cur.source} · {cur.time === 'Yesterday' ? 'Yesterday' : `${cur.time} ago`}</small></div>
            <div className="sec-t">Activity</div>
            {[['📥', `Enquiry received from ${cur.source}`, cur.time === 'Yesterday' ? 'Yesterday' : `${cur.time} ago`], ['📋', `Suggested template: ${cur.type} – full checklist`, 'Automatic'], ...(cur.log || [])].map(([e, t, w], i) => (
              <div key={i} className="act"><Ico e={e} tone="grey" size={32} /><span>{t}<small>{w}</small></span></div>
            ))}
            <div className="detail-foot">
              {cur.status !== 'lost' && cur.status !== 'won' && <button type="button" className="d-btn danger" onClick={lost}>Mark as lost</button>}
              {cur.status === 'won' ? <Pill kind="ok">Converted to an event ✓</Pill> : (
                <>
                  <button type="button" className="d-btn primary" onClick={proposal}>{cur.status === 'proposal' ? 'Resend proposal' : 'Send proposal'}</button>
                  <button type="button" className="d-btn blue" onClick={convert}>Convert to event →</button>
                </>
              )}
            </div>
          </section>
        ) : <Card><p className="empty">Pick an enquiry to see the details.</p></Card>}
      </div>
      {adding && <AddEnquiry onClose={() => setAdding(false)} onAdd={(e) => { setEnquiries((l) => [e, ...l]); setSel(e.id); setTab('all'); setAdding(false); say('Enquiry added'); }} />}
    </div>
  );
}

function AddEnquiry({ onClose, onAdd }) {
  const [f, setF] = useState({ name: '', phone: '', type: 'Wedding', guests: '', date: '', budget: '', source: 'WhatsApp', msg: '' });
  const up = (k) => (e) => setF((o) => ({ ...o, [k]: e.target.value }));
  const ok = f.name.trim() && f.phone.trim();
  const add = () => ok && onAdd({
    id: 'q' + Date.now(), name: f.name.trim(), phone: f.phone.trim(), email: '—', type: f.type, emoji: f.type === 'Birthday' ? '🎂' : f.type === 'Conference' ? '🎤' : '💍',
    guests: Number(f.guests) || 0, date: f.date || 'Date not fixed', budget: Number(f.budget.replace(/[^\d]/g, '')) || 0, place: '—', venue: 'Not decided',
    source: f.source, time: 'Just now', status: 'new', unread: false, msg: f.msg.trim() || 'Added manually.',
  });
  return (
    <Modal size="lg" title="Add an enquiry" sub="For calls and walk-ins" onClose={onClose}
      footer={<><button type="button" className="d-btn" onClick={onClose}>Cancel</button><button type="button" className="d-btn primary" disabled={!ok} onClick={add}>Add enquiry</button></>}>
      <div className="fld-row"><Field label="Client name"><input autoFocus value={f.name} onChange={up('name')} /></Field><Field label="Phone"><input value={f.phone} onChange={up('phone')} placeholder="+91" /></Field></div>
      <div className="fld-row">
        <Field label="Event type"><select value={f.type} onChange={up('type')}><option>Wedding</option><option>Birthday</option><option>Conference</option><option>Engagement</option><option>Other</option></select></Field>
        <Field label="Source"><select value={f.source} onChange={up('source')}>{Object.keys(SRC).map((s) => <option key={s}>{s}</option>)}</select></Field>
      </div>
      <div className="fld-row"><Field label="Guests"><input inputMode="numeric" value={f.guests} onChange={up('guests')} /></Field><Field label="Budget (₹)"><input inputMode="numeric" value={f.budget} onChange={up('budget')} /></Field></div>
      <Field label="Date"><input value={f.date} onChange={up('date')} placeholder="e.g. Sat 18 Jan 2027" /></Field>
      <Field label="Notes"><textarea rows={3} value={f.msg} onChange={up('msg')} /></Field>
    </Modal>
  );
}
