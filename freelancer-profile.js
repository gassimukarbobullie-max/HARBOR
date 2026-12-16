import { getProfile } from './js/data.js';
import { getSession } from './js/auth.js';
import { avatar, esc, safeUrl, safeImg, mailAttrs, empty } from './js/render.js';

const root = document.getElementById('profile');
const id = new URLSearchParams(location.search).get('id');

const textBlock = value => value
  ? esc(value).split(/\r?\n/).filter(Boolean).map(part => `<p>${part}</p>`).join('')
  : '<p class="profile-empty-copy">Not added yet.</p>';

const chips = values => (Array.isArray(values) ? values : [])
  .filter(Boolean)
  .map(value => `<span class="profile-chip">${esc(value)}</span>`)
  .join('');

const listFromText = value => (value || '')
  .split(/[,;\n]/)
  .map(item => item.trim())
  .filter(Boolean);

const socialItems = [
  ['GitHub', 'github', 'GH'],
  ['X', 'x', 'X'],
  ['Instagram', 'instagram', 'IG'],
  ['Facebook', 'facebook', 'f'],
  ['LinkedIn', 'linkedin', 'in'],
  ['Website', 'website', '↗']
];

function projectCard(item) {
  const image = safeImg(item.image);
  const link = safeUrl(item.link);
  const hasDoc = typeof item.docData === 'string' && item.docData.startsWith('data:');
  return `<article class="profile-project-card">
    <div class="profile-project-cover">
      ${image
        ? `<img src="${esc(image)}" alt="${esc(item.title || 'Portfolio project')}" loading="lazy">`
        : `<div class="profile-project-placeholder" aria-label="No project cover image"><span class="placeholder-mark" aria-hidden="true">H</span><span>Project cover not provided</span></div>`}
    </div>
    <div class="profile-project-body">
      <h3>${esc(item.title || 'Untitled project')}</h3>
      ${item.desc ? `<p>${esc(item.desc)}</p>` : '<p class="profile-empty-copy">No project description added.</p>'}
      <div class="profile-project-actions">
        ${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">View project <span aria-hidden="true">↗</span></a>` : ''}
        ${hasDoc ? `<a href="${esc(item.docData)}" download="${esc(item.docName || 'portfolio-document')}">View document <span aria-hidden="true">↓</span></a>` : ''}
      </div>
    </div>
  </article>`;
}

getProfile(id).then(p => {
  if (!p) {
    root.innerHTML = empty('Profile not found', 'This profile does not exist in this browser. Browse the talent list instead.', ['Find talent', 'find-talent.html']);
    return;
  }

  document.title = `${p.name} | HARBOR`;
  const me = getSession();
  const mine = me && p.userId === me.userId;
  const links = socialItems
    .map(([label, key, mark]) => ({ label, url: safeUrl(p.social?.[key]), mark }))
    .filter(item => item.url);
  const canMail = Boolean(p.email && p.showEmail);
  const skills = Array.isArray(p.skills) ? p.skills : [];
  const tools = listFromText(p.tools);
  const projects = Array.isArray(p.portfolio) ? p.portfolio : [];
  const firstName = (p.name || 'freelancer').trim().split(/\s+/)[0];

  root.innerHTML = `
    <div class="profile-page">
      <section class="profile-hero card">
        <div class="profile-hero-main">
          <div class="profile-avatar-wrap">${avatar(p, 'lg')}</div>
          <div class="profile-identity">
            <p class="profile-eyebrow">HARBOR PROFESSIONAL PROFILE</p>
            <h1>${esc(p.name)}</h1>
            <p class="profile-title">${esc(p.title || 'Freelance professional')}</p>
            <div class="profile-meta">
              ${p.location ? `<span><span class="profile-meta-icon" aria-hidden="true">⌖</span>${esc(p.location)}</span>` : ''}
              ${p.availability ? `<span><i class="dot ${p.availability === 'Not available' ? 'off' : ''}"></i>${esc(p.availability)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="profile-hero-actions">
          ${mine ? '<a class="btn btn-line" href="create-freelancer-profile.html">Edit profile</a>' : ''}
          ${canMail ? `<a class="btn btn-primary" ${mailAttrs(p, me?.name)}>Contact ${esc(firstName)}</a>` : ''}
        </div>
      </section>

      <div class="profile-layout">
        <div class="profile-main-column">
          <section class="profile-section card" id="about">
            <div class="profile-section-heading"><span class="profile-section-number">01</span><div><p class="profile-kicker">INTRODUCTION</p><h2>About</h2></div></div>
            <div class="profile-prose">${textBlock(p.bio)}</div>
          </section>

          <section class="profile-section card" id="skills">
            <div class="profile-section-heading"><span class="profile-section-number">02</span><div><p class="profile-kicker">EXPERTISE</p><h2>Skills</h2></div></div>
            ${skills.length ? `<div class="profile-chip-list">${chips(skills)}</div>` : '<p class="profile-empty-copy">Skills have not been added yet.</p>'}
          </section>

          <section class="profile-section card" id="capabilities">
            <div class="profile-section-heading"><span class="profile-section-number">03</span><div><p class="profile-kicker">SERVICES</p><h2>What I can do</h2></div></div>
            <div class="profile-prose">${textBlock(p.capabilities)}</div>
          </section>

          <section class="profile-section card" id="tools">
            <div class="profile-section-heading"><span class="profile-section-number">04</span><div><p class="profile-kicker">WORKFLOW</p><h2>Tools &amp; software</h2></div></div>
            ${tools.length ? `<div class="profile-chip-list profile-tool-list">${chips(tools)}</div>` : '<p class="profile-empty-copy">Tools and software have not been added yet.</p>'}
          </section>

          <section class="profile-section card" id="experience">
            <div class="profile-section-heading"><span class="profile-section-number">05</span><div><p class="profile-kicker">BACKGROUND</p><h2>Experience</h2></div></div>
            <div class="profile-prose">${textBlock(p.experience)}</div>
            ${(p.education || p.qualifications) ? `<div class="profile-background-details">
              ${p.education ? `<div><h3>Education</h3>${textBlock(p.education)}</div>` : ''}
              ${p.qualifications ? `<div><h3>Qualifications</h3>${textBlock(p.qualifications)}</div>` : ''}
            </div>` : ''}
          </section>

          <section class="profile-section card profile-portfolio-section" id="projects">
            <div class="profile-section-heading profile-project-heading"><span class="profile-section-number">06</span><div><p class="profile-kicker">SELECTED WORK</p><h2>Projects &amp; portfolio</h2><p class="profile-section-intro">A selection of work, case studies and creative projects.</p></div><span class="profile-project-count">${projects.length} ${projects.length === 1 ? 'project' : 'projects'}</span></div>
            ${projects.length
              ? `<div class="profile-project-grid">${projects.map(projectCard).join('')}</div>`
              : `<div class="profile-project-empty"><div class="profile-empty-illustration" aria-hidden="true"><span>H</span></div><div><h3>Portfolio coming soon</h3><p>This freelancer has not uploaded any projects yet. Their work will appear here when it is added.</p></div></div>`}
          </section>
        </div>

        <aside class="profile-sidebar">
          <section class="profile-side-card card" id="contact">
            <p class="profile-kicker">LET'S WORK TOGETHER</p>
            <h2>Contact</h2>
            ${canMail
              ? `<p class="profile-side-copy">Have a project in mind? Get in touch with ${esc(firstName)}.</p><a class="btn btn-primary profile-contact-button" ${mailAttrs(p, me?.name)}>Send an email <span aria-hidden="true">↗</span></a>`
              : `<p class="profile-side-copy">Public email contact has not been added to this profile yet.</p>`}
          </section>

          <section class="profile-side-card card" id="social">
            <p class="profile-kicker">FIND ME ONLINE</p>
            <h2>Social media</h2>
            ${links.length
              ? `<ul class="profile-social-list">${links.map(item => `<li><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"><span class="profile-social-mark" aria-hidden="true">${item.mark}</span><span>${item.label}</span><span class="profile-social-arrow" aria-hidden="true">↗</span></a></li>`).join('')}</ul>`
              : '<p class="profile-side-copy">Social media links will appear here when added by the profile owner.</p>'}
          </section>

          ${mine ? `<a class="profile-edit-link" href="create-freelancer-profile.html">Update your profile <span aria-hidden="true">→</span></a>` : ''}
        </aside>
      </div>
    </div>`;
}).catch(() => {
  root.innerHTML = empty('Unable to load profile', 'Please refresh the page and try again.', ['Find talent', 'find-talent.html']);
});
