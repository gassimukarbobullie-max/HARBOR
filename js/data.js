// Application logic over the browser storage layer. No demonstration records are injected.
import { db, store, uid } from './storage.js';
// A real team member profile can be published as a static frontend record before a backend is added.
// This record is bundled with the site; it does not require a database or browser-side account.
export const FEATURED_PROFILES = [{
  id: 'aminata-osman-bangura',
  name: 'Aminata Osman Bangura',
  title: 'Content Creator & Digital Storyteller',
  photo: 'assets/images/aminata-osman-bangura-profile.jpg',
  bio: 'I’m Aminata Osman Bangura, a creative content creator focused on digital storytelling, lifestyle, fashion and social media content.\n\nI turn everyday ideas into engaging visual stories through creative video, polished editing and thoughtful content planning.\n\nMy goal is to help individuals, brands and businesses build an authentic online presence with visually appealing content.',
  skills: ['Content Creation', 'Digital Storytelling', 'Video Editing', 'Social Media Content', 'Content Planning'],
  capabilities: 'Create engaging short-form social media videos.\nPlan content ideas and creative concepts.\nEdit videos with transitions, effects and text overlays.\nBuild an authentic online presence for individuals and brands.',
  tools: 'CapCut, Canva, TikTok',
  experience: '',
  education: 'Student, Limkokwing University',
  qualifications: '',
  email: 'amitbangs283@gmail.com',
  showEmail: true,
  social: { instagram: 'https://www.instagram.com/amisha.bangs/' },
  availability: 'Available for projects',
  portfolio: [
    { id: 'aminata-project-01', title: 'Content Creation Setup', desc: 'A look at the tools and setup used to plan, record and produce lifestyle and social media content.', image: 'assets/images/aminata-content-creation-setup.webp' },
    { id: 'aminata-project-02', title: 'Creative Content Studio', desc: 'A behind-the-scenes view of a creative workspace for filming, photography and developing content ideas.', image: 'assets/images/aminata-content-studio.webp' },
    { id: 'aminata-project-03', title: 'Video Editing & Storytelling', desc: 'A glimpse into the editing process, arranging clips and shaping everyday moments into engaging videos.', image: 'assets/images/aminata-video-editing.webp' }
  ],
  updatedAt: 0,
  isFeatured: true
}, {
  id: 'gassimu-karbo-bullie',
  name: 'Gassimu Bullie',
  title: 'UI/UX Designer',
  photo: 'assets/images/gassimu-bullie-profile.jpg',
  bio: 'I’m Gassimu Bullie, an aspiring UI/UX designer and Limkokwing student focused on intuitive, accessible and visually engaging digital experiences.\n\nI turn ideas and user needs into clear designs through wireframing, prototyping and thoughtful user experience planning.\n\nMy goal is to help individuals, startups and businesses bring their ideas to life with simple, user-centred products.',
  skills: ['UI Design', 'UX Design', 'Wireframing', 'Prototyping', 'Responsive Web Design', 'Mobile Interface Design', 'User-Centred Design', 'Information Architecture'],
  capabilities: 'Design clean, user-friendly interfaces for web and mobile.\nCreate wireframes and interactive prototypes.\nPlan user flows and information architecture.\nApply typography, colour and layout for clear visual hierarchy.',
  tools: 'Figma, FigJam, Canva, Adobe Photoshop',
  experience: '',
  education: 'Student, Limkokwing University',
  qualifications: '',
  email: 'gassimukarbobullie@gmail.com',
  showEmail: true,
  social: {
    github: 'https://github.com/gassimukarbobullie-max/gassimukarbobullie-max',
    instagram: 'https://www.instagram.com/orion.7th?avpt=bTJvN2pwY3dmM2Vv',
    facebook: 'https://www.facebook.com/share/1CURnHfQdH/',
    x: 'https://x.com/Orionjcal'
  },
  availability: 'Available for projects',
  portfolio: [
    { id: 'gassimu-project-01', title: 'Wireframe Sketches', desc: 'Low-fidelity wireframes sketched on dotted paper to plan page layouts before moving into digital design.', image: 'assets/images/gassimu-project-wireframe-sketches.jpg' },
    { id: 'gassimu-project-02', title: 'Hand-drawn Layout Concepts', desc: 'Quick ink sketches exploring layouts for tablet and mobile screens.', image: 'assets/images/gassimu-project-layout-concepts.jpg' },
    { id: 'gassimu-project-03', title: 'Skills Bridge Mobile Screens', desc: 'A full set of mobile screens covering talent search, skills, login, project posting and contact flows.', image: 'assets/images/gassimu-project-mobile-screens.jpg' },
    { id: 'gassimu-project-04', title: 'Student Management Dashboard', desc: 'Dark-mode interface designs for a university student management system: login, dashboard, registration and records.', image: 'assets/images/gassimu-project-student-dashboard-ui.jpg' }
  ],
  updatedAt: 0,
  isFeatured: true
}, {
  id: 'matilda-turay',
  name: 'Matilda Turay',
  title: 'Graphic Designer',
  photo: 'assets/images/matilda-turay-profile.jpg',
  bio: 'I’m Matilda Turay, a graphic designer and Limkokwing student with 5 years of experience creating clear, visually engaging designs.\n\nI work on branding, layouts and digital visuals, turning ideas into polished designs that are simple to understand and memorable.\n\nMy goal is to help individuals and businesses present their work with confidence through thoughtful, professional design.',
  skills: ['Graphic Design', 'Brand Identity', 'Logo Design', 'Layout & Typography', 'Visual Design'],
  capabilities: 'Design brand visuals, logos and marketing materials.\nCreate clean layouts with strong visual hierarchy.\nDesign portfolio websites and digital graphics.\nPrepare polished files ready for print and screen.',
  tools: 'Adobe Illustrator, Adobe Photoshop, Adobe InDesign, Adobe After Effects, Adobe Lightroom, Figma',
  experience: '5 years of experience in graphic and visual design.',
  education: 'Student, Limkokwing University',
  qualifications: '',
  email: 'matildaturay425@gmail.com',
  showEmail: true,
  social: {
    github: 'https://github.com/matildaturay425-ai',
    instagram: 'https://www.instagram.com/m_turayy02'
  },
  availability: 'Available for projects',
  portfolio: [
    { id: 'matilda-project-01', title: 'Portfolio Website Design', desc: 'A dark, high-contrast portfolio website concept with a bold hero, clear navigation and a strong call to action.', image: 'assets/images/matilda-portfolio-brand-website.jpg' },
    { id: 'matilda-project-02', title: 'Creative Software Visual', desc: 'A concept visual showing the design tools behind the work, including Illustrator, Photoshop, InDesign, After Effects, Lightroom and Figma.', image: 'assets/images/matilda-portfolio-creative-tools.jpg' },
    { id: 'matilda-project-03', title: 'Limkokwing Founder Poster', desc: 'A poster profiling the founder of Limkokwing University of Creative Technology, with bold typography and a clear information layout.', image: 'assets/images/matilda-portfolio-limkokwing-poster.jpg' }
  ],
  updatedAt: 0,
  isFeatured: true
}, {
  id: 'haja-asuma-sow',
  name: 'Haja Asuma Sow',
  title: 'Freelance Data Analyst',
  photo: 'assets/images/haja-sow-profile.jpg',
  bio: 'I’m Haja Asuma Sow, a freelance data analyst in training, studying in the Faculty of Information and Communication Technology at Limkokwing University of Creative Technology in Sierra Leone.\n\nMy course gives me a strong base in computer systems, programming and how organisations use technology to run their work.\n\nI use that foundation to turn data into clear dashboards and useful insights.',
  skills: ['Data Analysis', 'Data Visualization', 'Dashboard Design', 'Reporting', 'Computer Systems', 'Programming'],
  capabilities: 'Analyse data and summarise the key findings.\nBuild clear dashboards for finance, education and sales.\nTurn raw figures into easy-to-read charts and reports.\nHelp organisations understand how their data supports decisions.',
  tools: '',
  experience: 'Freelance data analyst in training.',
  education: 'Student, Faculty of Information and Communication Technology, Limkokwing University of Creative Technology, Sierra Leone',
  qualifications: '',
  email: 'hajaasumasow@gmail.com',
  showEmail: true,
  social: {
    github: 'https://github.com/hajaasumasow-design',
    facebook: 'https://www.facebook.com/haja.asuma.sow'
  },
  availability: 'Available for projects',
  portfolio: [
    { id: 'haja-project-01', title: 'Financial Insights Dashboard', desc: 'A finance dashboard tracking income, expenses, savings and monthly spending, with a transactions activity view.', image: 'assets/images/haja-project-financial-dashboard.jpg' },
    { id: 'haja-project-02', title: 'Student Result Dashboard', desc: 'A school performance dashboard summarising pass rates, average scores by subject, top students and class results.', image: 'assets/images/haja-project-student-results-dashboard.jpg' },
    { id: 'haja-project-03', title: 'CRM Sales Dashboard', desc: 'A sales dashboard showing the lead pipeline, deals by stage, lead sources, conversion rate and team performance.', image: 'assets/images/haja-project-crm-dashboard.jpg' }
  ],
  updatedAt: 0,
  isFeatured: true
}, {
  id: 'benjamin-sam-bangura',
  name: 'Benjamin Sam Bangura',
  title: 'Software Engineer',
  photo: 'assets/images/benjamin-bangura-profile.jpg',
  bio: 'I’m Benjamin Sam Bangura, a software engineer and Limkokwing student focused on building reliable, well-structured software.\n\nI write clean code for web and backend applications, from interface logic to server-side features.\n\nMy goal is to help individuals and businesses turn their ideas into dependable software that solves real problems.',
  skills: ['Software Development', 'Web Development', 'Backend Development', 'Python', 'Vue.js', 'Problem Solving'],
  capabilities: 'Build web applications from front end to back end.\nWrite clean, maintainable and well-organised code.\nCreate features such as forms, data filtering and user routing.\nTurn business needs into working software.',
  tools: '',
  experience: '',
  education: 'Student, Limkokwing University',
  qualifications: '',
  email: 'benjaminsam030@gmail.com',
  showEmail: true,
  social: {
    github: 'https://github.com/benjaminsam030-coder',
    facebook: 'https://www.facebook.com/share/1HbCPJ74QH/',
    instagram: 'https://www.instagram.com/benjamin_sam030'
  },
  availability: 'Available for projects',
  portfolio: [
    { id: 'benjamin-project-01', title: 'Admission Management Module', desc: 'Backend code for an online admission module in Python, with route handling and program filtering by type.', image: 'assets/images/benjamin-project-admission-module.jpg' },
    { id: 'benjamin-project-02', title: 'Vue.js Web Application', desc: 'Front-end code for a Vue.js application, including routing, a data store and language settings.', image: 'assets/images/benjamin-project-vue-app.jpg' }
  ],
  updatedAt: 0,
  isFeatured: true
}];

// Only one Gassimu profile is shown: the featured one below. Older copies saved in a browser are hidden.
const isOldGassimu = p => (p.name || '').trim().toLowerCase().startsWith('gassimu') && p.id !== 'gassimu-karbo-bullie';
export async function listProfiles() {
  const saved = (await db.profiles.all()).filter(p => !isOldGassimu(p));
  const savedIds = new Set(saved.map(p => p.id));
  return [...saved, ...FEATURED_PROFILES.filter(p => !savedIds.has(p.id))]
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}
export async function getProfile(id) {
  if (!id) return null;
  const saved = await db.profiles.get(id);
  if (saved && isOldGassimu(saved)) return null;
  return saved || FEATURED_PROFILES.find(p => p.id === id) || null;
}
// Projects saved before the category rename keep working through this map.
const LEGACY = { 'Technology and Software': 'Web & Development', 'Design and Creative': 'Design & Creative', 'Writing and Research': 'Marketing & Writing', 'Photography and Video': 'Photo & Video', 'Marketing': 'Marketing & Writing', 'Business and Management': 'Business & Management', 'Finance': 'Finance & Accounting', 'Education': 'Education & Professional Services', 'Engineering and Architecture': 'Engineering & Architecture', 'Legal and Compliance': 'Legal & Compliance', 'Agriculture and Environment': 'Agriculture & Environment' };
export async function listProjects() { return (await db.projects.all()).map(p => ({ ...p, category: LEGACY[p.category] || p.category })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); }
export async function getProject(id) { return id ? db.projects.get(id) : null; }
export const profileOf = userId => db.profiles.where(p => p.userId === userId).then(a => a[0] || null);
export const notify = (userId, text, href = 'dashboard.html#notifications') => db.notifications.save({ id: uid('n'), userId, text, href, read: false, at: Date.now() });
export const getSaved = userId => store.get('saved:' + userId, { projects: [], freelancers: [] });
export function toggleSaved(userId, kind, id) {
  const s = getSaved(userId); const on = !s[kind].includes(id);
  s[kind] = on ? [...s[kind], id] : s[kind].filter(x => x !== id); store.set('saved:' + userId, s); return on;
}
