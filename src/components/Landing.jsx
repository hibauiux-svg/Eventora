import { useEffect, useRef, useState } from 'react';
import { Emoji } from './Emoji.jsx';
import './landing.css';

// Public marketing page (Midnight Silk theme). Content follows the
// "Website – Home" page in Figma.

const NAV = [
  ['Features', 'features'],
  ['How it works', 'how'],
  ['Occasions', 'occasions'],
  ['Pricing', 'pricing'],
  ['FAQ', 'faq'],
];

const FEATURES = [
  ['📥', 'Enquiry inbox', 'Capture enquiries from your website, Instagram and calls. Qualify them and turn them into events in a click.'],
  ['✅', 'Smart checklists', 'Start every wedding, launch or fest from a ready checklist and track progress per event.'],
  ['🤝', 'Vendor directory', 'Keep caterers, decorators and sound teams in one place, with ratings, rates and availability.'],
  ['👥', 'Team & roles', 'Give owners, event managers and coordinators the right access and assign tasks with due dates.'],
  ['💸', 'Budgets & payments', 'Track advances, vendor payouts and client payments. Know your margin before the event ends.'],
  ['🔔', 'Approvals & alerts', 'Get CEO approvals, urgent alerts and WhatsApp notifications so nothing slips on the day.'],
];

const STEPS = [
  ['Capture the enquiry', 'Log the client, date, guest count and budget. Eventora suggests the right checklist.'],
  ['Plan with your team', 'Assign tasks, confirm vendors and share approvals with owners in real time.'],
  ['Deliver & get paid', 'Run the day from your phone, close tasks and track every payment to the last rupee.'],
];

const OCCASIONS = ['💍 Weddings', '🎤 Conferences', '🎂 Birthdays', '🎶 Music fests', '🚀 Launches', '🏝️ Offsites', '🎓 College fests', '🍽️ Private dinners'];

const QUOTES = [
  ['“We stopped running events from WhatsApp”', 'We plan 40+ weddings a season. Eventora gave every coordinator one place to see their tasks — our last-minute calls dropped by half.', 'Anjali Menon', 'Founder, Lumière Events', '/avatars/anjali.jpg'],
  ['“I finally know who is paid”', 'Vendor directory and payment tracking alone are worth it. I finally know which caterer is paid and who is still waiting.', 'Rahul Krishnan', 'CEO, Stagecraft', '/avatars/rahul.jpg'],
  ['“Approvals in one tap”', 'Approvals used to take days. Now the owner taps approve on the phone and the team moves on. Simple and beautiful.', 'Sneha Mathew', 'Event manager, Mehfil', '/avatars/gopika.jpg'],
];

const PLANS = [
  { name: 'Starter', blurb: 'For solo planners getting organised.', price: [0, 0], cta: 'Get started free', items: ['Up to 3 active events', 'Enquiry inbox', 'Basic checklists', '1 team member'] },
  { name: 'Pro', blurb: 'For growing event teams.', price: [1499, 1199], cta: 'Start 14-day free trial', popular: true, items: ['Unlimited events', 'Vendor directory', 'Budgets & payment tracking', 'Up to 10 team members', 'WhatsApp alerts'] },
  { name: 'Business', blurb: 'For agencies and venues.', price: null, cta: 'Talk to sales', items: ['Everything in Pro', 'Unlimited team members', 'Owner approvals & reports', 'Priority support & onboarding'] },
];

const FAQS = [
  ['Is Eventora free to start?', 'Yes. The Starter plan is free forever for up to 3 active events. No card needed.'],
  ['Can my whole team use it?', 'Yes. Invite owners, event managers and coordinators — each role sees exactly what they need, and tasks can be assigned to anyone on the team.'],
  ['Does it work on mobile?', 'Eventora works in any phone browser, so you can tick off tasks, approve budgets and check payments right from the venue floor.'],
  ['Can I import my vendors and clients?', 'Yes. Add vendors one by one or bring them in from a spreadsheet, and convert enquiries into events with all their details.'],
  ['Is my data safe?', 'Your workspace is private to your team, sign-in is secured with Google or email, and data is stored with encrypted connections.'],
];

const TRUSTED = ['Lumière Events', 'blossom & co.', 'VENUEHAUS', 'Mehfil', 'Kochi Crew', 'Stagecraft'];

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

function Confetti() {
  // Fixed pieces so the layout is stable between renders.
  const pieces = [
    [4, 22, 'c-lav', 0], [12, 94, 'c-gold', 2.2], [27, 9, 'c-coral', 1.1], [40, 95, 'c-lav', 3.4],
    [48, 12, 'c-mint', 0.6], [58, 6, 'c-gold', 2.8], [52, 90, 'c-lav', 1.7], [74, 12, 'c-coral', 4.1],
    [86, 92, 'c-mint', 0.3], [96, 40, 'c-gold', 2.5], [97, 80, 'c-lav', 3.9], [2, 70, 'c-coral', 1.4],
  ];
  return (
    <div className="lp-confetti" aria-hidden="true">
      {pieces.map(([x, y, c, d], i) => (
        <i key={i} className={`${c} ${i % 3 === 0 ? 'round' : i % 3 === 1 ? 'bar' : 'tri'}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
      ))}
      {[[36, 14, 0], [47, 40, 1.2], [92, 62, 2.1], [88, 14, 0.7], [3, 48, 1.8]].map(([x, y, d], i) => (
        <svg key={`s${i}`} className="spark" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} viewBox="0 0 24 24">
          <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
        </svg>
      ))}
    </div>
  );
}

function Logo({ onClick }) {
  return <button type="button" className="lp-logo" onClick={onClick}>Eventora</button>;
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
      {/* ---------- Nav ---------- */}
      <header className={`lp-nav ${scrolled ? 'solid' : ''} ${menu ? 'open' : ''}`}>
        <div className="lp-wrap lp-nav-in">
          <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          <nav className="lp-links">
            {NAV.map(([label, id]) => (
              <button type="button" key={id} onClick={() => jump(id)}>{label}</button>
            ))}
          </nav>
          <div className="lp-nav-cta">
            {loggedIn ? (
              <button type="button" className="lp-btn light sm" onClick={onStart}>Open dashboard</button>
            ) : (
              <>
                <button type="button" className="lp-login" onClick={onLogin}>Log in</button>
                <button type="button" className="lp-btn light sm" onClick={onStart}>Get started free</button>
              </>
            )}
          </div>
          <button type="button" className="lp-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <span /><span />
          </button>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="lp-hero">
        <div className="lp-glow g1" aria-hidden="true" />
        <div className="lp-glow g2" aria-hidden="true" />
        <Confetti />
        <div className="lp-wrap lp-hero-in">
          <div className="lp-hero-copy">
            <span className="lp-tag rise" style={{ '--d': '0s' }}>
              <span className="pulse" /> New · Vendor directory & WhatsApp alerts
            </span>
            <h1 className="rise" style={{ '--d': '.08s' }}>
              <span className="l1">Plan every event.</span>
              <span className="lp-script">
                Miss nothing.
                <svg className="lp-squiggle" viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 15 C 50 3, 90 21, 140 11 S 230 3, 296 12" />
                </svg>
              </span>
            </h1>
            <p className="rise" style={{ '--d': '.16s' }}>
              Eventora brings enquiries, vendors, budgets and approvals into one calm workspace, so your team can run weddings, launches and festivals without the chaos.
            </p>
            <div className="lp-hero-btns rise" style={{ '--d': '.24s' }}>
              <button type="button" className="lp-btn light" onClick={onStart}>
                Start free – it takes a minute <span className="arr">→</span>
              </button>
              <button type="button" className="lp-btn ghost" onClick={() => jump('how')}>
                <span className="play">▶</span> See how it works
              </button>
            </div>
            <div className="lp-proof rise" style={{ '--d': '.32s' }}>
              <div className="lp-faces">
                {['anjali', 'rahul', 'gopika', 'launch1'].map((n) => <img key={n} src={`/avatars/${n}.jpg`} alt="" />)}
              </div>
              <div>
                <div className="stars">★★★★★</div>
                <small>Loved by planners, caterers and decor teams</small>
              </div>
            </div>
          </div>

          <div className="lp-hero-art rise" style={{ '--d': '.2s' }}>
            <div className="lp-shot">
              <img src="/landing/dashboard.jpg" alt="Eventora dashboard showing upcoming events, alerts and task assignment" />
            </div>
            <div className="lp-float f1">
              <span className="fi"><Emoji e="🎧" size={26} /></span>
              <div>
                <b>Sound & lights</b>
                <small>Vendor · Calicut</small>
                <div className="chips"><em className="ok">✓ Confirmed</em><em>Day 1 & 2</em></div>
              </div>
            </div>
            <div className="lp-float f2">
              <span className="fi green"><Emoji e="💵" size={26} /></span>
              <div>
                <b>Payment received</b>
                <small>Emma & Ben · Advance</small>
                <strong>₹1,20,000 <em className="ok">✓ Paid</em></strong>
              </div>
            </div>
            <div className="lp-float f3">
              <Emoji e="🎉" size={22} /> <span>Wedding checklist <b>90%</b></span>
            </div>
          </div>
        </div>
        <div className="lp-wrap lp-ticks rise" style={{ '--d': '.4s' }}>
          {['Enquiry checklists', 'Vendor directory', 'Approvals & tasks', 'Payment tracking'].map((t) => <span key={t}>✓ {t}</span>)}
        </div>
      </section>

      {/* ---------- Trusted by ---------- */}
      <section className="lp-trust">
        <div className="lp-wrap">
          <p className="rv">Trusted by wedding planners, agencies and venue teams</p>
          <div className="lp-marquee" aria-label={TRUSTED.join(', ')}>
            <div className="track">
              {[...TRUSTED, ...TRUSTED].map((t, i) => <span key={i} aria-hidden={i >= TRUSTED.length}>{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="lp-sec" id="features">
        <div className="lp-wrap">
          <div className="lp-head rv">
            <span className="lp-eyebrow">Features</span>
            <h2>Everything your event team needs, <i>in one place</i></h2>
            <p>Stop juggling spreadsheets, WhatsApp groups and sticky notes. Eventora keeps every detail of every event together.</p>
          </div>
          <div className="lp-feats">
            {FEATURES.map(([e, t, d], i) => (
              <article className="lp-feat rv" key={t} style={{ '--d': `${(i % 3) * 0.08}s` }}>
                <span className="lp-ico"><Emoji e={e} size={28} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="lp-sec lp-how" id="how">
        <div className="lp-wrap">
          <div className="lp-head rv">
            <span className="lp-eyebrow">How it works</span>
            <h2>From first enquiry to final payout <i>in three steps</i></h2>
          </div>
          <ol className="lp-steps">
            {STEPS.map(([t, d], i) => (
              <li className="rv" key={t} style={{ '--d': `${i * 0.1}s` }}>
                <span className="num">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Occasions ---------- */}
      <section className="lp-sec" id="occasions">
        <div className="lp-wrap">
          <div className="lp-head rv">
            <span className="lp-eyebrow">For every occasion</span>
            <h2>Built for every kind of <i>celebration</i></h2>
            <p>Weddings in Kochi, product launches in Bengaluru or a three-day music fest — Eventora adapts to how you work.</p>
          </div>
          <div className="lp-occ">
            <article className="lp-occ-card rv">
              <div className="mini">
                <div className="mini-h"><span className="fi"><Emoji e="🎤" size={22} /></span><div><b>Summer music fest</b><small>3 stages · 48 vendors</small></div></div>
                <div className="chips"><em className="ok">● On track</em><em>Day 2</em></div>
              </div>
              <h3>Festivals & concerts</h3>
              <p>Line-ups, stage crews, passes and sound vendors in one plan.</p>
            </article>
            <article className="lp-occ-card rv" style={{ '--d': '.08s' }}>
              <div className="mini">
                <div className="mini-h"><span className="fi"><Emoji e="🚀" size={22} /></span><div><b>Product launch</b><small>Thu, 14 Mar · 320 guests</small></div></div>
                <div className="mini-row"><small>Run-of-show</small><b>80%</b></div>
                <div className="mini-bar"><i style={{ width: '80%' }} /></div>
              </div>
              <h3>Product launches</h3>
              <p>Run press, venue, AV and guest lists on a tight deadline.</p>
            </article>
            <article className="lp-occ-card rv" style={{ '--d': '.16s' }}>
              <div className="mini">
                <div className="mini-h"><span className="fi"><Emoji e="🏝️" size={22} /></span><div><b>Team offsite</b><small>Goa · 3 days</small></div></div>
                <ul className="mini-list"><li className="done">Venue booked</li><li className="done">Flights for 24</li><li>Day-2 agenda</li></ul>
              </div>
              <h3>Corporate offsites</h3>
              <p>Travel, stay, agendas and team activities, sorted.</p>
            </article>
          </div>
          <div className="lp-chips rv">
            {OCCASIONS.map((o) => {
              const [e, ...rest] = o.split(' ');
              return <span key={o}><Emoji e={e} size={18} /> {rest.join(' ')}</span>;
            })}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="lp-sec lp-quotes">
        <div className="lp-wrap">
          <div className="lp-head rv">
            <span className="lp-eyebrow">Loved by event teams</span>
            <h2>Planners breathe <i>a little easier</i></h2>
          </div>
          <div className="lp-qgrid">
            {QUOTES.map(([h, q, n, r, img], i) => (
              <figure className="lp-q rv" key={n} style={{ '--d': `${i * 0.08}s` }}>
                <div className="stars">★★★★★</div>
                <h3>{h}</h3>
                <blockquote>{q}</blockquote>
                <figcaption><img src={img} alt="" /><span><b>{n}</b><small>{r}</small></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section className="lp-sec" id="pricing">
        <div className="lp-wrap">
          <div className="lp-head rv">
            <span className="lp-eyebrow">Pricing</span>
            <h2>Pricing that <i>grows with you</i></h2>
            <p>Start free. Upgrade when your calendar fills up.</p>
            <div className="lp-toggle" role="group" aria-label="Billing period">
              <button type="button" className={!yearly ? 'on' : ''} onClick={() => setYearly(false)}>Monthly</button>
              <button type="button" className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>Yearly <em>save 20%</em></button>
            </div>
          </div>
          <div className="lp-plans">
            {PLANS.map((p, i) => (
              <article className={`lp-plan rv ${p.popular ? 'pop' : ''}`} key={p.name} style={{ '--d': `${i * 0.08}s` }}>
                {p.popular && <span className="lp-badge">✨ Most popular</span>}
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <div className="price">
                  {p.price ? (
                    <><b>₹{(yearly ? p.price[1] : p.price[0]).toLocaleString('en-IN')}</b><small>{p.price[0] ? ' / month' : ' / forever'}</small></>
                  ) : <b>Custom</b>}
                </div>
                <button type="button" className={`lp-btn ${p.popular ? 'light' : 'dark'} full`} onClick={onStart}>{p.cta}</button>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="lp-sec lp-faq" id="faq">
        <div className="lp-wrap narrow">
          <div className="lp-head rv">
            <span className="lp-eyebrow">FAQ</span>
            <h2>Questions, <i>answered</i></h2>
          </div>
          <div className="lp-qa rv">
            {FAQS.map(([q, a], i) => (
              <div className={`item ${open === i ? 'open' : ''}`} key={q}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  {q}<span className="pm" aria-hidden="true" />
                </button>
                <div className="ans"><p>{a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="lp-cta-wrap">
        <div className="lp-wrap">
          <div className="lp-cta rv">
            <Confetti />
            <h2>Your next event, <span className="lp-script">without the chaos.</span></h2>
            <p>Join event teams who plan, assign and get paid in one workspace. Set up in under 5 minutes.</p>
            <div className="lp-hero-btns center">
              <button type="button" className="lp-btn light" onClick={onStart}>Start free <span className="arr">→</span></button>
              <a className="lp-btn ghost" href="mailto:hello@eventora.app?subject=Eventora%20demo">Book a demo</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="lp-foot">
        <div className="lp-wrap lp-foot-grid">
          <div>
            <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            <p>The workspace for event teams. Plan every event, miss nothing.</p>
          </div>
          <div><h4>Product</h4><button type="button" onClick={() => jump('features')}>Features</button><button type="button" onClick={() => jump('pricing')}>Pricing</button><button type="button" onClick={() => jump('how')}>How it works</button></div>
          <div><h4>Solutions</h4><button type="button" onClick={() => jump('occasions')}>Wedding planners</button><button type="button" onClick={() => jump('occasions')}>Agencies</button><button type="button" onClick={() => jump('occasions')}>Venues</button></div>
          <div><h4>Help</h4><button type="button" onClick={() => jump('faq')}>FAQ</button><a href="mailto:hello@eventora.app">Contact</a><button type="button" onClick={onLogin}>Log in</button></div>
        </div>
        <div className="lp-wrap lp-foot-base">
          <span>© 2026 Eventora. Made in Kerala.</span>
          <span>Instagram · LinkedIn · YouTube</span>
        </div>
      </footer>
    </div>
  );
}
