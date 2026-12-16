import { listProjects } from './js/data.js';
import { CATEGORIES } from './js/skills.js';
import { projectCard, bindSave, mySaved, empty, esc } from './js/render.js';
const $ = id => document.getElementById(id);
$('cat').insertAdjacentHTML('beforeend', CATEGORIES.map(c => `<option>${esc(c)}</option>`).join(''));
$('q').value = new URLSearchParams(location.search).get('q') || '';
let all = [];
function run() {
  const t = $('q').value.trim().toLowerCase(), cat = $('cat').value;
  let r = all.filter(p => p.status !== 'Closed' && (!t || [p.title, p.description, ...(p.skills || [])].join(' ').toLowerCase().includes(t)) && (!cat || p.category === cat));
  if ($('sort').value === 'title') r = [...r].sort((a, b) => a.title.localeCompare(b.title));
  $('count').textContent = `${r.length} project${r.length === 1 ? '' : 's'}`;
  const sv = mySaved();
  $('list').innerHTML = r.length ? r.map(p => projectCard(p, sv.projects)).join('') : empty('No projects match', 'Try a different category, or clear the search.', ['Clear filters', 'find-work.html']);
}
listProjects().then(a => { all = a; run(); });
$('filters').addEventListener('input', run); bindSave();
