// Shared UI helpers. All user-entered text goes through esc() before it reaches the page.
import { getSession, requireLogin } from './auth.js';
import { getSaved, toggleSaved } from './data.js';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const safeUrl = u => { try { const x = new URL(u); return ['http:', 'https:'].includes(x.protocol) ? x.href : ''; } catch { return ''; } };
export const safeImg = u => (typeof u === 'string' && (u.startsWith('data:image/') || u.startsWith('https://') || /^assets\/images\/[a-zA-Z0-9._-]+$/.test(u))) ? u : '';
export const isEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || '');
export const dateText = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
export const profileUrl = id => `freelancer-profile.html?id=${encodeURIComponent(id)}`;
export const projectUrl = id => `project-details.html?id=${encodeURIComponent(id)}`;
export function mailto(p, from) {
  const subject = `HARBOR: enquiry for ${p.name}`;
  const body = `Hello ${p.name},\n\nI found your profile on HARBOR and would like to talk about a project.\n\n${from ? 'Regards,\n' + from : ''}`;
  return `mailto:${p.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
// The address is not printed on the page or placed in a visible link: it is encoded here and the
// visitor's email app is opened with it only when they click Contact / Send an email.
export const mailAttrs = (p, from) => `href="#contact" data-mail="${btoa(unescape(encodeURIComponent(mailto(p, from))))}"`;
document.addEventListener('click', e => {
  const a = e.target.closest('[data-mail]'); if (!a) return;
  e.preventDefault();
  try { location.href = decodeURIComponent(escape(atob(a.dataset.mail))); } catch { /* ignore */ }
});
export function toast(msg, type = 'ok') {
  let box = document.getElementById('toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.setAttribute('role', 'status'); document.body.append(box); }
  const t = document.createElement('p'); t.className = 'toast ' + type; t.textContent = msg; box.append(t); setTimeout(() => t.remove(), 4500);
}
export const avatar = (p, cls = '') => safeImg(p.photo) ? `<img class="av ${cls}" src="${esc(safeImg(p.photo))}" alt="Photo of ${esc(p.name)}" loading="lazy">` : `<span class="av ${cls} ph" aria-hidden="true">${esc((p.name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase())}</span>`;
const saveBtn = (kind, id, on) => `<button type="button" class="btn btn-line save" data-save="${kind}" data-id="${esc(id)}" aria-pressed="${on}">${on ? 'Saved' : 'Save'}</button>`;

export function freelancerCard(p, savedIds = []) {
  const url = profileUrl(p.id), prev = safeImg(p.portfolio?.find(i => i.image)?.image);
  const contact = p.email && p.showEmail ? `<a class="btn btn-line" ${mailAttrs(p, getSession()?.name)}>Contact</a>` : `<a class="btn btn-line" href="${url}#contact">Contact</a>`;
  const extra = (p.skills || []).length - 3;
  return `<article class="card f-card"><div class="f-top"><a href="${url}" aria-label="Open ${esc(p.name)}'s profile">${avatar(p)}</a><div><h3><a href="${url}">${esc(p.name)}</a></h3><p class="muted">${esc(p.title)}</p></div></div>
  <p class="bio">${esc(p.bio)}</p>${p.capabilities ? `<p class="small capability-preview"><strong>Can help with:</strong> ${esc(p.capabilities.length > 150 ? p.capabilities.slice(0,147) + '…' : p.capabilities)}</p>` : ''}
  <p class="tags">${(p.skills || []).slice(0, 3).map(s => `<span>${esc(s)}</span>`).join('')}${extra > 0 ? `<span>+${extra}</span>` : ''}</p>
  <p class="meta">${p.location ? esc(p.location) : ''}${p.location && p.availability ? ' &middot; ' : ''}${p.availability ? `<span class="dot ${p.availability === 'Not available' ? 'off' : ''}"></span>${esc(p.availability)}` : ''}</p>
  ${prev ? `<a href="${url}#portfolio" class="prev"><img src="${esc(prev)}" alt="Portfolio preview from ${esc(p.name)}" loading="lazy"></a>` : ''}
  <div class="actions"><a class="btn btn-primary" href="${url}">View profile</a>${contact}${saveBtn('freelancers', p.id, savedIds.includes(p.id))}</div></article>`;
}
export function projectCard(j, savedIds = []) {
  const url = projectUrl(j.id), img = safeImg(j.image);
  return `<article class="card j-card">${img ? `<a href="${url}" tabindex="-1" aria-hidden="true"><img src="${esc(img)}" alt="" loading="lazy"></a>` : ''}
  <div><span class="pill">${esc(j.category)}</span><h3><a href="${url}">${esc(j.title)}</a></h3><p class="muted">${esc(j.location || '')}</p>
  <p class="price">${esc(j.budget || 'Budget to discuss')}</p></div>
  <div class="actions"><a class="btn btn-primary" href="${url}">View project</a>${saveBtn('projects', j.id, savedIds.includes(j.id))}</div></article>`;
}
// One delegated click handler for every Save button on a page.
export function bindSave(root = document) {
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-save]'); if (!b) return;
    const s = requireLogin(); if (!s) return;
    const on = toggleSaved(s.userId, b.dataset.save, b.dataset.id);
    b.setAttribute('aria-pressed', on); b.textContent = on ? 'Saved' : 'Save'; toast(on ? 'Saved to your dashboard.' : 'Removed from saved.');
  });
}
export const mySaved = () => { const s = getSession(); return s ? getSaved(s.userId) : { projects: [], freelancers: [] }; };
export const empty = (title, text, link) => `<div class="empty"><h3>${esc(title)}</h3><p>${esc(text)}</p>${link ? `<a class="btn btn-primary" href="${link[1]}">${esc(link[0])}</a>` : ''}</div>`;
