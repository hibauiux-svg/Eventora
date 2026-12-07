import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = url && key ? createClient(url, key) : null;

// Onboarding form <-> profiles row
export function profileToForm(p, email) {
  return {
    role: p.role,
    name: p.full_name || '',
    company: p.company || '',
    email: p.email || email || '',
    countryCode: p.country_code || '+91',
    phone: p.phone || '',
    picked: p.event_types || [],
    other: p.other_event_type || '',
  };
}

export function formToProfile(form) {
  return {
    role: form.role,
    full_name: form.name.trim(),
    company: form.company.trim(),
    email: form.email.trim(),
    country_code: form.countryCode,
    phone: form.phone.replace(/\D/g, ''),
    event_types: form.picked,
    other_event_type: form.picked.includes('other') ? form.other.trim() || null : null,
    onboarding_completed: true,
  };
}
