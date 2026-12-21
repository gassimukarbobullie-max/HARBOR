import { isEmail } from './js/render.js';

const f = document.getElementById('contactForm');
const err = document.getElementById('err');
const note = document.getElementById('note');

f.addEventListener('submit', async e => {
  e.preventDefault();
  note.hidden = true;
  err.textContent = '';

  const v = { n: f.n.value.trim(), e: f.e.value.trim(), s: f.s.value.trim(), m: f.m.value.trim() };
  if (!v.n) { err.textContent = 'Enter your name.'; f.n.focus(); return; }
  if (!isEmail(v.e)) { err.textContent = 'Enter a valid email address, like name@example.com.'; f.e.focus(); return; }
  if (!v.s) { err.textContent = 'Enter a subject.'; f.s.focus(); return; }
  if (v.m.length < 10) { err.textContent = 'Write a message of at least 10 characters.'; f.m.focus(); return; }

  const btn = f.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending...';

  try {
    const data = new FormData(f);
    data.append('_subject', 'HARBOR Contact: ' + v.s);
    const res = await fetch(f.action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      note.textContent = 'Thank you! Your message has been sent. We will reply to you by email.';
      note.hidden = false;
      f.reset();
    } else {
      err.textContent = 'Sorry, your message could not be sent. Please try again.';
    }
  } catch (error) {
    err.textContent = 'Network error. Please check your connection and try again.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send message';
  }
});