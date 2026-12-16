import { LEFT_COPY } from '../data.js';
import { Sparkle } from './Icons.jsx';
import { Emoji, EmojiText } from './Emoji.jsx';
import Clip from './Clip.jsx';
import './leftcards.css';

function Card({ pos, float, emoji, tint, title, sub, children }) {
  return (
    <div className={`illus-card ${float} ${pos}`}>
      <div className="illus-head">
        <span className={`illus-icon ${tint || ''}`}><Emoji e={emoji} size={26} /></span>
        <div>
          <div className="illus-title">{title}</div>
          <div className="illus-sub">{sub}</div>
        </div>
      </div>
      {children}
    </div>
  );
}

function TeamRolesCard({ pos }) {
  const people = [
    ['/avatars/rahul.jpg', 'Rahul', 'Owner', 'pill-purple'],
    ['/avatars/gopika.jpg', 'Gopika', 'Event manager', 'pill-amber'],
    ['/avatars/anjali.jpg', 'Anjali', 'Team member', 'pill-green'],
  ];
  return (
    <Card pos={pos} float="float-b" emoji="👥" tint="icon-purple" title="Your event team" sub="3 roles · 14 people">
      <ul className="role-rows">
        {people.map(([photo, name, role, pill]) => (
          <li key={name}>
            <img className="av av-photo" src={photo} alt="" />
            <span className="rr-name">{name}</span>
            <span className={`pill ${pill}`}>{role}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function EnquiryCard({ pos }) {
  return (
    <Card pos={pos} float="float-a" emoji="📩" tint="icon-blue" title="New enquiry" sub="Priya · Wedding · 250 guests">
      <div className="stat-boxes">
        <div><small>Budget</small><b>₹4.5L</b></div>
        <div><small>Date</small><b>18 Jan</b></div>
      </div>
      <div className="pills"><span className="pill pill-amber"><Emoji e="⏱" size={14} /> Reply within 2 h</span></div>
    </Card>
  );
}

function VendorCard({ pos }) {
  return (
    <Card pos={pos} float="float-c" emoji="🎧" tint="icon-yellow" title="Sound & lights" sub="Vendor · Calicut">
      <div className="pills">
        <span className="pill pill-green">✓ Confirmed</span>
        <span className="pill pill-purple">Day 1 & 2</span>
      </div>
      <div className="illus-row small"><span>Advance paid</span><strong>₹15,000</strong></div>
    </Card>
  );
}

function ChecklistCard({ pos }) {
  return (
    <Card pos={pos} float="float-a" emoji="📋" tint="icon-green" title="Wedding checklist" sub="Template added for you">
      <div className="pills">
        <span className="pill pill-green">✓ Venue</span>
        <span className="pill pill-green">✓ Catering</span>
        <span className="pill pill-grey">Decor</span>
      </div>
      <div className="illus-row small"><span>12 of 18 items</span><strong>66%</strong></div>
      <div className="bar"><div className="bar-fill green" style={{ width: '66%' }} /></div>
    </Card>
  );
}

function PaymentCard({ pos }) {
  return (
    <Card pos={pos} float="float-b" emoji="💸" tint="icon-green" title="Payment received" sub="Emma & Ben · Advance">
      <div className="illus-row">
        <span className="amount">₹1,20,000</span>
        <span className="pill pill-green">✓ Paid</span>
      </div>
      <div className="illus-sub mt-6">via UPI · Today, 10:24 AM</div>
    </Card>
  );
}

// Each screen pairs a real event clip with one Eventora card, so the panel changes as you move through onboarding.
const SCENES = {
  auth: ['wedding', '💍 Emma & Ben · 250 guests', EnquiryCard, 'I do! 💍'],
  role: ['conference', '🎤 TechNext Summit', TeamRolesCard, 'Day 2 ✦'],
  details: ['birthday', '🎂 Aarav turns 5', VendorCard, 'Party time!'],
  loading: ['festival', '🎶 Monsoon Music Fest', ChecklistCard, '● LIVE'],
  ready: ['toast', '🥂 Reception night', PaymentCard, 'Paid ✓'],
};

export default function LeftPanel({ screen, role, onHome }) {
  const copy = LEFT_COPY[screen];
  const scene = SCENES[screen];
  const CardView = scene[2];
  const title = typeof copy.title === 'function' ? copy.title(role) : copy.title;

  return (
    <aside className="left">
      <button type="button" className="logo logo-btn" onClick={onHome} title="Back to home">Eventora</button>

      <div className={`left-copy fade ${screen === 'details' ? 'tight' : ''}`} key={screen}>
        <span className="badge">
          <Sparkle />
          {copy.badge}
        </span>
        <h1><EmojiText text={title} /></h1>
        <p>{copy.body}</p>
      </div>

      <div className="illus" aria-hidden="true">
        <span className="deco deco-dot-yellow" />
        <span className="deco deco-pill-orange" />
        <span className="deco deco-dot-green" />
        <span className="deco deco-pill-blue" />
        <figure className="ob-tile" key={`tile-${screen}`}>
          <Clip name={scene[0]} />
          <figcaption>{scene[1]}</figcaption>
          <i className="tape" />
        </figure>
        <span className="ob-sticker" key={`st-${screen}`}>{scene[3]}</span>
        <CardView key={`card-${screen}`} pos="pos-v" />
      </div>

      <p className="left-foot">Takes about a minute. You can change these later in settings.</p>
    </aside>
  );
}
