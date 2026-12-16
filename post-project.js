import { requireLogin, getSession, addRole } from './js/auth.js';
import { db, uid } from './js/storage.js';
import { CATEGORIES } from './js/skills.js';
import { skillPicker } from './js/skills-picker.js';
import { esc, toast } from './js/render.js';
const $ = id => document.getElementById(id), s = requireLogin(), id = new URLSearchParams(location.search).get('id');
function imageData(file, max = 1200) { return new Promise((resolve, reject) => { const img = new Image(), url = URL.createObjectURL(file); img.onload = () => { const scale = Math.min(1, max / Math.max(img.width, img.height)), canvas = document.createElement('canvas'); canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale); canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height); URL.revokeObjectURL(url); resolve(canvas.toDataURL('image/jpeg', .82)); }; img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Please choose a valid image.')); }; img.src = url; }); }
(async () => {
  if (!s) return;
  $('category').innerHTML = CATEGORIES.map(c => `<option>${esc(c)}</option>`).join('');
  const old = id ? await db.projects.get(id) : null;
  if (id && (!old || old.ownerId !== s.userId)) { document.querySelector('.form-page').innerHTML = '<div class="empty"><h3>Project not found</h3><p>You can only edit projects you posted.</p><a class="btn btn-primary" href="dashboard.html">Back to dashboard</a></div>'; return; }
  if (old) { ['title', 'category', 'budget', 'location', 'deadline', 'description'].forEach(k => $(k).value = old[k] || ''); $('jsave').textContent = 'Save changes'; document.querySelector('h1').textContent = 'Edit project'; }
  const picker = skillPicker($('skills'), { selected: old?.skills || [], max: 10 });
  $('jf').addEventListener('submit', async e => {
    e.preventDefault(); const err = $('err'); err.textContent = '';
    if (!$('title').value.trim()) { err.textContent = 'Enter a project title.'; $('title').focus(); return; }
    if ($('description').value.trim().length < 20) { err.textContent = 'Describe the work in at least 20 characters.'; $('description').focus(); return; }
    let image = old?.image || '';
    try { if ($('projectImage').files[0]) { if ($('projectImage').files[0].size > 8 * 1024 * 1024) throw new Error('Project images must be under 8 MB.'); image = await imageData($('projectImage').files[0]); } } catch (x) { err.textContent = x.message; return; }
    const p = { ...(old || { id: uid('j'), createdAt: Date.now(), status: 'Open' }), image, ownerId: s.userId, ownerName: s.name, title: $('title').value.trim(), category: $('category').value, budget: $('budget').value.trim(), location: $('location').value.trim(), deadline: $('deadline').value, description: $('description').value.trim(), skills: picker.get() };
    try { await db.projects.save(p); if (!getSession().roles.includes('client')) await addRole('client'); location.href = `project-details.html?id=${encodeURIComponent(p.id)}`; } catch (x) { err.textContent = x.message; }
  });
})();
