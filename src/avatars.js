// One profile photo per person, matched by name (files in /public/avatars).
// Couples / families match on the full name; everyone else on the first name.
const PHOTOS = {
  'emma & ben': 'emma-ben', 'ravi & anu': 'ravi-anu', 'sharma family': 'sharma',
  gopika: 'gopika', rahul: 'rahul', anjali: 'anjali', fazil: 'fazil', sneha: 'sneha', rohit: 'rohit',
  meera: 'meera', arjun: 'arjun', priya: 'priya', arun: 'arun', fathima: 'fathima', meenakshi: 'meenakshi',
  joseph: 'joseph', reena: 'reena', amala: 'amala',
};

export function photoFor(name = '') {
  const n = name.trim().toLowerCase();
  const file = PHOTOS[n] || PHOTOS[n.split(/[\s·(]/)[0]];
  return file ? `/avatars/${file}.jpg` : null;
}
