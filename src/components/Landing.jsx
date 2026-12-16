import { useEffect, useRef, useState } from 'react';
import Clip, { media, reducedMotion } from './Clip.jsx';
import { Emoji } from './Emoji.jsx';
import './landing.css';

// Public marketing page. Layout and copy follow "3 – Hero section (Website)"
// in the Figma design file (Soft Silk theme).

const NAV = [
  ['Features', 'features'],
  ['Solutions', 'occasions'],
  ['Pricing', 'pricing'],
  ['Resources', 'faq'],
];

const FEATURES = [
  ['📥', 'Enquiry inbox', 'Capture enquiries from your website, Instagram and calls. Qualify them and turn them into events in a click.', 'lav'],
  ['✅', 'Smart checklists', 'Start every wedding, launch or fest from a ready checklist and track progress per event.', 'mint'],
  ['🤝', 'Vendor directory', 'Keep caterers, decorators and sound teams in one place, with ratings, rates and availability.', 'peach'],
  ['👥', 'Team & roles', 'Give owners, event managers and coordinators the right access and assign tasks with due dates.', 'lav'],
  ['💸', 'Budgets & payments', 'Track advances, vendor payouts and client payments. Know your margin before the event ends.', 'cream'],
  ['🔔', 'Approvals & alerts', 'Get CEO approvals, urgent alerts and WhatsApp notifications so nothing slips on the day.', 'lav'],
];

const STEPS = [
  ['Capture the enquiry', 'Log the client, date, guest count and budget. Eventora suggests the right checklist.'],
  ['Plan with your team', 'Assign tasks, confirm vendors and share approvals with owners in real time.'],
  ['Deliver & get paid', 'Run the day from your phone, close tasks and track every payment to the last rupee.'],
];

const SHOWCASE = [
  {
    tag: 'Checklists',
    title: 'Checklists that run themselves',
    body: 'Every event starts from a proven checklist. See what is done, what is late and who owns it — per event, per day.',
    points: ['Templates for weddings, launches and fests', 'Due dates and owners on every task', 'Progress bars your clients will love'],
    card: 'checklist',
  },
  {
    tag: 'Teams',
    title: 'Everyone knows exactly what to do',
    body: 'Owners, event managers and coordinators each see what matters to them. Assign work in seconds and get notified when it moves.',
    points: ['Role-based access for your whole crew', 'Assign tasks with WhatsApp alerts', 'Approvals from owners without the chase'],
    card: 'team',
  },
  {
    tag: 'Enquiries',
    title: 'Never lose an enquiry again',
    body: 'Every call, DM and form lands in one inbox. Qualify leads, send proposals and convert them to events in one click.',
    points: ['One inbox for every channel', 'Proposal and quote tracking', 'Follow-up reminders that actually work'],
    card: 'enquiry',
  },
];

const OCCASIONS = ['💍 Weddings', '🎤 Conferences', '🎂 Birthdays', '🎶 Music fests', '🚀 Launches', '🏝️ Offsites', '🎓 College fests', '🍽️ Private dinners'];

const QUOTES = [
  ['We plan 40+ weddings a season. Eventora gave every coordinator one place to see their tasks — our last-minute calls dropped by half.', 'Anjali Menon', 'Founder, Lumière Events', 'peach'],
  ['Vendor directory and payment tracking alone are worth it. I finally know which caterer is paid and who is still waiting.', 'Rahul Krishnan', 'CEO, Stagecraft', 'lav'],
  ['Approvals used to take days. Now the owner taps approve on the phone and the team moves on. Simple and beautiful.', 'Sneha Mathew', 'Event manager, Mehfil', 'mint'],
];

const PLANS = [
  { name: 'Starter', blurb: 'For solo planners getting organised.', price: [0, 0], per: '/ forever', cta: 'Get started free', items: ['Up to 3 active events', 'Enquiry inbox', 'Basic checklists', '1 team member'] },
  { name: 'Pro', blurb: 'For growing event teams.', price: [1499, 1199], per: '/ month', cta: 'Start 14-day free trial', popular: true, items: ['Unlimited events', 'Vendor directory', 'Budgets & payment tracking', 'Up to 10 team members', 'WhatsApp alerts'] },
  { name: 'Business', blurb: 'For agencies and venues.', price: null, cta: 'Talk to sales', items: ['Everything in Pro', 'Unlimited team members', 'Owner approvals & reports', 'Priority support & onboarding'] },
];

const FAQS = [
  ['Is Eventora free to start?', 'Yes. The Starter plan is free forever for up to 3 active events. No card needed.'],
  ['Can my whole team use it?', 'Yes. Invite owners, event managers and coordinators — each role sees exactly what they need, and tasks can be assigned to anyone on the team.'],
  ['Does it work on mobile?', 'Eventora works in any phone browser, so you can tick off tasks, approve budgets and check payments right from the venue floor.'],
  ['Can I import my vendors and clients?', 'Yes. Add vendors one by one or bring them in from a spreadsheet, and convert enquiries into events with all their details.'],
  ['Is my data safe?', 'Your workspace is private to your team, sign-in is secured with Google or email, and data is stored with encrypted connections.'],
];

const TRUSTED = [
  ['Lumière Events', ''], ['blossom & co.', 'script'], ['VENUEHAUS', 'caps'], ['Mehfil', ''], ['Kochi Crew', 'script'], ['Stagecraft', ''],
];

const FOOTER = [
  ['Product', ['Features', 'Pricing', 'Integrations', 'What’s new']],
  ['Solutions', ['Wedding planners', 'Agencies', 'Venues', 'Corporate teams']],
  ['Company', ['About', 'Careers', 'Contact', 'Blog']],
  ['Help', ['Help centre', 'Book a demo', 'Privacy', 'Terms']],
];

// Fade sections in as they scroll into view.
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const items = root.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8.2l2.6 2.6L12 5.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

function SectionHead({ tag, title, sub }) {
  return (
    <div className="lp-head rv">
      <span className="lp-tag">{tag}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

/* ---------- Small product cards used across the page ---------- */
function ChecklistCard() {
  return (
    <div className="lp-card">
      <div className="lp-card-head">
        <span className="lp-ico mint"><Emoji e="📋" size={24} /></span>
        <div><b>Wedding checklist</b><small>Template added for you</small></div>
      </div>
      <div className="lp-pills">
        <span className="pl green">✓ Venue</span><span className="pl green">✓ Catering</span><span className="pl grey">Decor</span>
      </div>
      <div className="lp-row"><small>12 of 18 items</small><b>66%</b></div>
      <div className="lp-bar"><i style={{ width: '66%' }} className="green" /></div>
    </div>
  );
}

function TeamCard() {
  const people = [['Rahul', 'Owner', 'lav', '/avatars/rahul.jpg'], ['Gopika', 'Event manager', 'peach', '/avatars/gopika.jpg'], ['Anjali', 'Team member', 'green', '/avatars/anjali.jpg']];
  return (
    <div className="lp-card">
      <div className="lp-card-head">
        <span className="lp-ico lav"><Emoji e="👥" size={24} /></span>
        <div><b>Your event team</b><small>3 roles · 14 people</small></div>
      </div>
      <ul className="lp-people">
        {people.map(([n, r, c, src]) => (
          <li key={n}><img src={src} alt="" /><span>{n}</span><em className={`pl ${c}`}>{r}</em></li>
        ))}
      </ul>
    </div>
  );
}

function EnquiryCard() {
  return (
    <div className="lp-card">
      <div className="lp-card-head">
        <span className="lp-ico lav"><Emoji e="📩" size={24} /></span>
        <div><b>New enquiry</b><small>Priya · Wedding · 250 guests</small></div>
      </div>
      <div className="lp-mini-grid">
        <div><small>Budget</small><b>₹4.5L</b></div>
        <div><small>Date</small><b>18 Jan</b></div>
      </div>
      <span className="pl peach lp-reply"><Emoji e="⏱" size={14} /> Reply within 2 h</span>
    </div>
  );
}

const SHOWCASE_CARDS = { checklist: ChecklistCard, team: TeamCard, enquiry: EnquiryCard };


// ---------- Hero: a wall of real events that opens on scroll ----------
const HERO_WORDS = ['wedding.', 'birthday.', 'music fest.', 'conference.', 'reception.'];
function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % HERO_WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return <span className="lp-rot"><span key={i} className="lp-rot-w">{HERO_WORDS[i]}</span></span>;
}

// Small Eventora cards that sit between the photos on the wall
const WALL_UI = {
  pay: () => (<><div className="w-head"><Emoji e="💸" size={18} /><b>Payment received</b></div><strong>₹1,20,000</strong><span className="pl green">✓ Paid · UPI</span></>),
  enq: () => (<><div className="w-head"><Emoji e="📩" size={18} /><b>New enquiry</b></div><small>Priya · Wedding</small><span className="pl lav">250 guests</span></>),
  task: () => (<><div className="w-head"><Emoji e="📋" size={18} /><b>Emma &amp; Ben</b></div><small>Checklist · 3 of 4 done</small><div className="lp-bar"><i className="vio" style={{ width: '75%' }} /></div></>),
  vendor: () => (<><div className="w-head"><Emoji e="🎧" size={18} /><b>Sound &amp; lights</b></div><small>Vendor · Calicut</small><span className="pl green">✓ Confirmed</span></>),
  team: () => (<><div className="w-head"><Emoji e="👥" size={18} /><b>Event team</b></div><span className="w-avs"><img src="/avatars/rahul.jpg" alt="" /><img src="/avatars/gopika.jpg" alt="" /><img src="/avatars/anjali.jpg" alt="" /><em>+11</em></span></>),
};

// Seven columns: photo (p), video (v) or Eventora card (u). Each column drifts on its own.
const WALL = [
  [['p', 'newlyweds'], ['u', 'pay'], ['p', 'stage'], ['p', 'sparkler']],
  [['p', 'ceiling'], ['v', 'birthday'], ['u', 'enq'], ['p', 'speaker']],
  [['p', 'gala'], ['p', 'cheers', 'tall'], ['u', 'vendor'], ['p', 'crowd']],
  [['v', 'wedding'], ['u', 'task'], ['p', 'decor'], ['p', 'conference']],
  [['p', 'dj'], ['p', 'toast'], ['u', 'team'], ['p', 'birthday']],
  [['u', 'enq'], ['v', 'festival'], ['p', 'newlyweds'], ['p', 'gala']],
  [['p', 'sparkler'], ['p', 'conference'], ['u', 'pay'], ['p', 'ceiling']],
];

function WallItem({ item, paused }) {
  const [kind, name, shape] = item;
  if (kind === 'u') { const Ui = WALL_UI[name]; return <div className="w-card w-ui"><Ui /></div>; }
  if (kind === 'v') return <div className="w-card w-media"><Clip name={name} paused={paused} /></div>;
  return <div className={`w-card w-media ${shape || ''}`}><img src={media(`${name}.jpg`)} alt="" loading="lazy" /></div>;
}

const OCCASION_CARDS = [['💍', 'Weddings', '250 guests · 3 days'], ['🎤', 'Conferences', '40 speakers'], ['🎂', 'Birthdays', 'Themes & decor'], ['🎶', 'Music fests', '3 stages · 48 vendors'], ['🚀', 'Launches', 'Run-of-show'], ['🏝️', 'Offsites', 'Flights for 24'], ['🍽️', 'Private dinners', 'Menus & tastings']];

function WallHero({ onStart, onDemo }) {
  const sec = useRef(null);
  const stage = useRef(null);
  const [paused, setPaused] = useState(false);
  const still = useRef(false);

  useEffect(() => {
    const el = sec.current; const st = stage.current;
    if (!el || !st) return undefined;
    still.current = reducedMotion();
    if (still.current) { st.style.setProperty('--p', '1'); st.classList.add('open'); return undefined; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (window.innerHeight * 0.75)));
      st.style.setProperty('--p', p.toFixed(3));
      st.classList.toggle('open', p > 0.55);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onMove = (e) => {
      st.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
      st.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    if (window.matchMedia('(pointer: fine)').matches) st.addEventListener('pointermove', onMove);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); st.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  // Tabbing into the hidden copy opens the hero so the focused button is visible
  const openForFocus = () => {
    const el = sec.current;
    if (!el || still.current || stage.current?.classList.contains('open')) return;
    window.scrollTo({ top: el.offsetTop + window.innerHeight * 0.75, behavior: 'smooth' });
  };

  const mid = (WALL.length - 1) / 2;
  return (
    <section className={`lp-wh ${paused ? 'paused' : ''}`} ref={sec} aria-label="Eventora – plan every event">
      <div className="lp-wh-stage" ref={stage}>
        <div className="lp-wall" aria-hidden="true">
          {WALL.map((col, i) => (
            <div key={i} className="lp-col" style={{ '--c': i - mid, '--ac': Math.abs(i - mid) / mid, '--dur': `${54 + (i % 3) * 12}s`, '--dir': i % 2 ? 'reverse' : 'normal' }}>
              <div className="lp-col-track">
                {[0, 1].map((d) => [...col, ...col].map((item, k) => <WallItem key={`${d}-${k}`} item={item} paused={paused} />))}
              </div>
            </div>
          ))}
        </div>
        <div className="lp-wh-veil" aria-hidden="true" />

        <div className="lp-wh-center">
          <div className="lp-wh-copy" onFocusCapture={openForFocus}>
            <span className="lp-wh-icon"><Emoji e="🎉" size={26} /></span>
            <p className="lp-wh-eyebrow">Event management for planners &amp; agencies</p>
            <h1 aria-label="Plan every event. Miss nothing."><span aria-hidden="true">Plan every <RotatingWord /><br />Miss nothing.</span></h1>
            <p className="lp-wh-sub">Enquiries, vendors, budgets and approvals in one calm workspace – so your team can run weddings, launches and festivals without the chaos.</p>
          </div>
          <div className="lp-wh-ctas">
            <button type="button" className="lp-btn dark lg lp-wh-main" onClick={onStart}>Start planning free</button>
            <button type="button" className="lp-btn ghost lg lp-wh-demo" onClick={onDemo} onFocus={openForFocus}><span className="play" aria-hidden="true">▶</span> Watch demo</button>
          </div>
        </div>

        <p className="lp-wh-hint" aria-hidden="true">Move to look around · scroll to open</p>
        <button type="button" className="lp-wh-pause" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span> {paused ? 'Play motion' : 'Pause motion'}
        </button>

        <div className="lp-wh-strip" aria-hidden="true">
          <div className="lp-wh-strip-track">
            {[0, 1].map((d) => OCCASION_CARDS.map(([e, t, s]) => (
              <div key={`${d}${t}`} className="lp-occ"><Emoji e={e} size={22} /><div><b>{t}</b><small>{s}</small></div></div>
            )))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Landing({ onStart, onLogin, loggedIn }) {
  const ref = useReveal();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jump = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="lp" ref={ref}>
      <header className={`lp-nav ${scrolled ? 'solid' : ''} ${menu ? 'open' : ''}`}>
        <div className="lp-wrap lp-nav-in">
          <button type="button" className="lp-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Eventora</button>
          <nav className="lp-links" aria-label="Main">
            {NAV.map(([label, id]) => (
              <button key={id} type="button" onClick={() => jump(id)}>{label}</button>
            ))}
          </nav>
          <div className="lp-nav-cta">
            <button type="button" className="lp-login" onClick={onLogin}>{loggedIn ? 'Open app' : 'Log in'}</button>
            <button type="button" className="lp-btn dark sm" onClick={onStart}>Get started free</button>
          </div>
          <button type="button" className="lp-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <WallHero onStart={onStart} onDemo={() => jump('how')} />

      {/* ---------- Trusted by ---------- */}
      <section className="lp-trust rv">
        <p>Trusted by wedding planners, agencies and venue teams</p>
        <div className="lp-wrap lp-logos">
          {TRUSTED.map(([n, c]) => <span key={n} className={c}>{n}</span>)}
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="lp-sec tint" id="features">
        <div className="lp-wrap">
          <SectionHead tag="Features" title={<>Everything your event team<br />needs, in one place</>}
            sub={<>Stop juggling spreadsheets, WhatsApp groups and sticky notes.<br />Eventora keeps every detail of every event together.</>} />
          <div className="lp-grid3">
            {FEATURES.map(([e, t, d, c], i) => (
              <article key={t} className="lp-feature rv" style={{ '--d': `${(i % 3) * 0.06}s` }}>
                <span className={`lp-ico ${c}`}><Emoji e={e} size={22} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="lp-sec" id="how">
        <div className="lp-wrap">
          <SectionHead tag="How it works" title={<>From first enquiry to final payout<br />in three steps</>} />
          <div className="lp-grid3">
            {STEPS.map(([t, d], i) => (
              <article key={t} className="lp-step rv" style={{ '--d': `${i * 0.06}s` }}>
                <span className="lp-num">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Product showcase ---------- */}
      <section className="lp-sec lp-show">
        <div className="lp-wrap">
          {SHOWCASE.map((s, i) => {
            const Card = SHOWCASE_CARDS[s.card];
            return (
              <div key={s.tag} className={`lp-show-row rv ${i % 2 ? 'flip' : ''}`}>
                <div className="lp-show-art"><Card /></div>
                <div className="lp-show-copy">
                  <span className="lp-tag">{s.tag}</span>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                  <ul className="lp-ticks">
                    {s.points.map((p) => <li key={p}><span><Tick /></span>{p}</li>)}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- Event types ---------- */}
      <section className="lp-sec tint" id="occasions">
        <div className="lp-wrap">
          <SectionHead tag="For every occasion" title="Built for every kind of event"
            sub={<>Weddings in Kochi, product launches in Bengaluru or a three-day<br />music fest — Eventora adapts to how you work.</>} />
          <div className="lp-grid3">
            <article className="lp-occ rv">
              <div className="lp-occ-art lav">
                <div className="lp-card sm">
                  <div className="lp-card-head"><span className="lp-ico orange"><Emoji e="🎤" size={20} /></span><div><b>Summer music fest</b><small>3 stages · 48 vendors</small></div></div>
                  <div className="lp-pills"><span className="pl green"><i className="dot g" /> On track</span><span className="pl lav">Day 2</span></div>
                </div>
              </div>
              <h3>Festivals &amp; concerts</h3>
              <p>Line-ups, stage crews, passes and sound vendors in one plan.</p>
            </article>
            <article className="lp-occ rv" style={{ '--d': '.06s' }}>
              <div className="lp-occ-art lav">
                <div className="lp-card sm">
                  <div className="lp-card-head"><span className="lp-ico orange"><Emoji e="🚀" size={20} /></span><div><b>Product launch</b><small>Thu, 14 Mar · 320 guests</small></div></div>
                  <div className="lp-row"><span className="lp-avs"><img src="/avatars/launch1.jpg" alt="" /><img src="/avatars/launch2.jpg" alt="" /><img src="/avatars/launch3.jpg" alt="" /></span><small>+12</small></div>
                  <div className="lp-row"><small>Run-of-show</small><b>80%</b></div>
                  <div className="lp-bar"><i style={{ width: '80%' }} className="orange" /></div>
                </div>
              </div>
              <h3>Product launches</h3>
              <p>Run press, venue, AV and guest lists on a tight deadline.</p>
            </article>
            <article className="lp-occ rv" style={{ '--d': '.12s' }}>
              <div className="lp-occ-art mint">
                <div className="lp-card sm">
                  <div className="lp-card-head"><span className="lp-ico orange"><Emoji e="🏝️" size={20} /></span><div><b>Team offsite</b><small>Goa · 3 days</small></div></div>
                  <ul className="lp-todo">
                    <li className="on">Venue booked</li><li className="on">Flights for 24</li><li>Day-2 agenda</li>
                  </ul>
                </div>
              </div>
              <h3>Corporate offsites</h3>
              <p>Travel, stay, agendas and team activities, sorted.</p>
            </article>
          </div>
          <div className="lp-occ-pills rv">
            {OCCASIONS.map((o) => {
              const [e, ...rest] = o.split(' ');
              return <span key={o}><Emoji e={e} size={14} /> {rest.join(' ')}</span>;
            })}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="lp-sec">
        <div className="lp-wrap">
          <SectionHead tag="Loved by event teams" title={<>“We stopped running events<br />from WhatsApp”</>} />
          <div className="lp-grid3 top">
            {QUOTES.map(([q, n, r, c], i) => (
              <figure key={n} className="lp-quote rv" style={{ '--d': `${i * 0.06}s` }}>
                <span className="lp-stars" aria-label="5 out of 5">★★★★★</span>
                <blockquote>{q}</blockquote>
                <figcaption><i className={`av ${c}`} /><div><b>{n}</b><small>{r}</small></div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section className="lp-sec tint" id="pricing">
        <div className="lp-wrap">
          <SectionHead tag="Pricing" title={<>Simple pricing that grows with<br />your team</>} sub="Start free. Upgrade when your calendar fills up." />
          <div className="lp-toggle rv" role="group" aria-label="Billing period">
            <button type="button" className={!yearly ? 'on' : ''} onClick={() => setYearly(false)}>Monthly</button>
            <button type="button" className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>Yearly · save 20%</button>
          </div>
          <div className="lp-plans">
            {PLANS.map((p, i) => (
              <article key={p.name} className={`lp-plan rv ${p.popular ? 'pop' : ''}`} style={{ '--d': `${i * 0.06}s` }}>
                <h3>{p.name} {p.popular && <span className="lp-badge">Most popular</span>}</h3>
                <p className="blurb">{p.blurb}</p>
                <div className="lp-price">
                  {p.price ? <><strong>₹{p.price[yearly ? 1 : 0].toLocaleString('en-IN')}</strong><span>{p.per}</span></> : <strong>Custom</strong>}
                </div>
                <button type="button" className={`lp-btn ${p.popular ? 'white' : 'violet'} block`} onClick={onStart}>{p.cta}</button>
                <ul>
                  {p.items.map((it) => <li key={it}><Tick />{it}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="lp-sec" id="faq">
        <div className="lp-wrap narrow">
          <SectionHead tag="FAQ" title="Questions, answered" />
          <div className="lp-faq">
            {FAQS.map(([q, a], i) => (
              <div key={q} className={`lp-qa rv ${open === i ? 'open' : ''}`}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  {q}<span aria-hidden="true">{open === i ? '–' : '+'}</span>
                </button>
                {open === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="lp-cta-sec">
        <div className="lp-wrap">
          <div className="lp-cta rv">
            <h2>Your next event, without the chaos.</h2>
            <p>Join event teams who plan, assign and get paid in one workspace.<br />Set up in under 5 minutes.</p>
            <div className="lp-cta-btns">
              <button type="button" className="lp-btn dark" onClick={onStart}>Start free</button>
              <button type="button" className="lp-btn outline" onClick={onStart}>Book a demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="lp-foot">
        <div className="lp-wrap">
          <div className="lp-foot-top">
            <div className="lp-foot-brand">
              <span className="lp-logo static">Eventora</span>
              <p>The workspace for event teams. Plan<br />every event, miss nothing.</p>
            </div>
            {FOOTER.map(([h, links]) => (
              <div key={h} className="lp-foot-col">
                <b>{h}</b>
                {links.map((l) => <a key={l} href="#top" onClick={(e) => e.preventDefault()}>{l}</a>)}
              </div>
            ))}
          </div>
          <div className="lp-foot-bot">
            <span>© 2026 Eventora. Made in Kerala.</span>
            <span>Instagram · LinkedIn · YouTube</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
