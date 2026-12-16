// Frontend-only accounts. This is NOT secure authentication: data lives in this browser.
// Passwords are salted and hashed (never stored in plain text), but a real server login is needed before launch.
import { db, store, uid } from './storage.js';

async function hash(pw, salt) {
  const text = salt + pw;
  if (globalThis.crypto?.subtle) {
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 5381; for (const c of text) h = (h * 33) ^ c.charCodeAt(0); return 'weak' + (h >>> 0).toString(16); // fallback when opened outside localhost/https
}
export const getSession = () => store.get('session', null);
const start = (u, mode) => { const s = { userId: u.id, name: u.name, email: u.email, roles: u.roles, mode: mode || (u.roles.includes('freelancer') ? 'freelancer' : 'client') }; store.set('session', s); return s; };

export async function register({ name, email, password, roles }) {
  email = email.trim().toLowerCase();
  if ((await db.users.where(u => u.email === email)).length) throw new Error('An account with this email already exists. Sign in instead.');
  const salt = uid('s');
  const user = { id: uid('u'), name: name.trim(), email, salt, passHash: await hash(password, salt), roles, createdAt: Date.now() };
  await db.users.save(user); return start(user);
}
export async function login(email, password) {
  const u = (await db.users.where(x => x.email === email.trim().toLowerCase()))[0];
  if (!u || u.passHash !== await hash(password, u.salt)) throw new Error('Email or password is incorrect.');
  return start(u);
}
export const logout = () => store.del('session');
export function setMode(mode) { const s = getSession(); if (s?.roles.includes(mode)) { s.mode = mode; store.set('session', s); } return s; }
export async function addRole(role) {
  const s = getSession(); const u = await db.users.get(s.userId);
  if (!u.roles.includes(role)) { u.roles.push(role); await db.users.save(u); }
  return start(u, role);
}
export async function renameUser(name) { const s = getSession(); const u = await db.users.get(s.userId); u.name = name.trim(); await db.users.save(u); return start(u, s.mode); }
export function requireLogin() {
  const s = getSession();
  if (!s) { location.href = 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search + location.hash); return null; }
  return s;
}
