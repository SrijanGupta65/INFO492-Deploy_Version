// POST/GET /api/auth/<action>: config, me, login, logout, register, forgot, reset, unlock-request, unlock,
// invite, accept, change-password, ping. Passwords are never logged or returned.
import { store } from '../../../lib/authStore.js';
import * as A from '../../../lib/auth.js';
import { levelOf } from '../../../lib/guard.js';

const ok = (res, o = {}) => res.status(200).json({ ok: true, ...o });
const fail = (res, code, message, extra = {}) => res.status(code).json({ ok: false, error: { message, ...extra } });
const SAME = 'If that address has an account, we sent instructions to it.';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const action = String(req.query.action || '');
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  try {
    if (action === 'config') return ok(res, { required: A.authRequired(), demo: process.env.AUTH_DEMO !== '0' && A.authRequired() });
    if (!A.authRequired()) return fail(res, 404, 'Sign-in is not turned on');
    if (req.method !== 'POST' && action !== 'me') return fail(res, 405, 'Use POST');
    // Same-site check for state-changing calls (cookies are SameSite=Lax; this is the second layer).
    if (req.method === 'POST') { const o = req.headers.origin; if (o && req.headers.host && new URL(o).host !== req.headers.host && new URL(o).host !== req.headers['x-forwarded-host']) return fail(res, 403, 'Bad origin'); }
    const st = store();
    await A.ensureDemo();

    if (action === 'me') {
      const r = await A.currentUser(req);
      return r.user ? ok(res, { user: A.publicUser(r.user), level: levelOf(r.user.role) }) : res.status(401).json({ ok: false, error: { message: 'Not signed in', code: r.reason } });
    }
    if (action === 'ping') { const r = await A.currentUser(req); return r.user ? ok(res) : res.status(401).json({ ok: false, error: { message: 'Session ended', code: r.reason } }); }
    if (action === 'logout') { await A.endSession(req, res); return ok(res); }

    if (action === 'login') {
      const r = await A.login(req, res, b.email, b.password);
      if (r.ok) return ok(res, { user: A.publicUser(r.user), level: levelOf(r.user.role) });
      if (r.code === 'locked') return fail(res, 423, 'This account is locked after too many tries. Get an unlock code by email.', { code: 'locked' });
      if (r.code === 'busy') return fail(res, 429, 'Too many attempts. Wait a few minutes and try again.', { code: 'busy' });
      return fail(res, 401, 'Email or password is incorrect.', { code: 'bad' });
    }

    if (action === 'register') {
      if (await A.tooMany(req, 'reg')) return fail(res, 429, 'Too many attempts. Wait a few minutes and try again.');
      await A.hit(req, 'reg');
      const email = A.norm(b.email), name = String(b.name || '').trim().slice(0, 100);
      if (!A.validEmail(email)) return fail(res, 400, 'Enter a valid email address.');
      if (!name) return fail(res, 400, 'Enter your name.');
      const problem = await A.checkNewPassword(String(b.password || ''), email);
      if (problem) return fail(res, 400, problem, { field: 'password' });
      if ((await st.cred(email)) || (await st.userByEmail(email))) return fail(res, 409, 'An account with that email already exists. Sign in, reset your password, or ask an admin for an invite.');
      // Self-registered accounts start with no role and stay "waiting for access" until an admin sets a role and Active.
      const u = await st.userCreate({ email, name, role: '', status: 'Inactive' });
      await st.credCreate({ email, hash: await A.hashPw(String(b.password)), userId: u.id });
      await A.startSession(res, u);
      return ok(res, { user: A.publicUser(u), level: levelOf('') });
    }

    if (action === 'forgot' || action === 'unlock-request') {
      const kind = action === 'forgot' ? 'reset' : 'unlock', email = A.norm(b.email);
      if (await A.tooMany(req, 'mail')) return fail(res, 429, 'Too many requests. Wait a few minutes and try again.');
      await A.hit(req, 'mail');
      let extra = {};
      if (A.validEmail(email) && (await st.cred(email))) { const raw = await A.makeToken({ kind, email }); extra = await A.mail(req, { to: email, kind, raw }); }
      return ok(res, { message: SAME, ...extra });
    }

    if (action === 'unlock') {
      const email = A.norm(b.email);
      if (await A.tooMany(req, 'unl')) return fail(res, 429, 'Too many attempts. Wait a few minutes and try again.');
      await A.hit(req, 'unl');
      const t = await A.useToken('unlock', email, String(b.code || '').trim());
      if (!t) return fail(res, 400, 'That code is wrong or has expired.');
      await st.attemptClear('login:' + email);
      return ok(res, { message: 'Account unlocked. Sign in.' });
    }

    if (action === 'reset' || action === 'accept') {
      const kind = action === 'reset' ? 'reset' : 'invite', email = A.norm(b.email), pw = String(b.password || '');
      if (await A.tooMany(req, 'tok')) return fail(res, 429, 'Too many attempts. Wait a few minutes and try again.');
      await A.hit(req, 'tok');
      const problem = await A.checkNewPassword(pw, email);
      if (problem) return fail(res, 400, problem, { field: 'password' });
      const t = await A.useToken(kind, email, b.token);
      if (!t) return fail(res, 400, 'This link is invalid or has expired. Ask for a new one.');
      if (kind === 'reset') await A.setPassword(email, pw);
      else {
        let u = await st.userByEmail(email);
        if (!u) u = await st.userCreate({ email, name: String(b.name || email), role: t.role });
        if (await st.cred(email)) await A.setPassword(email, pw);
        else await st.credCreate({ email, hash: await A.hashPw(pw), userId: u.id });
      }
      return ok(res, { message: 'Password saved. Sign in.' });
    }

    // Everything below needs a signed-in user.
    const cur = await A.currentUser(req);
    if (!cur.user) return fail(res, 401, 'Sign in required', { code: cur.reason });
    const me = cur.user;

    if (action === 'change-password') {
      if (!(await A.verifyPassword(me.email, b.current))) return fail(res, 400, 'Current password is incorrect.', { field: 'current' });
      const problem = await A.checkNewPassword(String(b.password || ''), me.email);
      if (problem) return fail(res, 400, problem, { field: 'password' });
      await A.setPassword(me.email, String(b.password));
      await A.startSession(res, me); // sign out other devices, keep this one
      return ok(res, { message: 'Password changed.' });
    }

    if (action === 'invite') {
      if (levelOf(me.role) !== 'Admin') return fail(res, 403, 'Only admins can invite people.');
      const email = A.norm(b.email);
      if (!A.validEmail(email)) return fail(res, 400, 'Enter a valid email address.');
      const raw = await A.makeToken({ kind: 'invite', email, role: String(b.role || ''), by: me.email });
      const extra = await A.mail(req, { to: email, kind: 'invite', raw });
      return ok(res, { message: 'Invitation sent.', ...extra });
    }
    return fail(res, 404, 'Unknown action');
  } catch (e) {
    console.error('auth error', action, e.message);
    return fail(res, 500, 'Something went wrong. Try again.');
  }
}
