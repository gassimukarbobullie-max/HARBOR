import { login, register, getSession } from './js/auth.js';
const $ = id => document.getElementById(id);
const tabs = { in: [$('tab-in'), $('p-in')], up: [$('tab-up'), $('p-up')] };
const next = new URLSearchParams(location.search).get('next');
const dest = r => (next && /^[\w-]+\.html/.test(next)) ? next : (r === 'new' ? 'dashboard.html#overview' : 'dashboard.html');
function show(k) { for (const key in tabs) { tabs[key][0].setAttribute('aria-selected', key === k); tabs[key][1].hidden = key !== k; } }
tabs.in[0].onclick = () => show('in'); tabs.up[0].onclick = () => show('up');
if (location.hash === '#join') show('up');
if (getSession()) location.replace('dashboard.html');
const bad = (f, m, el) => { f.querySelector('.err').textContent = m; el?.focus(); };
const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
tabs.in[1].addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target;
  if (!mail.test(f.le.value.trim())) return bad(f, 'Enter a valid email address.', f.le);
  if (!f.lp.value) return bad(f, 'Enter your password.', f.lp);
  try { await login(f.le.value, f.lp.value); location.href = dest(); } catch (x) { bad(f, x.message); }
});
tabs.up[1].addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target;
  const roles = [...f.querySelectorAll('[name=role]:checked')].map(i => i.value);
  if (!f.rn.value.trim()) return bad(f, 'Enter your full name.', f.rn);
  if (!mail.test(f.re.value.trim())) return bad(f, 'Enter a valid email address.', f.re);
  if (f.rp.value.length < 8) return bad(f, 'Use a password with at least 8 characters.', f.rp);
  if (!roles.length) return bad(f, 'Choose at least one account type.');
  try { await register({ name: f.rn.value, email: f.re.value, password: f.rp.value, roles }); location.href = next ? dest() : (roles.includes('freelancer') ? 'create-freelancer-profile.html' : 'create-client-profile.html'); } catch (x) { bad(f, x.message); }
});