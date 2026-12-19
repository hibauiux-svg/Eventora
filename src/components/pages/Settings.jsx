import { photoFor } from '../../avatars.js';
import { useState } from 'react';
import { Emoji } from '../Emoji.jsx';
import { PageHead, Avatar, Card, Field, Toggle, Tabs, Ico } from './ui.jsx';

const MENU = [['profile', '👤', 'Profile'], ['workspace', '🏢', 'Workspace'], ['team', '👥', 'Team & roles'], ['notifications', '🔔', 'Notifications'], ['billing', '💳', 'Billing & plan'], ['integrations', '🔌', 'Integrations'], ['security', '🔒', 'Security']];
const PREFS = [['wa', 'WhatsApp alerts', 'Urgent changes and approvals on WhatsApp'], ['email', 'Email summary', 'Daily summary of your events at 8 AM'], ['pay', 'Payment updates', 'When a client pays or a payout is sent'], ['news', 'Product news', 'Tips and new features from Eventora']];

export function SettingsPage({ form, role, onSave, say }) {
  const [tab, setTab] = useState('profile');
  const [f, setF] = useState({ name: form.name || 'Gopika', email: form.email || '', phone: form.phone ? `${form.countryCode} ${form.phone}` : '', lang: 'English', tz: 'India (GMT+5:30)' });
  const [prefs, setPrefs] = useState({ wa: true, email: true, pay: true, news: false });
  const dirty = f.name !== (form.name || 'Gopika') || f.email !== (form.email || '');
  const up = (k) => (e) => setF((o) => ({ ...o, [k]: e.target.value }));
  const item = MENU.find(([id]) => id === tab);
  const showPrefs = tab === 'profile' || tab === 'notifications';
  return (
    <div className="pg">
      <PageHead title="Settings" sub="Manage your profile, workspace and notifications" />
      <div className="set">
        <section className="pg-card set-menu">
          {MENU.map(([id, e, l]) => <button key={id} type="button" className={tab === id ? 'on' : ''} onClick={() => setTab(id)}><Emoji e={e} size={16} />{l}</button>)}
        </section>
        <Card title={item[2]} sub={tab === 'profile' ? 'This is how your team sees you' : tab === 'notifications' ? 'Choose how Eventora reaches you' : undefined}>
          {tab === 'profile' && (
            <>
              <div className="prof">
                <img className="av" src={photoFor(f.name) || '/avatar.png'} alt="" style={{ width: 72, height: 72 }} />
                <div><b>{f.name || 'Your name'}</b><small>{role.title}</small></div>
                <button type="button" className="d-btn" onClick={() => say('Photo upload is coming soon')}>Change photo</button>
              </div>
              <div className="fld-row">
                <Field label="Full name"><input value={f.name} onChange={up('name')} /></Field>
                <Field label="Email"><input type="email" value={f.email} onChange={up('email')} /></Field>
                <Field label="Phone (WhatsApp)"><input value={f.phone} onChange={up('phone')} /></Field>
                <Field label="Role"><span className="locked"><input value={role.title} disabled /><Emoji e="🔒" size={13} /></span></Field>
                <Field label="Language"><select value={f.lang} onChange={up('lang')}><option>English</option><option>മലയാളം</option><option>हिन्दी</option></select></Field>
                <Field label="Time zone"><select value={f.tz} onChange={up('tz')}><option>India (GMT+5:30)</option><option>UAE (GMT+4)</option><option>UK (GMT+0)</option></select></Field>
              </div>
            </>
          )}
          {showPrefs && (
            <>
              {tab === 'profile' && <div className="sec-t" style={{ margin: '22px 0 12px', paddingTop: 18, borderTop: '1px solid #e8ebf0' }}>Notifications</div>}
              <div className="prefs">
                {PREFS.map(([id, t, d]) => (
                  <div key={id} className="pref"><span><b>{t}</b><small>{d}</small></span><Toggle label={t} on={prefs[id]} onChange={(v) => { setPrefs((p) => ({ ...p, [id]: v })); say(`${t} ${v ? 'on' : 'off'}`); }} /></div>
                ))}
              </div>
            </>
          )}
          {!showPrefs && (
            <div className="soon"><Ico e={item[1]} size={56} /><b>{item[2]} settings</b><span>This section is on its way.</span></div>
          )}
          {tab === 'profile' && (
            <div className="set-foot">
              <button type="button" className="d-btn" disabled={!dirty} onClick={() => setF((o) => ({ ...o, name: form.name || 'Gopika', email: form.email || '' }))}>Cancel</button>
              <button type="button" className="d-btn primary" disabled={!dirty || !f.name.trim()} onClick={() => { onSave({ name: f.name.trim(), email: f.email.trim() }); say('Profile saved'); }}>Save changes</button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export function NotificationsPanel({ items, setItems, onClose, onAction }) {
  const [tab, setTab] = useState('all');
  const list = items.filter((n) => tab === 'all' || (tab === 'unread' ? n.unread : n.kind === 'approval'));
  const read = (id) => setItems((l) => l.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  return (
    <>
      <div className="notif-bg" onClick={onClose} />
      <div className="notif" role="dialog" aria-label="Notifications">
        <div className="notif-head">
          <h2>Notifications</h2>
          <button type="button" className="link" onClick={() => setItems((l) => l.map((n) => ({ ...n, unread: false })))}>Mark all as read</button>
        </div>
        <Tabs small value={tab} onChange={setTab} items={[['all', 'All'], ['unread', 'Unread', items.filter((n) => n.unread).length], ['approval', 'Approvals', items.filter((n) => n.kind === 'approval').length]]} />
        <div className="notif-list">
          {list.map((n) => (
            <div key={n.id} className={`nitem${n.unread ? ' unread' : ''}`} onClick={() => read(n.id)}>
              <Ico e={n.icon} tone={n.tone} size={40} />
              <div>
                <b>{n.title}</b><p>{n.text}</p>
                {n.actions && (
                  <div className="acts">
                    {n.actions.map(([l, a], i) => (
                      <button key={l} type="button" className={`d-btn sm${i === 0 ? ' primary' : ''}`} onClick={(e) => { e.stopPropagation(); read(n.id); onAction(a, n); }}>{l}</button>
                    ))}
                  </div>
                )}
              </div>
              <time>{n.time}</time>
              {n.unread && <i className="udot" />}
            </div>
          ))}
          {list.length === 0 && <p className="empty">You’re all caught up.</p>}
        </div>
        <div className="notif-foot"><button type="button" className="link" onClick={onClose}>Close</button></div>
      </div>
    </>
  );
}
