import { useState } from 'react';
import { PageHead, Tabs, Pill, Avatar, Ico, Card, Modal, Field } from './ui.jsx';
import { inr } from '../../appData.js';
import { Emoji } from '../Emoji.jsx';

const WD_PILL = { Processing: 'warn', Completed: 'ok', Failed: 'err' };

export function WithdrawsPage({ balance, setBalance, withdrawals, setWithdrawals, say }) {
  const [open, setOpen] = useState(false);
  const [amt, setAmt] = useState('');
  const [acct, setAcct] = useState('HDFC ••4821');
  const [range, setRange] = useState('30');
  const n = Number(amt.replace(/[^\d]/g, ''));
  const processing = withdrawals.filter((w) => w[4] === 'Processing');
  const thisMonth = withdrawals.filter((w) => w[1].includes('Nov') && w[4] === 'Completed');
  const submit = () => {
    const id = `#WD-${1049 + withdrawals.length - 6}`;
    setWithdrawals((l) => [[id, 'Today', n, acct, 'Processing'], ...l]);
    setBalance((b) => b - n); setOpen(false); setAmt('');
    say(`${inr(n)} on its way to ${acct} · usually within 2 hours`);
  };
  return (
    <div className="pg">
      <PageHead title="Withdraws" sub="Move your earnings to your bank account">
        <select className="ev-select btn-select" value={range} onChange={(e) => setRange(e.target.value)} aria-label="Withdraw history period">
          <option value="30">Withdraw history</option><option value="all">All withdrawals</option>
        </select>
      </PageHead>
      <div className="fin-top">
        <div className="balance">
          <small>Available balance</small>
          <strong>{inr(balance)}</strong>
          <em>Updated just now</em>
          <div className="btns">
            <button type="button" className="d-btn" onClick={() => setOpen(true)}>Withdraw funds</button>
            <button type="button" className="d-btn ghost" onClick={() => say('Adding a bank account is coming soon')}>Add bank</button>
          </div>
        </div>
        <div className="pg-card mini"><Ico e="⏳" tone="amber" size={44} /><small>In processing</small><b>{inr(processing.reduce((s, w) => s + w[2], 0))}</b><em>{processing.length} request{processing.length === 1 ? '' : 's'}</em></div>
        <div className="pg-card mini"><Ico e="✅" tone="green" size={44} /><small>Withdrawn this month</small><b>{inr(thisMonth.reduce((s, w) => s + w[2], 0))}</b><em>{thisMonth.length} transfers</em></div>
      </div>
      <div className="fin-row">
        <Card className="bank-card" title="Bank account" sub="Payouts go to this account">
          <div className="bankcard">
            <div className="pg-row"><b>HDFC Bank</b><Pill kind="info">Primary</Pill></div>
            <strong>•••• •••• 4821</strong>
            <small>Eventora Events Pvt Ltd</small>
          </div>
          <div style={{ marginTop: 8 }}>
            <div className="kv"><span>IFSC</span><b>HDFC0001234</b></div>
            <div className="kv"><span>Account type</span><b>Current</b></div>
            <div className="kv" style={{ border: 0 }}><span>Payout schedule</span><b>Instant · within 2 hrs</b></div>
          </div>
          <button type="button" className="d-btn full add-acct" onClick={() => say('Adding a bank account is coming soon')}>+ Add another account</button>
        </Card>
        <Card title="Withdrawal history" sub={range === '30' ? 'Last 30 days' : 'All time'} link={range === '30' ? 'View all' : 'Last 30 days'} onLink={() => setRange((r) => (r === '30' ? 'all' : '30'))}>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Request ID</th><th>Date</th><th>Amount</th><th>To</th><th>Status</th></tr></thead>
              <tbody>
                {withdrawals.map(([id, d, a, to, s]) => (
                  <tr key={id}><td className="strong">{id}</td><td className="muted">{d}</td><td className="strong">{inr(a)}</td><td className="muted">{to}</td><td><Pill kind={WD_PILL[s]}>{s}</Pill></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      {open && (
        <Modal title="Withdraw funds" sub={`Available: ${inr(balance)}`} onClose={() => setOpen(false)}
          footer={<><button type="button" className="d-btn" onClick={() => setOpen(false)}>Cancel</button><button type="button" className="d-btn primary" disabled={!n || n > balance} onClick={submit}>Withdraw {n ? inr(n) : ''}</button></>}>
          <Field label="Amount (₹)"><input autoFocus inputMode="numeric" placeholder="25,000" value={amt} onChange={(e) => setAmt(e.target.value)} /></Field>
          <div className="chips">{[25000, 50000, 100000].map((v) => <button key={v} type="button" className="chip-btn" onClick={() => setAmt(String(v))}>{inr(v)}</button>)}<button type="button" className="chip-btn" onClick={() => setAmt(String(balance))}>All</button></div>
          {n > balance && <span className="err-t">That’s more than your available balance.</span>}
          <Field label="To account"><select value={acct} onChange={(e) => setAcct(e.target.value)}><option>HDFC ••4821</option><option>SBI ••2210</option></select></Field>
        </Modal>
      )}
    </div>
  );
}

export function PaymentsPage({ payments, setPayments, setBalance, say }) {
  const [tab, setTab] = useState('pending');
  const list = payments.filter((p) => p.status === tab);
  const [sel, setSel] = useState(null);
  const cur = list.find((p) => p.id === sel) || list[0];
  const n = (s) => payments.filter((p) => p.status === s).length;
  const decide = (p, status) => {
    setPayments((l) => l.map((x) => (x.id === p.id ? { ...x, status } : x)));
    if (status === 'confirmed') { setBalance((b) => b + p.amount); say(`${inr(p.amount)} from ${p.who} confirmed · added to balance`); }
    else say(`Payment from ${p.who} rejected · client notified`);
  };
  return (
    <div className="pg">
      <PageHead title="Payment confirmation" sub="Check client payments before they are marked as paid">
        <button type="button" className="d-btn" onClick={() => say('Exported payments.csv')}>Export</button>
      </PageHead>
      <Tabs value={tab} onChange={(t) => { setTab(t); setSel(null); }} items={[['pending', 'To confirm', n('pending')], ['confirmed', 'Confirmed', n('confirmed')], ['rejected', 'Rejected', n('rejected')]]} />
      <div className="pay-split">
        <div className="pay-list">
          {list.length === 0 && <Card><p className="empty">All caught up – nothing to confirm.</p></Card>}
          {list.map((p) => (
            <article key={p.id} className={`pay${cur && cur.id === p.id ? ' on' : ''}`} onClick={() => setSel(p.id)}>
              <div className="pay-top">
                <Avatar name={p.who} size={40} />
                <div><b>{p.who}</b><small>{p.event}</small></div>
                <div className="amt"><b>{inr(p.amount)}</b><small>{p.note}</small></div>
              </div>
              <div className="pay-bot">
                <Pill kind={p.method === 'UPI' ? 'violet' : 'info'}>{p.method}</Pill>
                <span className="ref">{p.ref}</span>
                <span className="when"><Emoji e="🧾" size={12} /> Receipt · {p.when}</span>
                {p.status === 'pending' ? (
                  <span className="btns">
                    <button type="button" className="d-btn danger" onClick={(e) => { e.stopPropagation(); decide(p, 'rejected'); }}>Reject</button>
                    <button type="button" className="d-btn primary" onClick={(e) => { e.stopPropagation(); decide(p, 'confirmed'); }}>Confirm</button>
                  </span>
                ) : <span className="btns"><Pill kind={p.status === 'confirmed' ? 'ok' : 'err'}>{p.status === 'confirmed' ? 'Confirmed' : 'Rejected'}</Pill></span>}
              </div>
            </article>
          ))}
        </div>
        {cur && (
          <Card className="receipt-card" title="Receipt preview" sub={`${cur.who} · ${cur.method}`}>
            <div className="receipt">
              <div className="receipt-in">
                <Ico e="✅" tone="green" size={46} />
                <b style={{ marginTop: 8 }}>Payment successful</b>
                <strong>{inr(cur.amount)}</strong>
                <div className="kv"><span>To</span><b>Eventora Events</b></div>
                <div className="kv"><span>From</span><b>{cur.who}</b></div>
                <div className="kv"><span>Reference</span><b>{cur.ref.replace(/^(UTR|NEFT|Cheque no\.) /, '')}</b></div>
                <div className="kv"><span>Date</span><b>{cur.when}</b></div>
              </div>
            </div>
            <div className="checks">
              <b className="sm-t">Match check</b>
              {cur.status === 'rejected'
                ? <div><i style={{ background: '#fdecec', color: '#dc2626' }}>!</i>Sender not found in client list</div>
                : ['Amount matches invoice', 'Paid to Eventora account', 'Reference not used before'].map((t) => <div key={t}><i>✓</i>{t}</div>)}
            </div>
            {cur.status === 'pending' && <button type="button" className="d-btn primary full" onClick={() => decide(cur, 'confirmed')}>Confirm {inr(cur.amount)}</button>}
          </Card>
        )}
      </div>
    </div>
  );
}
