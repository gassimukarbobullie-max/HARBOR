import { icon } from './icons.js';
import { esc } from './render.js';
// Curated, topic-specific photography prevents a category grid from repeating the same few images.
const SERVICE_PHOTOS = {
  'graphic design':'photo-1626785774573-4b799315345d', 'ui/ux design':'photo-1586717791821-3f44a563fa4c',
  'web design':'photo-1545235617-9465d2a55698', 'product design':'photo-1558655146-d09347e92766',
  'logo design':'photo-1634942536790-2536a3a2e7b5', 'brand identity':'photo-1558655146-9f40138edfeb',
  'illustration':'photo-1513364776144-60967b0f800f', 'motion graphics':'photo-1550745165-9bc0b252726f',
  'animation':'photo-1536240478700-b869070f9279', 'presentation design':'photo-1454165804606-c3d57bc86b40',
  'packaging design':'photo-1602143407151-7111542de6e8', 'web development':'photo-1498050108023-c5249f4df085',
  'frontend development':'photo-1555066931-4365d14bab8c', 'backend development':'photo-1518770660439-4636190af475',
  'full-stack development':'photo-1519389950473-47ba0277781c', 'mobile app development':'photo-1512941937669-90a1b58e7e9',
  'software engineering':'photo-1516321318423-f06f85e504b3', 'python development':'photo-1526379095098-d400fd0bf935',
  'javascript development':'photo-1555949963-ff9fe0c870eb', 'react development':'photo-1633356122544-f134324a6cee',
  'wordpress development':'photo-1498050108023-c5249f4df085', 'api development':'photo-1558494949-ef010cbdcc31',
  'database management':'photo-1544383835-bda2bc66a55d', 'cloud computing':'photo-1451187580459-43490279c0fa',
  'devops':'photo-1667372393119-3d4c48d07fc9', 'cybersecurity':'photo-1550751827-4bd374c3f58b',
  'ethical hacking':'photo-1563013544-824ae1b704d3', 'network engineering':'photo-1558494949-ef010cbdcc31',
  'it support':'photo-1516321318423-f06f85e504b3', 'data analysis':'photo-1551288049-bebda4e38f71',
  'data science':'photo-1509228468518-180dd4864904', 'artificial intelligence':'photo-1677442136019-21780ecad995',
  'machine learning':'photo-1485827404703-89b55fcc595e', 'software testing':'photo-1516321318423-f06f85e504b3',
  'digital marketing':'photo-1460925895917-afdab827c52f', 'social media management':'photo-1611162617474-5b21e879e113',
  'seo':'photo-1432888498266-38ffec3eaf0a', 'email marketing':'photo-1557200134-90327ee9fafa',
  'brand strategy':'photo-1455390582262-044cdead277a', 'marketing analysis':'photo-1460925895917-afdab827c52f',
  'content creation':'photo-1455390582262-044cdead277a', 'content writing':'photo-1455390582262-044cdead277a',
  'copywriting':'photo-1455390582262-044cdead277a', 'technical writing':'photo-1455390582262-044cdead277a',
  'research writing':'photo-1454165804606-c3d57bc86b40', 'business writing':'photo-1454165804606-c3d57bc86b40',
  'editing':'photo-1455390582262-044cdead277a', 'proofreading':'photo-1455390582262-044cdead277a',
  'script writing':'photo-1485846234645-a62644f84728', 'market research':'photo-1556761175-b413da4baf72',
  'academic research':'photo-1532094349884-543bc11b234d', 'photography':'photo-1516035069371-29a1b244cc32',
  'videography':'photo-1478720568477-152d9b164e26', 'video editing':'photo-1574717024653-61fd2cf4d44d',
  'photo editing':'photo-1579783902614-a3fb3927b6a5', 'cinematography':'photo-1485846234645-a62644f84728',
  'documentary production':'photo-1492619375914-88005aa9e8fb', 'podcast production':'photo-1590602847861-f357a9332bbc',
  'audio editing':'photo-1598488035139-bdbb2231ce04', 'product management':'photo-1552664730-d307ca884978',
  'project management':'photo-1531403009284-440f080d1e12', 'business analysis':'photo-1454165804606-c3d57bc86b40',
  'business consulting':'photo-1521737711867-e3b97375f902', 'business development':'photo-1521737711867-e3b97375f902',
  'operations management':'photo-1497366754035-f200968a6e72', 'virtual assistance':'photo-1521737711867-e3b97375f902',
  'accounting':'photo-1554224155-6726b3ff858f', 'bookkeeping':'photo-1554224155-6726b3ff858f',
  'financial analysis':'photo-1551288049-bebda4e38f71', 'online tutoring':'photo-1524178232363-1fb2b075b655',
  'architecture':'photo-1503387762-592deb58ef4e', 'interior design':'photo-1600210492486-724fe5c67fb0'
};
// Skills with a picture bundled in assets/images/skills/ (used instead of a remote photo).
const LOCAL_SKILL_IMAGES = { 'logo design': 'assets/images/skills/logo-design.svg', 'animation': 'assets/images/skills/animation.svg', 'mobile app development': 'assets/images/skills/mobile-app-development.svg' };
const FALLBACK_IMAGE = 'assets/images/skills/default.svg';
export const photoUrl = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
export function catCard({ href, name, icon: ic, photo, w = 800 }) {
  const key = String(name || '').toLowerCase(), local = LOCAL_SKILL_IMAGES[key], selected = SERVICE_PHOTOS[key] || photo;
  return `<a class="cat-card" href="${href}"><span class="media"><span class="ph-ico">${icon(ic, 40)}</span><img src="${esc(local || photoUrl(selected, w))}" alt="" loading="lazy" width="${w}" height="${Math.round(w * .75)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'"></span><span class="cat-foot"><span class="cat-ico">${icon(ic, 18)}</span><span class="cat-name">${esc(name)}</span><span class="cat-arrow">${icon('arrow', 20)}</span></span></a>`;
}
