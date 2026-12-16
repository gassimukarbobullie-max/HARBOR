import { SKILLS, CATEGORIES } from './skills.js';
import { esc, toast } from './render.js';
// Searchable, grouped, multi-select skill picker backed by the central directory.
export function skillPicker(root, { selected = [], max = 15 } = {}) {
  const sel = new Set(selected); root.classList.add('skillpick');
  root.innerHTML = '<div class="chips" data-chips></div><input type="search" class="sp-input" placeholder="Search skills, e.g. React or Accountant" aria-label="Search skills" autocomplete="off"><div class="sp-list" data-list tabindex="0"></div>';
  const chips = root.querySelector('[data-chips]'), inp = root.querySelector('input'), list = root.querySelector('[data-list]');
  function draw() {
    const top = list.scrollTop, t = inp.value.trim().toLowerCase();
    chips.innerHTML = [...sel].map(s => `<span class="chip">${esc(s)}<button type="button" data-rm="${esc(s)}" aria-label="Remove ${esc(s)}">&times;</button></span>`).join('') || '<span class="muted small">No skills selected yet</span>';
    list.innerHTML = CATEGORIES.map(c => { const it = SKILLS[c].filter(s => !t || s.toLowerCase().includes(t) || c.toLowerCase().includes(t)); return it.length ? `<div class="sp-group"><h4>${esc(c)}</h4><div>${it.map(s => `<button type="button" class="sp-opt" aria-pressed="${sel.has(s)}" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>` : ''; }).join('') || '<p class="muted small">No skills match your search.</p>';
    list.scrollTop = top;
  }
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-s]'), r = e.target.closest('[data-rm]');
    if (a) { const s = a.dataset.s; if (sel.has(s)) sel.delete(s); else if (sel.size >= max) { toast(`Choose up to ${max} skills.`, 'err'); return; } else sel.add(s); draw(); }
    if (r) { sel.delete(r.dataset.rm); draw(); }
  });
  inp.addEventListener('input', draw); draw();
  return { get: () => [...sel] };
}
