import { requireLogin, addRole, getSession } from './js/auth.js';
import { db } from './js/storage.js';
import { safeUrl, toast } from './js/render.js';
const $ = id => document.getElementById(id), s = requireLogin();
(async () => {
  if (!s) return; const u = await db.users.get(s.userId), c = u.clientProfile || { org: u.name };
  $('org').value = c.org || ''; $('about').value = c.about || ''; $('location').value = c.location || ''; $('website').value = c.website || '';
  $('cf').addEventListener('submit', async e => {
    e.preventDefault(); const err = $('err'); err.textContent = '';
    if (!$('org').value.trim()) { err.textContent = 'Enter a name or organisation.'; $('org').focus(); return; }
    if ($('website').value.trim() && !safeUrl($('website').value.trim())) { err.textContent = 'The website must start with http:// or https://'; return; }
    u.clientProfile = { org: $('org').value.trim(), about: $('about').value.trim(), location: $('location').value.trim(), website: $('website').value.trim() };
    try { await db.users.save(u); if (!getSession().roles.includes('client')) await addRole('client'); toast('Client profile saved.'); setTimeout(() => location.href = 'dashboard.html', 700); } catch (x) { err.textContent = x.message; }
  });
})();
