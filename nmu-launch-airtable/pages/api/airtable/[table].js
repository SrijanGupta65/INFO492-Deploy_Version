// Next.js API route (runs on AWS Amplify): GET/POST/PATCH /api/airtable/<table>
// Forwards the app's requests to Airtable and adds the token on the server, so the token
// never reaches the browser. Only the tables the app uses are allowed through.
//
// Environment variables (Amplify → App settings → Environment variables):
//   AIRTABLE_TOKEN    personal access token (data.records:read, data.records:write; this base only)
//   AIRTABLE_BASE_ID  the base the app reads and writes (starts with "app")
//   APP_PASSCODE      optional; if set, the app asks visitors for this code once per browser

import { env, passcodeOk } from '../../../lib/server.js';
import { requireUser, allowProxy } from '../../../lib/guard.js';

const ALLOWED_TABLES = new Set([
  'Template List', 'Steps', 'Roles', 'Users', 'Site', 'Session', 'Instructors', 'Work', 'Change Log',
]);
const ALLOWED_METHODS = new Set(['GET', 'POST', 'PATCH']);

export default async function handler(req, res) {
  const ctx = await requireUser(req, res);   // signed-in user (when AUTH_REQUIRED=1)
  if (!ctx) return;
  const { token, base, ok } = env();
  if (!ok) {
    return res.status(500).json({ error: { message: 'Server is missing AIRTABLE_TOKEN or AIRTABLE_BASE_ID' } });
  }
  if (!passcodeOk(req)) {
    return res.status(401).json({ error: { message: 'Passcode required' } });
  }

  const table = String(req.query.table || '');
  if (!ALLOWED_TABLES.has(table)) {
    return res.status(403).json({ error: { message: `Table not allowed: ${table}` } });
  }
  if (!ALLOWED_METHODS.has(req.method)) {
    res.setHeader('Allow', 'GET, POST, PATCH');
    return res.status(405).json({ error: { message: `Method not allowed: ${req.method}` } });
  }

  const why = await allowProxy(ctx, table, req.method, req.body);
  if (why) return res.status(403).json({ error: { message: why } });

  // Only pass through paging, so the browser can't send arbitrary Airtable query options.
  const qs = req.query.offset ? `?offset=${encodeURIComponent(String(req.query.offset))}` : '';
  const url = `https://api.airtable.com/v0/${base}/${encodeURIComponent(table)}${qs}`;

  try {
    const upstream = await fetch(url, {
      method: req.method,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: req.method === 'GET' ? undefined : JSON.stringify(req.body || {}),
    });
    const text = await upstream.text();
    res.status(upstream.status).setHeader('Content-Type', 'application/json').send(text);
  } catch (e) {
    res.status(502).json({ error: { message: `Could not reach Airtable: ${e.message}` } });
  }
}
