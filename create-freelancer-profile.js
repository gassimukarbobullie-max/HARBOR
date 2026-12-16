import { requireLogin, addRole, getSession } from './js/auth.js';
import { db, uid } from './js/storage.js';
import { profileOf } from './js/data.js';
import { skillPicker } from './js/skills-picker.js';
import { esc, isEmail, safeUrl, safeImg, toast, avatar } from './js/render.js';
const $ = id => document.getElementById(id);
const sess = requireLogin();
function fileToImage(file, max = 720) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', .8)); };
    img.onerror = () => rej(new Error('That file is not a readable image.')); img.src = url;
  });
}
const fileToDoc = f => new Promise((res, rej) => { if (f.size > 400 * 1024) return rej(new Error('Documents must be under 400 KB.')); const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('Could not read that document.')); r.readAsDataURL(f); });
(async () => {
  if (!sess) return;
  let profile = await profileOf(sess.userId), photo = profile?.photo || '';
  const picker = skillPicker($('skills'), { selected: profile?.skills || [], max: 15 });
  const showPhoto = () => $('photoPrev').innerHTML = avatar({ name: $('name').value || sess.name, photo }, 'lg');
  const f = (k, v) => { if ($(k)) $(k).value = v || ''; };
  const p = profile || { name: sess.name, email: sess.email, social: {}, availability: 'Available now' };
  ['name', 'title', 'bio', 'location', 'availability', 'experience', 'education', 'qualifications', 'email', 'tools', 'capabilities'].forEach(k => f(k, p[k]));
  ['github', 'x', 'instagram', 'facebook', 'linkedin', 'website'].forEach(k => f(k, p.social?.[k])); $('showEmail').checked = !!p.showEmail; showPhoto();
  if (profile) $('email').value = profile.email || ''; else $('email').value = '';
  $('photo').addEventListener('change', async e => { const file = e.target.files[0]; if (!file) return; try { photo = await fileToImage(file, 400); showPhoto(); } catch (x) { $('err').textContent = x.message; } });
  function enablePortfolio() { $('pi').hidden = false; $('pfNote').hidden = true; $('viewLink').hidden = false; $('viewLink').href = `freelancer-profile.html?id=${encodeURIComponent(profile.id)}`; drawItems(); }
  $('pf').addEventListener('submit', async e => {
    e.preventDefault(); const err = $('err'); err.textContent = '';
    const v = k => $(k).value.trim();
    if (!v('name')) return fail('Enter your full name.', 'name'); if (!v('title')) return fail('Enter your professional title.', 'title'); if (!v('bio')) return fail('Write a short biography.', 'bio');
    if (!picker.get().length) return fail('Choose at least one skill.');
    if (v('email') && !isEmail(v('email'))) return fail('Enter a valid email address, like name@example.com.', 'email');
    if ($('showEmail').checked && !v('email')) return fail('Add an email address or untick "Show my email".', 'email');
    for (const k of ['github', 'x', 'instagram', 'facebook', 'linkedin', 'website']) if (v(k) && !safeUrl(v(k))) return fail('Links must start with http:// or https://', k);
    const next = { ...(profile || { id: uid('f'), portfolio: [] }), userId: sess.userId, name: v('name'), title: v('title'), bio: v('bio'), location: v('location'), availability: $('availability').value, skills: picker.get(), experience: v('experience'), education: v('education'), qualifications: v('qualifications'), tools: v('tools'), capabilities: v('capabilities'), email: v('email'), showEmail: $('showEmail').checked, social: { github: v('github'), x: v('x'), instagram: v('instagram'), facebook: v('facebook'), linkedin: v('linkedin'), website: v('website') }, photo, updatedAt: Date.now() };
    try { await db.profiles.save(next); profile = next; if (!getSession().roles.includes('freelancer')) await addRole('freelancer'); toast('Profile saved.'); enablePortfolio(); } catch (x) { err.textContent = x.message; }
  });
  function fail(m, id) { $('err').textContent = m; if (id) $(id).focus(); }
  // Portfolio
  const piErr = $('piErr');
  function drawItems() {
    $('piList').innerHTML = (profile.portfolio || []).map(i => `<article class="card g-item">${safeImg(i.image) ? `<img src="${esc(safeImg(i.image))}" alt="${esc(i.title)}" loading="lazy">` : ''}<div class="pad"><h3>${esc(i.title)}</h3>${i.desc ? `<p class="muted">${esc(i.desc)}</p>` : ''}${i.docName ? `<p class="small">Document: ${esc(i.docName)}</p>` : ''}<div class="row"><button class="btn btn-line" data-edit="${esc(i.id)}" type="button">Edit</button><button class="btn btn-line danger" data-del="${esc(i.id)}" type="button">Delete</button></div></div></article>`).join('') || '<p class="muted">No portfolio items yet.</p>';
  }
  const resetItem = () => { $('pi').reset(); $('piId').value = ''; $('piSave').textContent = 'Add to portfolio'; $('piCancel').hidden = true; };
  $('piCancel').onclick = resetItem;
  $('piList').addEventListener('click', async e => {
    const ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
    if (ed) { const i = profile.portfolio.find(x => x.id === ed.dataset.edit); $('piId').value = i.id; $('piTitle').value = i.title; $('piLink').value = i.link || ''; $('piDesc').value = i.desc || ''; $('piSave').textContent = 'Save changes'; $('piCancel').hidden = false; $('piTitle').focus(); }
    if (del && confirm('Delete this portfolio item?')) { profile.portfolio = profile.portfolio.filter(x => x.id !== del.dataset.del); await db.profiles.save(profile); drawItems(); toast('Portfolio item deleted.'); }
  });
  $('pi').addEventListener('submit', async e => {
    e.preventDefault(); piErr.textContent = '';
    const title = $('piTitle').value.trim(), link = $('piLink').value.trim();
    if (!title) { piErr.textContent = 'Enter a project title.'; $('piTitle').focus(); return; }
    if (link && !safeUrl(link)) { piErr.textContent = 'The link must start with http:// or https://'; return; }
    try {
      const old = profile.portfolio.find(x => x.id === $('piId').value) || {};
      const item = { ...old, id: old.id || uid('i'), title, desc: $('piDesc').value.trim(), link };
      if ($('piImage').files[0]) item.image = await fileToImage($('piImage').files[0]);
      if ($('piDoc').files[0]) { item.docData = await fileToDoc($('piDoc').files[0]); item.docName = $('piDoc').files[0].name; }
      const list = old.id ? profile.portfolio.map(x => x.id === item.id ? item : x) : [...profile.portfolio, item];
      await db.profiles.save({ ...profile, portfolio: list, updatedAt: Date.now() }); profile.portfolio = list;
      resetItem(); drawItems(); toast(old.id ? 'Portfolio item updated.' : 'Added to your portfolio.');
    } catch (x) { piErr.textContent = x.message; }
  });
  if (profile) enablePortfolio();
})();
