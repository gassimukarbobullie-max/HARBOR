import { groupBySlug, groupRoles } from './js/skills.js';
import { listProfiles } from './js/data.js';
import { freelancerCard, bindSave, mySaved, empty, esc } from './js/render.js';
const $ = id => document.getElementById(id), qs = new URLSearchParams(location.search);
const g = groupBySlug(qs.get('c'));
if (!g) {
  $('ctitle').textContent = 'Category not found'; $('crumb').textContent = 'Not found'; $('cdesc').textContent = 'That category does not exist.';
  document.querySelector('.filters').hidden = true; $('list').outerHTML = empty('Choose a category', 'Browse every category and skill on the Explore Skills page.', ['Explore skills', 'explore-skills.html']);
} else {
  let svc = g.services.find(s => s.name === qs.get('skill')) || null, all = [];
  document.title = `${g.name} | HARBOR`; $('crumb').textContent = g.name;
  const heading = () => { $('ctitle').textContent = svc ? svc.name : g.name; $('cdesc').textContent = svc ? `Freelancers offering ${svc.name} in ${g.name}.` : g.desc; };
  function chips() {
    $('svcs').innerHTML = `<button type="button" class="svc" data-s="" aria-pressed="${!svc}">All ${esc(g.name)}</button>` + g.services.map(s => `<button type="button" class="svc" data-s="${esc(s.name)}" aria-pressed="${svc?.name === s.name}">${esc(s.name)}</button>`).join('');
  }
  function run() {
    heading(); chips();
    const roles = svc ? svc.roles : groupRoles(g), t = $('q').value.trim().toLowerCase(), av = $('avail').value;
    const r = all.filter(p => (p.skills || []).some(x => roles.includes(x)) && (!t || [p.name, p.title, ...(p.skills || [])].join(' ').toLowerCase().includes(t)) && (!av || p.availability === av));
    $('count').textContent = `${r.length} freelancer${r.length === 1 ? '' : 's'}`;
    const sv = mySaved();
    $('list').innerHTML = r.length ? r.map(p => freelancerCard(p, sv.freelancers)).join('') : empty(`No ${svc ? svc.name : g.name} freelancers yet`, 'Nobody matches this skill right now. Try another skill, or create your own profile to be the first.', ['Create a profile', 'login.html#join']);
  }
  $('svcs').addEventListener('click', e => {
    const b = e.target.closest('[data-s]'); if (!b) return;
    svc = g.services.find(s => s.name === b.dataset.s) || null;
    const u = new URL(location.href); svc ? u.searchParams.set('skill', svc.name) : u.searchParams.delete('skill'); history.replaceState(null, '', u); run();
  });
  $('q').addEventListener('input', run); $('avail').addEventListener('change', run);
  listProfiles().then(a => { all = a; run(); }); bindSave();
}
