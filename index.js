import { GROUPS, FEATURED, groupBySlug } from './js/skills.js';
import { catCard } from './js/cards.js';
import { listProfiles, listProjects } from './js/data.js';
import { freelancerCard, projectCard, bindSave, mySaved } from './js/render.js';
document.getElementById('cats').innerHTML = FEATURED.map(s => groupBySlug(s)).map(g => catCard({ href: `category.html?c=${g.slug}`, name: g.name, icon: g.icon, photo: g.photos[0] })).join('');
const sv = mySaved();
listProfiles().then(a => document.getElementById('talent').innerHTML = a.slice(0, 3).map(p => freelancerCard(p, sv.freelancers)).join(''));
listProjects().then(a => document.getElementById('work').innerHTML = a.slice(0, 3).map(p => projectCard(p, sv.projects)).join(''));
bindSave();
