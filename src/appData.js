// Sample data for the dashboard pages. Everything here is demo content.

export const ALL_EVENTS = [
  { id: 'emma', name: 'Emma & Ben’s Wedding', type: 'Wedding', emoji: '💍', date: 'Sat 12 Nov', time: '9:00 AM', place: 'Le Méridien, Kochi', guests: 250, budget: 1200000, owner: 'Gopika', progress: 90, status: 'upcoming', inDays: 3, img: '/covers/emma.webp', checks: [['Venue', 1], ['Catering', 1], ['Decor', 1], ['Guests', 0]] },
  { id: 'amala', name: 'Amala’s Birthday Party', type: 'Birthday', emoji: '🎂', date: 'Mon 14 Nov', time: '7:30 PM', place: 'The Raviz, Calicut', guests: 80, budget: 300000, owner: 'Rahul', progress: 45, status: 'upcoming', inDays: 5, img: '/covers/amala.webp', checks: [['Venue', 1], ['Catering', 1], ['Decor', 0], ['Guests', 0]] },
  { id: 'tech', name: 'Tech innovation seminar', type: 'Conference', emoji: '🎤', date: 'Sat 20 Nov', time: '10:00 AM', place: 'Trade Centre, Calicut', guests: 300, budget: 600000, owner: 'Anjali', progress: 30, status: 'progress', inDays: 11, img: '/covers/tech.webp', checks: [['Venue', 1], ['Guest', 0], ['Decor', 0], ['Catering', 0]] },
  { id: 'akash', name: 'Akash & Reena Wedding', type: 'Wedding', emoji: '💍', date: 'Sun 4 Dec', time: '9:00 AM', place: 'Calicut Beach Resort', guests: 400, budget: 1500000, owner: 'Gopika', progress: 5, status: 'upcoming', inDays: 15, img: '/covers/akash.webp', checks: [['Venue', 1], ['Catering', 0], ['Decor', 0], ['Guests', 0]] },
  { id: 'fest', name: 'Malabar Music Fest', type: 'Festival', emoji: '🎶', date: 'Fri 2 Dec', time: '5:00 PM', place: 'Beach Grounds, Calicut', guests: 2000, budget: 2500000, owner: 'Fazil', progress: 15, status: 'progress', inDays: 23 },
  { id: 'offsite', name: 'Startup Kerala offsite', type: 'Offsite', emoji: '🏝️', date: 'Fri 9 Dec', time: '8:00 AM', place: 'Vythiri, Wayanad', guests: 45, budget: 220000, owner: 'Meera', progress: 20, status: 'progress', inDays: 30 },
  { id: 'sharma', name: 'Sharma family reception', type: 'Reception', emoji: '🥂', date: 'Sun 30 Oct', time: '6:00 PM', place: 'Taj Gateway, Calicut', guests: 350, budget: 900000, owner: 'Sneha', progress: 100, status: 'completed' },
  { id: 'launch', name: 'Kochi Tech Hub launch', type: 'Launch', emoji: '🚀', date: 'Fri 21 Oct', time: '11:00 AM', place: 'Infopark, Kochi', guests: 180, budget: 450000, owner: 'Anjali', progress: 100, status: 'completed' },
];

export const EVENT_TYPE_OPTIONS = [['Wedding', '💍'], ['Birthday', '🎂'], ['Conference', '🎤'], ['Festival', '🎶']];

export const CHECKLISTS = {
  emma: [
    ['Confirm venue booking', 'Gopika', true], ['Finalise guest list', 'Rahul', true], ['Book catering – tasting done', 'Sneha M.', true],
    ['Stage & mandap decor', 'Anjali K.', true], ['Book replacement sound vendor', 'Fazil', false, 'Today'], ['Print welcome boards', 'Rohit N.', false, '10 Nov'],
    ['Photography shot list', 'Gopika', true], ['Bridal entry rehearsal', 'Anjali K.', true],
  ],
};
export const DEFAULT_CHECKLIST = [
  ['Confirm venue booking', 'Gopika', false, 'This week'], ['Share quote with client', 'Rahul', false, 'This week'], ['Book catering', 'Sneha M.', false, 'Next week'],
  ['Decor mood board', 'Anjali K.', false, 'Next week'], ['Guest list from client', 'Rohit N.', false, 'Next week'],
];

export const EVENT_VENDORS = {
  emma: [
    ['🔊', 'Sound & lights', 'Calicut Beats', 'Replace', 'err'], ['🍽️', 'Catering', 'Malabar Kitchens', 'Confirmed', 'ok'],
    ['🌸', 'Decor', 'Petal & Pine', 'Confirmed', 'ok'], ['📸', 'Photography', 'Frame Story', 'Confirmed', 'ok'],
    ['🎵', 'Live band', 'Backwater Band', 'Pending', 'warn'], ['🚗', 'Transport', 'Kochi Cabs', 'Confirmed', 'ok'],
  ],
};

export const BUDGET_SPLIT = [['Venue', 0.33], ['Catering', 0.23], ['Decor', 0.1], ['Photography', 0.07], ['Sound & lights', 0.05]];

export const MEMBERS = [
  { name: 'Gopika', email: 'gopika@eventora.app', role: 'Event manager', events: 3, tasks: 7, status: 'Busy' },
  { name: 'Rahul Krishnan', email: 'rahul@eventora.app', role: 'Owner / CEO', events: 12, tasks: 2, status: 'Available' },
  { name: 'Fazil', email: 'fazil@eventora.app', role: 'Coordinator', events: 2, tasks: 3, status: 'Free' },
  { name: 'Sneha M.', email: 'sneha@eventora.app', role: 'Coordinator', events: 3, tasks: 6, status: 'Busy' },
  { name: 'Anjali K.', email: 'anjali@eventora.app', role: 'Coordinator', events: 2, tasks: 4, status: 'Free', photo: '/avatars/anjali.jpg' },
  { name: 'Rohit N.', email: 'rohit@eventora.app', role: 'Coordinator', events: 4, tasks: 9, status: 'Overloaded' },
  { name: 'Meera', email: 'meera@eventora.app', role: 'Event manager', events: 2, tasks: 4, status: 'Free' },
  { name: 'Arjun', email: 'arjun@eventora.app', role: 'Team member', events: 0, tasks: 0, status: 'Invite pending' },
];

export const VENDOR_CATS = [['catering', '🍽️', 'Catering'], ['decor', '🌸', 'Decor'], ['sound', '🔊', 'Sound & lights'], ['photo', '📸', 'Photography'], ['venue', '🏛️', 'Venues'], ['transport', '🚗', 'Transport']];

export const VENDORS = [
  { id: 'v1', cat: 'catering', name: 'Malabar Kitchens', city: 'Kozhikode', rating: 4.9, reviews: 42, avail: ['Available', 'ok'], price: '₹450 / plate', booked: 14 },
  { id: 'v2', cat: 'decor', name: 'Petal & Pine', city: 'Kochi', rating: 4.8, reviews: 31, avail: ['Available', 'ok'], price: '₹80,000', booked: 11, saved: true },
  { id: 'v3', cat: 'photo', name: 'Frame Story', city: 'Kochi', rating: 4.9, reviews: 56, avail: ['Busy on 12 Nov', 'warn'], price: '₹65,000', booked: 9 },
  { id: 'v4', cat: 'sound', name: 'Calicut Beats', city: 'Kozhikode', rating: 3.6, reviews: 18, avail: ['Cancelled last event', 'err'], price: '₹45,000', booked: 6 },
  { id: 'v5', cat: 'venue', name: 'Le Méridien Kochi', city: 'Kochi', rating: 4.7, reviews: 27, avail: ['2 dates left in Dec', 'warn'], price: '₹3,50,000', booked: 5 },
  { id: 'v7', cat: 'sound', name: 'SoundCraft Live', city: 'Kochi', rating: 4.8, reviews: 39, avail: ['Available on 12 Nov', 'ok'], price: '₹55,000', booked: 4 },
  { id: 'v8', cat: 'sound', name: 'Echo Events AV', city: 'Kozhikode', rating: 4.6, reviews: 22, avail: ['Available', 'ok'], price: '₹40,000', booked: 2 },
  { id: 'v9', cat: 'transport', name: 'Kochi Cabs', city: 'Kochi', rating: 4.5, reviews: 51, avail: ['Available', 'ok'], price: '₹2,500 / car', booked: 8 },
  { id: 'v10', cat: 'catering', name: 'Spice Route Caterers', city: 'Thrissur', rating: 4.7, reviews: 33, avail: ['Available', 'ok'], price: '₹380 / plate', booked: 3 },
  { id: 'v11', cat: 'decor', name: 'Bloom Box Decor', city: 'Kozhikode', rating: 4.6, reviews: 19, avail: ['Busy this week', 'warn'], price: '₹60,000', booked: 2 },
  { id: 'v12', cat: 'photo', name: 'Candid Kerala', city: 'Kozhikode', rating: 4.8, reviews: 47, avail: ['Available', 'ok'], price: '₹55,000', booked: 5 },
];

export const ENQUIRIES = [
  { id: 'q1', name: 'Priya Menon', phone: '+91 98470 22110', email: 'priya.menon@mail.com', type: 'Wedding', emoji: '💍', guests: 250, date: 'Sat 18 Jan 2027', budget: 450000, place: 'Thrissur', venue: 'Needs suggestions', source: 'Instagram', time: '2 min', status: 'new', unread: true,
    msg: 'Hi! We’re planning our wedding in January in Thrissur, around 250 guests. Looking for full planning – decor, catering and photography. Can you share packages?' },
  { id: 'q2', name: 'Arun Nair', phone: '+91 94460 11223', email: 'arun.nair@mail.com', type: 'Engagement', emoji: '💍', guests: 120, date: 'Sun 8 Dec 2026', budget: 180000, place: 'Kochi', venue: 'Has a venue', source: 'WhatsApp', time: '25 min', status: 'new', unread: true,
    msg: 'Need decor and catering for our engagement in Kochi. Venue is booked. Can we talk tomorrow?' },
  { id: 'q3', name: 'Kochi Tech Hub', phone: '+91 484 400 1200', email: 'events@kochitechhub.in', type: 'Product launch', emoji: '🚀', guests: 300, date: 'Fri 20 Dec 2026', budget: 600000, place: 'Kochi', venue: 'Needs suggestions', source: 'Website', time: '1 h', status: 'new', unread: true,
    msg: 'We are launching a new product and need a full event – stage, AV, press area and catering for 300 guests.' },
  { id: 'q4', name: 'Fathima Rasheed', phone: '+91 97450 33445', email: 'fathima.r@mail.com', type: 'Birthday', emoji: '🎂', guests: 60, date: 'Sat 30 Nov 2026', budget: 75000, place: 'Calicut', venue: 'Home', source: 'Call', time: 'Yesterday', status: 'contacted',
    msg: 'Small birthday party at home for my daughter, balloon decor and a cake table.' },
  { id: 'q5', name: 'Meenakshi Iyer', phone: '+91 98950 77881', email: 'meenakshi.iyer@mail.com', type: 'Wedding', emoji: '💍', guests: 400, date: 'Feb 2027', budget: 900000, place: 'Palakkad', venue: 'Temple + hall', source: 'Referral', time: '2 days', status: 'proposal',
    msg: 'Referred by the Sharma family. Traditional wedding with a reception the same evening.' },
  { id: 'q6', name: 'Startup Kerala', phone: '+91 471 270 0000', email: 'team@startupkerala.in', type: 'Offsite', emoji: '🏝️', guests: 45, date: 'Jan 2027', budget: 220000, place: 'Wayanad', venue: 'Resort', source: 'Website', time: '3 days', status: 'proposal',
    msg: 'Two-day team offsite with activities and stay for 45 people.' },
  { id: 'q7', name: 'Ravi & Anu', phone: '+91 90480 55667', email: 'ravi.anu@mail.com', type: 'Wedding', emoji: '💍', guests: 300, date: 'Sun 4 Dec 2026', budget: 1500000, place: 'Calicut', venue: 'Beach resort', source: 'Instagram', time: '1 week', status: 'won',
    msg: 'Beach wedding in December – booked!' },
  { id: 'q8', name: 'Joseph Mathew', phone: '+91 94470 99880', email: 'joseph.m@mail.com', type: 'Anniversary', emoji: '🥂', guests: 90, date: 'Oct 2026', budget: 120000, place: 'Kottayam', venue: 'Hotel', source: 'Call', time: '2 weeks', status: 'lost',
    msg: '25th anniversary dinner. Went with another planner.' },
];

export const ENQ_STATUS = [['all', 'All'], ['new', 'New'], ['contacted', 'Contacted'], ['proposal', 'Proposal sent'], ['won', 'Won'], ['lost', 'Lost']];

export const PAYMENTS = [
  { id: 'p1', who: 'Reena Thomas', event: 'Akash & Reena Wedding', amount: 200000, note: 'Advance · 1 of 3', method: 'UPI', ref: 'UTR 4182 9921 0045', when: 'Today, 10:24 AM', status: 'pending' },
  { id: 'p2', who: 'Amala Nair', event: 'Amala’s Birthday Party', amount: 45000, note: 'Final payment', method: 'Bank transfer', ref: 'NEFT HDFCN52026111', when: 'Yesterday, 6:12 PM', status: 'pending' },
  { id: 'p3', who: 'TechNova Pvt Ltd', event: 'Tech innovation seminar', amount: 30000, note: 'Advance · 1 of 2', method: 'Cheque', ref: 'Cheque no. 004512', when: '11 Nov, 2:40 PM', status: 'pending' },
  { id: 'p4', who: 'Emma & Ben', event: 'Emma & Ben’s Wedding', amount: 10000, note: 'Extra decor', method: 'UPI', ref: 'UTR 4180 1123 9921', when: '10 Nov, 11:05 AM', status: 'pending' },
  { id: 'p5', who: 'Emma & Ben', event: 'Emma & Ben’s Wedding', amount: 500000, note: 'Advance · 2 of 3', method: 'Bank transfer', ref: 'NEFT HDFCN52026098', when: '2 Nov, 4:10 PM', status: 'confirmed' },
  { id: 'p6', who: 'Sharma family', event: 'Sharma family reception', amount: 300000, note: 'Final payment', method: 'UPI', ref: 'UTR 4170 5521 0981', when: '1 Nov, 9:30 AM', status: 'confirmed' },
  { id: 'p7', who: 'Unknown sender', event: 'Malabar Music Fest', amount: 12000, note: 'Pass sales', method: 'UPI', ref: 'UTR 4168 0000 1111', when: '28 Oct, 8:00 PM', status: 'rejected' },
];

export const WITHDRAWALS = [
  ['#WD-1048', '12 Nov 2026', 25000, 'HDFC ••4821', 'Processing'], ['#WD-1047', '11 Nov 2026', 20000, 'HDFC ••4821', 'Processing'],
  ['#WD-1046', '08 Nov 2026', 60000, 'HDFC ••4821', 'Completed'], ['#WD-1045', '02 Nov 2026', 40000, 'HDFC ••4821', 'Completed'],
  ['#WD-1044', '28 Oct 2026', 15000, 'SBI ••2210', 'Failed'], ['#WD-1043', '21 Oct 2026', 20000, 'HDFC ••4821', 'Completed'],
];

export const NOTIFICATIONS = [
  { id: 'n1', icon: '💸', tone: 'green', title: 'Payment received', text: 'Reena Thomas paid ₹2,00,000 advance for Akash & Reena Wedding.', time: '2 min ago', unread: true, kind: 'approval', actions: [['Confirm', 'payments']] },
  { id: 'n2', icon: '⚠️', tone: 'red', title: 'Vendor cancelled', text: 'Calicut Beats cancelled sound & lights for Emma & Ben’s Wedding.', time: '20 min ago', unread: true, actions: [['Find replacement', 'vendors']] },
  { id: 'n3', icon: '✅', tone: 'blue', title: 'Approval needed', text: 'Rahul (CEO) asked you to approve the final budget for Amala’s party.', time: '1 h ago', unread: true, kind: 'approval', actions: [['Approve', 'approve'], ['View', 'event:amala']] },
  { id: 'n4', icon: '📥', tone: 'purple', title: 'New enquiry', text: 'Priya · Wedding · 250 guests · Budget ₹4.5L', time: '3 h ago', unread: true, actions: [['Open', 'enquiries']] },
  { id: 'n5', icon: '👤', tone: 'amber', title: 'Task assigned', text: 'Sneha assigned you “Print welcome boards”.', time: '5 h ago', unread: true },
  { id: 'n6', icon: '🎉', tone: 'green', title: 'Event completed', text: 'Sharma family reception was marked as completed.', time: 'Yesterday', unread: false },
];

export const REVENUE = [['Jan', 3.2], ['Feb', 4.1], ['Mar', 3.6], ['Apr', 5.2], ['May', 6.0], ['Jun', 4.8], ['Jul', 5.5], ['Aug', 6.8], ['Sep', 7.2], ['Oct', 7.5], ['Nov', 8.4]];
export const EVENT_MIX = [['Weddings', 44, '#8b6cf0'], ['Corporate', 25, '#b9a6f6'], ['Birthdays', 18, '#f0a3c1'], ['Festivals', 13, '#ffb495']];

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
export const lakh = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(n % 100000 ? 1 : 0)}L` : `₹${Math.round(n / 1000)}K`);
