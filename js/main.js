import { initNav } from './navigation.js';
import { initReveal } from './animations.js';
import { SOCIAL } from './config.js';
initNav(); initReveal();
document.querySelectorAll('[data-social]').forEach(a => { const u = SOCIAL[a.dataset.social]; if (u) a.href = u; else a.hidden = true; });
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.classList.add('img-broken'); }, true);
