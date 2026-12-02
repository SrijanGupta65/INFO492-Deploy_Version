// Session + role checks for the API routes. When AUTH_REQUIRED is not "1" everything passes through (rollout gate).
import { currentUser, authRequired } from './auth.js';
import { env } from './server.js';

export const LEVEL = { 'Executive Director': 'Admin', 'Program Manager': 'Program Manager', Partner: 'Partner POC' };
export const levelOf = role => LEVEL[role] || 'Other Staff';

// Returns the signed-in user, or null after sending the error response. Passes { user: null } when sign-in is off.
export async function requireUser(req, res) {
  if (!authRequired()) return { user: null, open: true };
  let r;
  try { r = await currentUser(req); } catch (e) { res.status(503).json({ error: { message: 'Sign-in service unavailable' } }); return null; }
  if (!r.user) { res.status(401).json({ error: { message: 'Sign in required', code: r.reason === 'timeout' ? 'timeout' : 'signin' } }); return null; }
  if (!r.user.active || !r.user.role) { res.status(403).json({ error: { message: 'Your account is waiting for access', code: 'pending' } }); return null; }
  return { user: r.user, level: levelOf(r.user.role) };
}

const MANAGE = new Set(['Template List', 'Steps', 'Roles', 'Users']);
const OWN_FIELDS = new Set(['Task Status', 'Completed Date', 'Notes', 'Attachments']);
const SITE_FIELDS = new Set(['POC Name', 'POC Email', 'POC Phone', 'Shipping Address']);

async function getRec(table, id) {
  const { token, base } = env();
  const r = await fetch(`https://api.airtable.com/v0/${base}/${encodeURIComponent(table)}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  return r.ok ? r.json() : null;
}

// Decides whether this user may make this proxy call. Returns '' when allowed, otherwise a reason.
export async function allowProxy(ctx, table, method, body) {
  if (ctx.open || method === 'GET') return '';
  const { level, user } = ctx;
  if (level === 'Admin') return '';
  if (table === 'Change Log') return method === 'POST' ? '' : 'Not allowed';
  if (level === 'Program Manager') return MANAGE.has(table) ? 'Your role cannot change templates or users' : '';
  const recs = Array.isArray(body && body.records) ? body.records : [];
  if (method !== 'PATCH' || !recs.length) return 'Your role cannot make this change';
  if (level === 'Other Staff') {
    return table === 'Work' && recs.every(r => Object.keys(r.fields || {}).every(k => OWN_FIELDS.has(k))) ? '' : 'Your role can only update task status and notes';
  }
  // Partner POC: only partner-owned tasks and the contact/shipping fields of their own site.
  if (!user.siteId) return 'No site is linked to your account';
  if (table === 'Site') return recs.every(r => r.id === user.siteId && Object.keys(r.fields || {}).every(k => SITE_FIELDS.has(k))) ? '' : 'You can only edit your own site contact and shipping';
  if (table === 'Work') {
    for (const r of recs) {
      if (!Object.keys(r.fields || {}).every(k => OWN_FIELDS.has(k))) return 'Your role can only update task status and notes';
      if (!(await mayTouchWork(user, r.id))) return 'That task is not assigned to your site';
    }
    return '';
  }
  return 'Your role cannot make this change';
}
export async function mayTouchWork(user, recordId) {
  if (user.siteId === '' || !/^rec[A-Za-z0-9]{14}$/.test(String(recordId))) return false;
  const w = await getRec('Work', recordId); if (!w || !w.fields['Partner Owned']) return false;
  const s = await getRec('Session', (w.fields['Session'] || [])[0] || 'x');
  return !!s && (s.fields['Site'] || []).includes(user.siteId);
}
