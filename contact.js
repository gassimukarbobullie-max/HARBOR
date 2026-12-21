import { CONTACT_EMAIL } from './js/config.js';
import { db, uid } from './js/storage.js';
import { isEmail, esc } from './js/render.js';
const f = document.getElementById('contactForm'), err = document.getElementById('err'), note = document.getElementById('note');
if (CONTACT_EMAIL) { document.getElementById('emailCard').hidden = false; document.getElementById('emailText').textContent = CONTACT_EMAIL; }
f.addEventListener('submit', async e => {
  e.preventDefault(); note.hidden = true; err.textContent = '';
  const v = { n: f.n.value.trim(), e: f.e.value.trim(), s: f.s.value.trim(), m: f.m.value.trim() };
  if (!v.n) { err.textContent = 'Enter your name.'; f.n.focus(); return; }
  if (!isEmail(v.e)) { err.textContent = 'Enter a valid email address, like name@example.com.'; f.e.focus(); return; }
  if (!v.s) { err.textContent = 'Enter a subject.'; f.s.focus(); return; }
  if (v.m.length < 10) { err.textContent = 'Write a message of at least 10 characters.'; f.m.focus(); return; }
  await db.messages.save({ id: uid('m'), ...v, at: Date.now() });
  const mail = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(v.s)}&body=${encodeURIComponent(v.m + '\n\nFrom: ' + v.n + ' (' + v.e + ')')}` : '';
  note.hidden = false;
  note.innerHTML = mail
    ? `Your message is ready, but it has <strong>not been sent</strong> yet. <a href="${esc(mail)}">Open it in your email app</a> to send it.`
    : 'Your message was saved in this browser only. It has <strong>not been sent</strong>, because no email service or address is configured yet.';
  f.reset();
});
