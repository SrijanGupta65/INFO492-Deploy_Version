// Storage for sign-in data. Production uses Airtable (the Credentials, Sessions (sign-in), Auth Tokens and
// Login Attempts tables, plus the Users and Roles tables the app already uses). For local testing, set
// AUTH_STORE=memory to keep everything in the server's memory instead. Server-side only.
import { env } from './server.js';

const T = { cred: 'Credentials', sess: 'Sessions (sign-in)', tok: 'Auth Tokens', att: 'Login Attempts', users: 'Users', roles: 'Roles' };
const q = s => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

function airtableStore() {
  const { token, base } = env();
  const url = t => `https://api.airtable.com/v0/${base}/${encodeURIComponent(t)}`;
  const call = async (method, t, { path = '', qs, body } = {}) => {
    for (let i = 0; i < 3; i++) {
      const r = await fetch(url(t) + path + (qs ? '?' + qs : ''), { method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
      if (r.status === 429) { await new Promise(res => setTimeout(res, 400 * (i + 1))); continue; }
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(`Airtable ${r.status} on ${t}: ${(j.error && (j.error.message || j.error.type)) || ''}`);
      return j;
    }
    throw new Error(`Airtable busy on ${t}`);
  };
  const find = async (t, formula) => { const j = await call('GET', t, { qs: new URLSearchParams({ filterByFormula: formula, maxRecords: '1' }).toString() }); return j.records[0] || null; };
  const findAll = async (t, formula) => { const j = await call('GET', t, { qs: new URLSearchParams({ filterByFormula: formula }).toString() }); return j.records; };
  const create = async (t, fields) => (await call('POST', t, { body: { fields, typecast: true } }));
  const update = async (t, id, fields) => (await call('PATCH', t, { path: '/' + id, body: { fields, typecast: true } }));
  let roleCache = null, roleAt = 0;
  const roles = async () => {
    if (roleCache && Date.now() - roleAt < 300000) return roleCache;
    const j = await call('GET', T.roles); roleCache = Object.fromEntries(j.records.map(r => [r.id, r.fields['Role Name'] || ''])); roleAt = Date.now(); return roleCache;
  };
  const userRow = async r => { if (!r) return null; const f = r.fields, rn = await roles(); return { id: r.id, email: (f['Email Address'] || '').toLowerCase(), name: [f['First Name'], f['Last Name']].filter(Boolean).join(' ') || f['Email Address'] || '', role: rn[(f['Roles'] || [])[0]] || '', active: f['Status'] !== 'Inactive', siteId: (f['Partner Site'] || [])[0] || '' }; };
  const credRow = r => r && { id: r.id, email: (r.fields['Email'] || '').toLowerCase(), hash: r.fields['Password Hash'] || '', userId: r.fields['User Id'] || '' };
  const sessRow = r => r && { id: r.id, userId: r.fields['User Id'] || '', email: r.fields['Email'] || '', created: r.fields['Created'], lastSeen: r.fields['Last Seen'], expires: r.fields['Expires'], ended: !!r.fields['Ended'] };
  const tokRow = r => r && { id: r.id, kind: r.fields['Kind'], email: (r.fields['Email'] || '').toLowerCase(), role: r.fields['Role'] || '', programId: r.fields['Program Id'] || '', expires: r.fields['Expires'], used: !!r.fields['Used'] };
  return {
    kind: 'airtable',
    async cred(email) { return credRow(await find(T.cred, `LOWER({Email})='${q(email)}'`)); },
    async credCreate({ email, hash, userId }) { return credRow(await create(T.cred, { Email: email, 'Password Hash': hash, 'User Id': userId, Status: 'Active', 'Password Changed': new Date().toISOString() })); },
    async credSetHash(id, hash) { await update(T.cred, id, { 'Password Hash': hash, 'Password Changed': new Date().toISOString() }); },
    async userByEmail(email) { return userRow(await find(T.users, `LOWER({Email Address})='${q(email)}'`)); },
    async userById(id) { try { return userRow(await call('GET', T.users, { path: '/' + id })); } catch (e) { return null; } },
    async userCreate({ email, name, role, status }) {
      const [first, ...rest] = String(name || '').trim().split(/\s+/); const f = { 'Email Address': email, 'First Name': first || '', 'Last Name': rest.join(' '), Status: status === 'Inactive' ? 'Inactive' : 'Active' };
      if (role) { const rn = await roles(); const id = Object.keys(rn).find(k => rn[k] === role); if (id) f['Roles'] = [id]; }
      return userRow(await create(T.users, f));
    },
    async userSetRole(id, role) {
      const rn = await roles(); const rid = Object.keys(rn).find(k => rn[k] === role);
      await update(T.users, id, { Status: 'Active', ...(rid ? { Roles: [rid] } : {}) });
    },
    async sessionCreate(s) { return sessRow(await create(T.sess, { 'Token Hash': s.hash, Email: s.email, 'User Id': s.userId, Created: s.created, 'Last Seen': s.lastSeen, Expires: s.expires })); },
    async session(hash) { return sessRow(await find(T.sess, `{Token Hash}='${q(hash)}'`)); },
    async sessionTouch(id, lastSeen) { await update(T.sess, id, { 'Last Seen': lastSeen }); },
    async sessionEnd(id) { await update(T.sess, id, { Ended: true }); },
    async sessionsEndFor(userId, exceptId) { const rows = await findAll(T.sess, `AND({User Id}='${q(userId)}',NOT({Ended}))`); for (const r of rows) if (r.id !== exceptId) await update(T.sess, r.id, { Ended: true }); },
    async tokenCreate(t) { return tokRow(await create(T.tok, { 'Token Hash': t.hash, Kind: t.kind, Email: t.email, Role: t.role || '', 'Program Id': t.programId || '', 'Invited By': t.by || '', Expires: t.expires })); },
    async token(hash) { return tokRow(await find(T.tok, `{Token Hash}='${q(hash)}'`)); },
    async tokenUse(id) { await update(T.tok, id, { Used: true }); },
    async tokensCancel(email, kinds) { const rows = await findAll(T.tok, `AND(LOWER({Email})='${q(email)}',NOT({Used}))`); for (const r of rows) if (kinds.includes(r.fields['Kind'])) await update(T.tok, r.id, { Used: true }); },
    async attempt(key) { const r = await find(T.att, `{Key}='${q(key)}'`); return r ? { id: r.id, count: r.fields['Count'] || 0, start: r.fields['Window Start'] || null } : null; },
    async attemptSet(key, a, existing) { const f = { Key: key, Count: a.count, 'Window Start': a.start }; return existing ? update(T.att, existing.id, f) : create(T.att, f); },
    async attemptClear(key) { const r = await find(T.att, `{Key}='${q(key)}'`); if (r) await update(T.att, r.id, { Count: 0 }); },
  };
}

function memoryStore() {
  const g = globalThis.__nmuAuthMem || (globalThis.__nmuAuthMem = { users: [], creds: [], sess: [], tok: [], att: new Map(), n: 1 });
  const id = p => `${p}${g.n++}`;
  return {
    kind: 'memory',
    async cred(email) { return g.creds.find(c => c.email === email) || null; },
    async credCreate({ email, hash, userId }) { const c = { id: id('cr'), email, hash, userId }; g.creds.push(c); return c; },
    async credSetHash(i, hash) { const c = g.creds.find(x => x.id === i); if (c) c.hash = hash; },
    async userByEmail(email) { return g.users.find(u => u.email === email) || null; },
    async userById(i) { return g.users.find(u => u.id === i) || null; },
    async userSetRole(i, role) { const u = g.users.find(x => x.id === i); if (u) { u.role = role; u.active = true; } },
    async userSetActive(i, a) { const u = g.users.find(x => x.id === i); if (u) u.active = a; },
    async userCreate({ email, name, role, status }) { const u = { id: id('usr_mem'), email, name, role: role || '', active: status !== 'Inactive', siteId: '' }; g.users.push(u); return u; },
    async sessionCreate(s) { const r = { id: id('se'), ...s, ended: false }; g.sess.push(r); return r; },
    async session(hash) { return g.sess.find(s => s.hash === hash) || null; },
    async sessionTouch(i, lastSeen) { const s = g.sess.find(x => x.id === i); if (s) s.lastSeen = lastSeen; },
    async sessionEnd(i) { const s = g.sess.find(x => x.id === i); if (s) s.ended = true; },
    async sessionsEndFor(userId, except) { g.sess.forEach(s => { if (s.userId === userId && s.id !== except) s.ended = true; }); },
    async tokenCreate(t) { const r = { id: id('tk'), ...t, used: false }; g.tok.push(r); return r; },
    async token(hash) { return g.tok.find(t => t.hash === hash) || null; },
    async tokenUse(i) { const t = g.tok.find(x => x.id === i); if (t) t.used = true; },
    async tokensCancel(email, kinds) { g.tok.forEach(t => { if (t.email === email && kinds.includes(t.kind)) t.used = true; }); },
    async attempt(key) { return g.att.get(key) || null; },
    async attemptSet(key, a) { g.att.set(key, { id: key, ...a }); },
    async attemptClear(key) { g.att.delete(key); },
  };
}

let cached = null;
export function store() {
  if (cached) return cached;
  cached = process.env.AUTH_STORE === 'memory' || !env().ok ? memoryStore() : airtableStore();
  return cached;
}
