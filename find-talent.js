import { listProfiles } from './js/data.js';
import { CATEGORIES, inCategory } from './js/skills.js';
import { freelancerCard, bindSave, mySaved, empty, esc } from './js/render.js';
const $ = id => document.getElementById(id), qs = new URLSearchParams(location.search);
$('cat').insertAdjacentHTML('beforeend', CATEGORIES.map(c => `<option>${esc(c)}</option>`).join(''));
$('q').value = qs.get('q') || qs.get('skill') || ''; $('cat').value = qs.get('category') || '';
let all = [];
function run() {
  const t = $('q').value.trim().toLowerCase(), cat = $('cat').value, av = $('avail').value;
  let r = all.filter(p => (!t || [p.name, p.title, ...(p.skills || [])].join(' ').toLowerCase().includes(t)) && (!cat || inCategory(p.skills, cat)) && (!av || p.availability === av));
  if ($('sort').value === 'name') r = [...r].sort((a, b) => a.name.localeCompare(b.name));
  $('count').textContent = `${r.length} freelancer${r.length === 1 ? '' : 's'}`;
  const sv = mySaved();
  $('list').innerHTML = r.length ? r.map(p => freelancerCard(p, sv.freelancers)).join('') : empty('No freelancers match', 'Try a different skill, or clear the filters.', ['Clear filters', 'find-talent.html']);
}
listProfiles().then(a => { all = a; run(); });
$('filters').addEventListener('input', run); bindSave();
