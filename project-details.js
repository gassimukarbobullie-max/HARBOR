import { getProject, getSaved, notify, profileOf } from './js/data.js';
import { getSession } from './js/auth.js';
import { db, uid } from './js/storage.js';
import { esc, bindSave, projectUrl, empty, toast, safeImg, dateText } from './js/render.js';
const root = document.getElementById('project'), id = new URLSearchParams(location.search).get('id');
async function show() {
  const j = await getProject(id);
  if (!j) { root.innerHTML = empty('Project not found', 'It may have been removed, or it was created in another browser.', ['Find work', 'find-work.html']); return; }
  document.title = `${j.title} | HARBOR`;
  const s = getSession(), mine = s && j.ownerId === s.userId, saved = s ? getSaved(s.userId).projects.includes(j.id) : false;
  const mineApp = s ? (await db.applications.where(a => a.projectId === j.id && a.userId === s.userId))[0] : null;
  const owner = j.ownerId ? await db.users.get(j.ownerId) : null, cp = owner?.clientProfile;
  let action;
  else if (mine) action = `<a class="btn btn-line" href="post-project.html?id=${encodeURIComponent(j.id)}">Edit project</a><a class="btn btn-primary" href="dashboard.html#applicants">View applicants</a>`;
  else if (j.status === 'Closed') action = '<p class="note">This project is closed to new applications.</p>';
  else if (mineApp) action = `<p class="note">You applied on ${dateText(mineApp.at)}. Status: <strong>${esc(mineApp.status)}</strong>.</p>`;
  else if (!s) action = '<a class="btn btn-primary" href="login.html?next=' + encodeURIComponent(projectUrl(j.id)) + '">Login to apply</a>';
  else if (s.mode !== 'freelancer') action = '<p class="note">Switch to Freelancer mode in your dashboard to apply.</p>';
  else if (!(await profileOf(s.userId))) action = '<a class="btn btn-primary" href="create-freelancer-profile.html">Create your profile to apply</a>';
  else action = `<form id="apply" class="form" novalidate><h3>Apply for this project</h3><label for="msg">Cover message</label><textarea id="msg" rows="5" required></textarea><label for="rate">Your proposed rate</label><input id="rate" placeholder="e.g. Le 3,500,000"><p class="err" id="aerr" role="alert"></p><button class="btn btn-primary" type="submit">Submit application</button></form>`;
  root.innerHTML = `<div class="profile-grid"><div><article class="card pad">${safeImg(j.image) ? `<img class="p-cover" src="${esc(safeImg(j.image))}" alt="">` : ''}<span class="pill">${esc(j.category)}</span> ${j.status === 'Closed' ? '<span class="badge inline">Closed</span>' : ''}<h1>${esc(j.title)}</h1><p class="meta">${esc(j.location || '')}${j.deadline ? ` &middot; Deadline ${esc(j.deadline)}` : ''}</p><p class="prose-p">${esc(j.description).replace(/\n/g, '<br>')}</p><p class="tags">${(j.skills || []).map(x => `<span>${esc(x)}</span>`).join('')}</p></article></div>
  <aside class="card pad contact-box"><p class="price big">${esc(j.budget || 'Budget to discuss')}</p><div class="stack">${action}${mine ? '' : `<button type="button" class="btn btn-line save" data-save="projects" data-id="${esc(j.id)}" aria-pressed="${saved}">${saved ? 'Saved' : 'Save'}</button>`}</div>${j.ownerName ? `<hr><p class="small muted">Posted by</p><p><strong>${esc(cp?.org || j.ownerName)}</strong></p>${cp?.about ? `<p class="small">${esc(cp.about)}</p>` : ''}` : ''}</aside></div>`;
  document.getElementById('apply')?.addEventListener('submit', async e => {
    e.preventDefault(); const err = document.getElementById('aerr'); const msg = document.getElementById('msg').value.trim();
    if (msg.length < 20) { err.textContent = 'Write a cover message of at least 20 characters.'; return; }
    const prof = await profileOf(s.userId);
    await db.applications.save({ id: uid('a'), projectId: j.id, projectTitle: j.title, ownerId: j.ownerId, userId: s.userId, profileId: prof.id, applicantName: prof.name, message: msg, rate: document.getElementById('rate').value.trim(), status: 'Submitted', at: Date.now() });
    await notify(j.ownerId, `${prof.name} applied to "${j.title}".`, 'dashboard.html#applicants');
    toast('Application submitted.'); show();
  });
}
show(); bindSave();
