import { GROUPS } from './js/skills.js';
import { catCard } from './js/cards.js';
import { icon } from './js/icons.js';
import { esc } from './js/render.js';
const root = document.getElementById('groups'), q = document.getElementById('q'), grp = document.getElementById('grp');
grp.insertAdjacentHTML('beforeend', GROUPS.map(g => `<option value="${g.slug}">${esc(g.name)}</option>`).join(''));
const qs = new URLSearchParams(location.search); q.value = qs.get('q') || ''; grp.value = qs.get('c') || '';
function draw() {
  const t = q.value.trim().toLowerCase(), f = grp.value;
  const html = GROUPS.filter(g => !f || g.slug === f).map(g => {
    const whole = !t || g.name.toLowerCase().includes(t);
    const sv = g.services.filter(s => whole || s.name.toLowerCase().includes(t) || s.roles.some(r => r.toLowerCase().includes(t)));
    if (!sv.length) return '';
    return `<section class="skill-sec" id="${g.slug}" aria-labelledby="h-${g.slug}"><div class="skill-head"><span class="cat-ico lg">${icon(g.icon, 24)}</span><div><h2 id="h-${g.slug}">${esc(g.name)}</h2><p class="muted">${esc(g.desc)}</p></div><a class="btn btn-line" href="category.html?c=${g.slug}">View all freelancers</a></div>
    <div class="skill-grid">${sv.map((s, i) => catCard({ href: `category.html?c=${g.slug}&skill=${encodeURIComponent(s.name)}`, name: s.name, icon: g.icon, photo: g.photos[i % g.photos.length], w: 560 })).join('')}</div></section>`;
  }).join('');
  root.innerHTML = html || `<div class="empty"><h3>No skills match "${esc(q.value)}"</h3><p>Try a shorter word, or clear the category filter.</p><a class="btn btn-primary" href="find-talent.html?q=${encodeURIComponent(q.value)}">Search freelancers instead</a></div>`;
}
q.addEventListener('input', draw); grp.addEventListener('change', draw); draw();
