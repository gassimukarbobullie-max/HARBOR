import { getSession, logout } from './auth.js';
export function initNav() {
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav'), cta = document.querySelector('.nav-cta');
  const s = getSession();
  if (cta) cta.innerHTML = s
    ? `<a class="btn btn-ghost" href="dashboard.html">Dashboard</a><button class="btn btn-primary" id="logoutBtn" type="button">Log out</button>`
    : `<a class="btn btn-ghost" href="login.html">Login</a><a class="btn btn-primary" href="login.html#join">Sign up</a>`;
  document.getElementById('logoutBtn')?.addEventListener('click', () => { logout(); location.href = 'index.html'; });
  if (!btn) return;
  const set = o => { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
}
