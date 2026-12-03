// Sign-in core: password hashing, sessions, lockout, one-time tokens. Server-side only.
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { store } from './authStore.js';
import { passwordProblem, pwnedCount } from './commonPasswords.js';
import { sendMail } from './mailer.js';

export const COOKIE = 'nmu_sid';
export const DEMO = { email: 'demo@email.com', password: '123456789', name: 'Demo User', role: 'Executive Director' };
const IDLE_MS = 30 * 60 * 1000, ABS_MS = 12 * 3600 * 1000, WINDOW_MS = 15 * 60 * 1000, MAX_FAILS = 5, MAX_IP = 40;
const TOKEN_MS = { reset: 3600e3, unlock: 900e3, invite: 7 * 86400e3 };

export const authRequired = () => process.env.AUTH_REQUIRED === '1';
export const norm = e => String(e || '').trim().toLowerCase();
export const validEmail = e => /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(e) && e.length <= 254;
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const pre = pw => crypto.createHash('sha256').update(pw, 'utf8').digest('base64'); // lets bcrypt take long passwords safely
export const hashPw = pw => bcrypt.hash(pre(pw), 12);
const checkPw = (pw, h) => bcrypt.compare(pre(pw), h);
const DUMMY = bcrypt.hashSync('not-a-real-password', 12);
const rand = n => crypto.randomBytes(n).toString('base64url');
const iso = ms => new Date(ms).toISOString();

export function clientIp(req) { return String((req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '')).split(',')[0].trim() || 'unknown'; }

// ---- rate limit / lockout (counter per key inside a 15-minute window) ----
async function attempts(key) {
  const st = store(), a = await st.attempt(key);
  if (!a || !a.start || Date.now() - new Date(a.start).getTime() > WINDOW_MS) return { count: 0, start: null, rec: a };
  return { count: a.count || 0, start: a.start, rec: a };
}
async function bump(key) {
  const st = store(), a = await attempts(key), n = { count: a.count + 1, start: a.start || iso(Date.now()) };
  await st.attemptSet(key, n, a.rec); return n.count;
}
export const lockedOut = async email => (await attempts('login:' + email)).count >= MAX_FAILS;
export async function tooMany(req, kind) { return (await attempts(`${kind}:ip:${clientIp(req)}`)).count >= MAX_IP; }
export const hit = (req, kind) => bump(`${kind}:ip:${clientIp(req)}`);

// ---- demo account ----
export async function ensureDemo() {
  if (process.env.AUTH_DEMO === '0') return;
  const st = store();
  if (await st.cred(DEMO.email)) return;
  let u = await st.userByEmail(DEMO.email);
  if (!u) u = await st.userCreate({ email: DEMO.email, name: DEMO.name, role: DEMO.role });
  await st.credCreate({ email: DEMO.email, hash: await hashPw(DEMO.password), userId: u.id });
}

// ---- sessions ----
export function setCookie(res, raw, maxAgeS) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE}=${raw}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeS}${secure}`);
}
export async function startSession(res, user) {
  const raw = rand(32), now = Date.now();
  await store().sessionCreate({ hash: sha(raw), email: user.email, userId: user.id, created: iso(now), lastSeen: iso(now), expires: iso(now + ABS_MS) });
  setCookie(res, raw, ABS_MS / 1000);
}
const cookieOf = req => { const m = new RegExp(`(?:^|; )${COOKIE}=([^;]+)`).exec(req.headers.cookie || ''); return m ? m[1] : ''; };

// Returns { user, session, reason } ; user is null when there is no valid session. reason: 'none' | 'timeout' | 'ended'
export async function currentUser(req) {
  const raw = cookieOf(req); if (!raw) return { user: null, reason: 'none' };
  const st = store(), s = await st.session(sha(raw));
  if (!s) return { user: null, reason: 'none' };
  const now = Date.now();
  if (s.ended) return { user: null, reason: 'ended' };
  if (now > new Date(s.expires).getTime() || now - new Date(s.lastSeen).getTime() > IDLE_MS) { await st.sessionEnd(s.id); return { user: null, reason: 'timeout' }; }
  const user = await st.userById(s.userId);
  if (!user) return { user: null, reason: 'ended' };
  if (now - new Date(s.lastSeen).getTime() > 60000) await st.sessionTouch(s.id, iso(now));
  return { user, session: s, reason: '' };
}
export async function endSession(req, res) {
  const raw = cookieOf(req), st = store();
  if (raw) { const s = await st.session(sha(raw)); if (s) await st.sessionEnd(s.id); }
  setCookie(res, '', 0);
}

// ---- login ----
// Returns { ok, user } | { ok:false, code:'bad'|'locked'|'busy' }. Same answer for unknown email and wrong password.
export async function login(req, res, emailIn, pw) {
  const st = store(), email = norm(emailIn);
  if (await tooMany(req, 'login')) return { ok: false, code: 'busy' };
  if (email === DEMO.email) await ensureDemo();
  if (await lockedOut(email)) { await checkPw(String(pw || ''), DUMMY); return { ok: false, code: 'locked' }; }
  const c = await st.cred(email);
  const good = await checkPw(String(pw || ''), c ? c.hash : DUMMY);
  if (!c || !good) { await hit(req, 'login'); if (c) await bump('login:' + email); return { ok: false, code: 'bad' }; }
  await st.attemptClear('login:' + email);
  let user = await st.userById(c.userId);
  if (!user) return { ok: false, code: 'bad' };
  // The demo account is always an active Admin (Executive Director), even if someone changed it.
  if (email === DEMO.email && (user.role !== DEMO.role || !user.active)) { await st.userSetRole(user.id, DEMO.role); user = await st.userById(user.id); }
  await startSession(res, user);
  return { ok: true, user };
}

// ---- one-time tokens (hashed at rest, single use) ----
export async function makeToken({ kind, email, role = '', programId = '', by = '' }) {
  const st = store(); await st.tokensCancel(email, [kind]);
  const raw = kind === 'unlock' ? String(crypto.randomInt(0, 1e6)).padStart(6, '0') : rand(32);
  await st.tokenCreate({ hash: sha(email + ':' + raw), kind, email, role, programId, by, expires: iso(Date.now() + TOKEN_MS[kind]) });
  return raw;
}
export async function useToken(kind, email, raw, { consume = true } = {}) {
  const st = store(), t = await st.token(sha(email + ':' + String(raw || '')));
  if (!t || t.kind !== kind || t.used || Date.now() > new Date(t.expires).getTime()) return null;
  if (consume) await st.tokenUse(t.id);
  return t;
}
export const origin = req => process.env.APP_URL || `${(req.headers['x-forwarded-proto'] || 'https').split(',')[0]}://${req.headers['x-forwarded-host'] || req.headers.host}`;
export async function mail(req, { to, kind, raw }) {
  const link = `${origin(req)}/?${kind === 'unlock' ? '' : `auth=${kind}&e=${encodeURIComponent(to)}&t=${raw}`}`;
  const text = kind === 'unlock' ? `Your NMU Program Planner unlock code is ${raw}. It expires in 15 minutes. If you didn't ask for it, ignore this email.`
    : kind === 'reset' ? `Reset your NMU Program Planner password (link good for 1 hour):\n${link}\n\nIf you didn't ask, ignore this email.`
    : `You've been invited to the NMU Program Planner. Set your password (link good for 7 days):\n${link}`;
  try { await sendMail({ to, subject: kind === 'unlock' ? 'Your unlock code' : kind === 'reset' ? 'Reset your password' : 'Your invitation', text }); } catch (e) { console.error('mail failed', e.message); }
  return process.env.AUTH_DEV_LINKS === '1' ? { link, code: kind === 'unlock' ? raw : undefined } : {};
}

// ---- passwords ----
export async function checkNewPassword(pw, email) {
  if (norm(email) === DEMO.email && pw === DEMO.password) return ''; // demo account only
  const bad = passwordProblem(pw, email); if (bad) return bad;
  if (process.env.AUTH_HIBP === '1') { const n = await pwnedCount(pw); if (n > 0) return 'That password has appeared in a known data breach. Choose a different one.'; }
  return '';
}
export async function setPassword(email, pw) {
  const st = store(), c = await st.cred(email); if (!c) return false;
  await st.credSetHash(c.id, await hashPw(pw)); await st.sessionsEndFor(c.userId); await st.attemptClear('login:' + email); return true;
}
export const verifyPassword = async (email, pw) => { const c = await store().cred(email); return !!c && checkPw(String(pw || ''), c.hash); };
export const publicUser = u => u && { id: u.id, email: u.email, name: u.name, role: u.role, siteId: u.siteId, pending: !u.active || !u.role, demo: u.email === DEMO.email };
