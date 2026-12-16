// The ONLY file that touches localStorage. To move to a real backend later,
// replace the bodies of these functions with fetch() calls; the pages won't change.
const NS = 'harbor:';
const read = (k, d) => { try { const v = localStorage.getItem(NS + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(NS + k, JSON.stringify(v)); return true; } catch { return false; } };
export const uid = p => `${p}_${Math.random().toString(36).slice(2, 10)}`;
export const store = { get: read, set: write, del: k => { try { localStorage.removeItem(NS + k); } catch {} } };

function collection(name) {
  return {
    async all() { return read(name, []); },
    async get(id) { return read(name, []).find(x => x.id === id) || null; },
    async where(fn) { return read(name, []).filter(fn); },
    async save(item) {
      const a = read(name, []); const i = a.findIndex(x => x.id === item.id);
      if (i < 0) a.push(item); else a[i] = item;
      if (!write(name, a)) throw new Error('Browser storage is full. Remove some portfolio files and try again.');
      return item;
    },
    async remove(id) { write(name, read(name, []).filter(x => x.id !== id)); }
  };
}
export const db = { users: collection('users'), profiles: collection('profiles'), projects: collection('projects'), applications: collection('applications'), notifications: collection('notifications'), messages: collection('messages') };
