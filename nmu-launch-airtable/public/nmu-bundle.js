// GENERATED from nmu-template.js + nmu-data.js by tools/build-bundle.mjs. Edit those files, then run `npm run bundle`.
(function(){
// Generated from "Sample Template data.xlsx - Program Tasks.csv" (141 tasks).
// [timeline label, task, primary role, supporting roles]
const TEMPLATE_ROWS = [
  ["4 months prior","Reach out to partner contacts at the host site","Program Manager",[]],
  ["4 months prior","Draft the program outline, dates and times","Program Manager",[]],
  ["4 months prior","Send the host a summary of program responsibilities","Program Manager",[]],
  ["4 months prior","Ask the host contact for introductions to local groups","Program Manager",[]],
  ["4 months prior","Send the host the required insurance paperwork for review","Program Manager",[]],
  ["4 months prior","Research funding opportunities","Grant Writer",[]],
  ["4 months prior","Research potential local business partners","Executive Director",[]],
  ["4 months prior","Compile a list of local clubs and teams to contact","Program Assistant",[]],
  ["4 months prior","Draft a fundraising appeal and set up a donation page","Program Manager",["Executive Director"]],
  ["4 months prior","Email local groups to request volunteers and donations","Program Assistant",[]],
  ["4 months prior","Submit applications for funding opportunities","Grant Writer",[]],
  ["4 months prior","Invite local businesses to become sponsors","Executive Director",[]],
  ["4 months prior","Share the one-page sponsor summary with prospects","Executive Director",[]],
  ["4 months prior","Invite business staff to volunteer","Executive Director",[]],
  ["4 months prior","Add the program to the central tracking system","Program Assistant",[]],
  ["4 months prior","Complete the program details in the shared planning sheet","Program Assistant",[]],
  ["4 months prior","Send a follow-up reminder to local groups after one week","Program Assistant",[]],
  ["4 months prior","Brief all relevant host departments on the program","Program Manager",[]],
  ["4 months prior","Hold a kickoff meeting with host departments","Program Manager",[]],
  ["4 months prior","Decide which agreement type will govern the partnership","Program Manager",[]],
  ["4 months prior","Request standard participant release forms from the host","Program Manager",["Operations Director"]],
  ["4 months prior","Review and revise agreements as needed","Program Manager",["Operations Director"]],
  ["3 months prior","Approach financial institutions and companies about matching gifts","Executive Director",[]],
  ["3 months prior","Launch a joint fundraising campaign with the host","Marketing Director",[]],
  ["3 months prior","Share the campaign with local clubs","Program Assistant",["Marketing Director"]],
  ["3 months prior","Ask the host contact to share the campaign with alumni","Marketing Director",[]],
  ["2 months prior","Coordinate a joint social media announcement with the host","Marketing Director",[]],
  ["2 months prior","Review past donor records for local supporters and contact them","Executive Director",[]],
  ["2 months prior","Reach out to personal and board connections in the area","Executive Director",[]],
  ["2 months prior","Build relationships with local community organizations and schools","Program Assistant",[]],
  ["2 months prior","Request in-kind donations of program supplies","Program Manager",[]],
  ["2 months prior","File the signed partnership agreement in the shared folder","Program Manager",[]],
  ["6 weeks prior","Check current inventory of program supplies","Operations Director",["Program Assistant"]],
  ["6 weeks prior","Invite student athletes to sign up as volunteers","Program Manager",[]],
  ["6 weeks prior","Set up a dedicated folder for this host site","Program Assistant",[]],
  ["6 weeks prior","Confirm training materials are accessible","Program Assistant",[]],
  ["6 weeks prior","Keep draft resources hidden until the program starts","Program Assistant",[]],
  ["6 weeks prior","Schedule the first meeting with the lead instructor","Program Manager",[]],
  ["6 weeks prior","Set up a shared folder for the lead instructor","Program Manager",[]],
  ["5 weeks prior","Test the registration system before it opens","Program Assistant",[]],
  ["5 weeks prior","Design the program flyer","Program Manager",[]],
  ["5 weeks prior","Translate the flyer into a second language","Program Assistant",[]],
  ["5 weeks prior","Invite waitlisted families to register","Program Assistant",[]],
  ["5 weeks prior","Invite community contacts to register","Program Assistant",[]],
  ["5 weeks prior","Customize training quizzes for this site","Program Assistant",["Program Manager"]],
  ["5 weeks prior","Create a scheduling poll for the virtual training session","Program Manager",[]],
  ["5 weeks prior","Send the first volunteer announcement email","Program Manager",[]],
  ["4 weeks prior","Send the volunteer roster to the host for screening","Program Manager",[]],
  ["4 weeks prior","Select lead instructors","Program Manager",["Executive Director"]],
  ["4 weeks prior","Notify selected lead instructors","Program Manager",[]],
  ["4 weeks prior","Collect uniform sizes from lead instructors","Program Manager",[]],
  ["4 weeks prior","Record uniform sizes in the planning sheet","Program Manager",[]],
  ["4 weeks prior","Verify the planning sheet is accurate","Program Assistant",["Program Manager"]],
  ["4 weeks prior","Verify program details in the tracking system","Program Assistant",[]],
  ["4 weeks prior","Research follow-on options for participating families","Program Assistant",[]],
  ["4 weeks prior","Collect availability from volunteers who cannot attend every session","Program Manager",[]],
  ["4 weeks prior","Collect safety-staff availability if the organization is providing it","Program Manager",[]],
  ["4 weeks prior","Publish the backup schedule in the site folder","Program Manager",[]],
  ["3 weeks prior","Finalize the family resources handout (print and digital versions)","Program Assistant",[]],
  ["3 weeks prior","Hold the first planning meeting with the lead instructor","Program Manager",[]],
  ["3 weeks prior","Schedule the follow-up meeting for the same week","Program Manager",[]],
  ["3 weeks prior","Ship or deliver supplies to the host site","Operations Director",[]],
  ["3 weeks prior","Align communications staff at both organizations on content plans","Marketing Director",["Program Manager"]],
  ["2 weeks prior","Send the second volunteer update email","Program Manager",[]],
  ["2 weeks prior","Confirm the virtual training date and time","Program Manager",[]],
  ["2 weeks prior","Send calendar invitations for the virtual training","Program Manager",[]],
  ["2 weeks prior","Send printed materials to the print shop","Program Manager",[]],
  ["2 weeks prior","Send the document checklist to lead instructors","Program Manager",[]],
  ["1 week prior","Send the third volunteer update email","Program Manager",[]],
  ["1 week prior","Run the virtual volunteer training","Program Manager",[]],
  ["1 week prior","Hold the third lead instructor meeting","Program Manager",[]],
  ["1 week prior","Schedule the fourth lead instructor meeting","Program Manager",[]],
  ["1 week prior","Hold the fourth lead instructor meeting to walk through the daily plan","Program Manager",[]],
  ["1 week prior","Send final registration lists to the host","Program Manager",[]],
  ["1 week prior","Load the registration list into the messaging platform","Program Assistant",[]],
  ["1 week prior","Keep in regular contact with host staff","Program Manager",[]],
  ["1 week prior","Email families a one-week reminder","Program Assistant",[]],
  ["1 week prior","Text families a one-week reminder","Program Manager",[]],
  ["1 week prior","Finalize the detailed preparation email to families","Program Assistant",[]],
  ["5 days prior","Share training completion status with lead instructors","Program Manager",[]],
  ["5 days prior","Post a final fundraising reminder","Marketing Director",[]],
  ["5 days prior","Ask the host to share the fundraising post","Marketing Director",[]],
  ["4 days prior","Send families the detailed preparation email","Program Assistant",[]],
  ["2 days prior","Text families a two-day reminder","Program Assistant",[]],
  ["2 days prior","Update registrations for cancellations and waitlist changes","Program Assistant",["Program Manager"]],
  ["2 days prior","Send attendance sheets to lead instructors","Program Manager",[]],
  ["2 days prior","Remind volunteers who have not finished training","Program Manager",[]],
  ["Program day 1","Send the day-one email to volunteers","Program Manager",[]],
  ["Program day 1","Send lead instructors an encouraging message","Program Manager",[]],
  ["Program day 1","Send participants a final reminder","Program Assistant",[]],
  ["Program day 2","Text families after day one and follow up with those who did not attend","Program Assistant",[]],
  ["Program day 2","Email volunteers a summary of day one","Program Manager",[]],
  ["Program day 2","Check in with lead instructors after day one","Program Manager",[]],
  ["Program day 2","Remind lead instructors to submit attendance after each session","Program Manager",[]],
  ["Program day 3","Notify families who missed sessions about the attendance policy","Program Assistant",[]],
  ["Program day 3","Check in with the host coach","Program Manager",[]],
  ["Program day 3","Send the day-three email to volunteers","Program Manager",[]],
  ["Program day 3","Update the contact list to remove families no longer participating","Program Assistant",[]],
  ["Program day 3","Check in with lead instructors","Program Manager",[]],
  ["Program day 3","Text families who attended","Program Assistant",[]],
  ["Program day 3","Publish a midweek progress post","Marketing Director",["Executive Director"]],
  ["Program day 4","Send the day-four email to volunteers","Program Manager",[]],
  ["Program day 5","Text families on the final day","Program Assistant",[]],
  ["Program day 5","Email volunteers on the final day","Program Manager",[]],
  ["Program day 5","Text volunteers on the final day","Program Manager",[]],
  ["Program day 5","Send photos and video from the program to marketing","Program Manager",[]],
  ["3 days post","Email lead instructors a follow-up","Program Manager",[]],
  ["3 days post","Set up folders for post-program records","Program Assistant",[]],
  ["3 days post","Schedule a debrief with lead instructors","Program Manager",[]],
  ["3 days post","Contact host compliance about next steps for facility paperwork","Program Manager",[]],
  ["5 days post","Email families a thank-you with next steps and a survey link","Program Assistant",[]],
  ["5 days post","Email volunteers to thank them and ask for feedback","Program Manager",[]],
  ["5 days post","Plan how to collect or return leftover supplies","Operations Director",["Program Manager"]],
  ["5 days post","Archive the program folder","Program Assistant",[]],
  ["5 days post","Compile program data for reporting","Program Assistant",["Program Manager"]],
  ["5 days post","Verify signed forms match registration records","Program Assistant",[]],
  ["1 week post","Create certificates for instructors","Program Assistant",[]],
  ["1 week post","Email certificates to instructors","Program Manager",[]],
  ["1 week post","Arrange return shipping for remaining supplies","Program Assistant",["Program Manager"]],
  ["1 week post","Update the planning sheet with actual participant counts","Program Assistant",[]],
  ["2 weeks post","Send families a second survey reminder","Program Assistant",[]],
  ["2 weeks post","Draft the post-program report","Marketing Director",["Program Manager","Operations Director","Program Assistant"]],
  ["2 weeks post","Consider offering volunteers an incentive for sharing posts","Program Manager",["Operations Director"]],
  ["2 weeks post","Ask lead instructors to share their experience online","Program Manager",[]],
  ["2 weeks post","Send a custom update to donors who supported the campaign","Marketing Director",["Executive Director"]],
  ["2 weeks post","Send personalized thank-you notes to donors","Marketing Director",["Executive Director"]],
  ["2 weeks post","Invite volunteers and donors to follow the organization on professional networks","Program Manager",[]],
  ["2 weeks post","Invite volunteers to follow the organization on social media","Program Manager",[]],
  ["3 weeks post","Send the report to lead instructors, the coach and host compliance","Program Manager",[]],
  ["3 weeks post","Send families a final survey reminder","Program Assistant",[]],
  ["3 weeks post","Share the report with prospects who declined to sponsor","Executive Director",[]],
  ["3 weeks post","Send the report to sponsors","Program Manager",["Executive Director"]],
  ["3 weeks post","Publish the report online","Marketing Director",["Executive Director"]],
  ["3 weeks post","Publish a celebratory post tagging partner groups","Marketing Director",[]],
  ["3 weeks post","Publish a post recognizing donors and supporters","Marketing Director",["Executive Director"]],
  ["4 weeks post","Draw a winner for the survey incentive and document the process","Program Manager",["Program Assistant"]],
  ["4 weeks post","Contact the winner to confirm contact details","Program Assistant",[]],
  ["4 weeks post","Send the incentive to the winner","Operations Director",[]],
  ["4 weeks post","Archive all shared folders","Program Assistant",[]],
  ["4 weeks post","Add new partner organizations to the tracking system for future programs","Program Assistant",[]],
  ["2 months post","Reconnect with the host coach about running the program again","Program Manager",[]]
];


// NMU Launch — data layer. The UI only talks to an adapter with this shape:
//   listAll() -> {Users, ProgramTypes, TemplateTasks, Programs, Tasks, ChangeLog}
//   createMany(table, recs) · update(table, id, patch) · updateMany(table, [{id, patch}]) · reset()
// Mock adapter persists to localStorage. The Airtable adapter is used when
// window.NMU_AIRTABLE = { proxyUrl: '/api/airtable' } is set before load (index.html does this on
// a deployed site). The proxy (api/airtable/[table].js) adds the AIRTABLE_TOKEN server-side and
// forwards to https://api.airtable.com/v0/{BASE_ID}/{table}. Never put the token in the browser.

const ROLES = ['Program Manager', 'Program Assistant', 'Executive Director', 'Marketing Director', 'Operations Director', 'Grant Writer', 'Partner'];
const STATUSES = ['Not started', 'In progress', 'Blocked', 'Done'];

// Activity types. Tasks are color-coded by these. A step's category is suggested from its wording
// (categorize) until someone sets it in Airtable or in the app.
const CATEGORIES = ['Funding', 'Admin', 'Outreach', 'Logistics', 'Instruction'];
const CAT_RULES = [
  ['Funding', /fund|donat|donor|sponsor|grant|matching gift|in-kind|business partners/i],
  ['Logistics', /suppl|\bship|inventory|uniform|print/i],
  ['Instruction', /instructor|training|quiz|coach|attendance|lesson|certificate|daily plan/i],
  ['Outreach', /reminder|photos|publish a|follow-up meeting/i],
  ['Admin', /agreement|insurance|release form|paperwork|compliance|tracking system|planning sheet|folder|archive|data for|report|verify|records?\b|registration (list|system)|screening|policy|contact list|signed forms|resources hidden|outline/i],
  ['Outreach', /email|text |texts|post|social|flyer|invite|announce|campaign|famil|reach out|contact|communications|share|follow|introductions|relationships|clubs|volunteer|winner|incentive|thank/i],
  ['Logistics', /schedul|calendar|availability|meeting|kickoff|brief/i],
];
const CAT_BY_ROLE = { 'Grant Writer': 'Funding', 'Marketing Director': 'Outreach', 'Operations Director': 'Logistics', 'Partner': 'Logistics' };
const categorize = (name, role) => (CAT_RULES.find(([, re]) => re.test(name || '')) || [CAT_BY_ROLE[role] || 'Admin'])[0];

// State for grouping programs: the State field, else a trailing two-letter code in the location ("Seattle WA").
const stateOf = p => (p.state || (/\b([A-Z]{2})\s*$/.exec(p.location || '') || [])[1] || '').toUpperCase();
const cityOf = p => p.city || '';

// Task links are stored one per line as "Title | https://…".
const parseLinks = txt => String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  const i = l.lastIndexOf(' | ');
  return i > 0 ? { title: l.slice(0, i).trim(), url: l.slice(i + 3).trim() } : { title: l, url: l };
});
const formatLinks = list => (list || []).map(x => (x.title && x.title !== x.url ? `${x.title} | ${x.url}` : x.url)).join('\n');

// Table and field names in NMU's Airtable base (see "NMU Airtable Design").
// If an admin renames a table or field in Airtable, change the name here too.
const AT = {
  types: { table: 'Template List', name: 'List Name (Unique)', code: 'Code', description: 'Description', status: 'Status' },
  steps: { table: 'Steps', name: 'Short Description', days: 'Days', types: 'Template', role: 'Roles', support: 'Supporting Roles', deps: 'Dependencies', partner: 'Partner Owned', category: 'Category' },
  roles: { table: 'Roles', name: 'Role Name' },
  users: { table: 'Users', email: 'Email Address', first: 'First Name', last: 'Last Name', status: 'Status', roles: 'Roles', site: 'Partner Site' },
  sites: { table: 'Site', name: 'Program Name', location: 'Program Location', partnerOrg: 'Partner Org', pocName: 'POC Name', pocEmail: 'POC Email', pocPhone: 'POC Phone', shipping: 'Shipping Address', city: 'City', state: 'State' },
  sessions: { table: 'Session', label: 'Session Name', site: 'Site', start: 'Start Date', status: 'Status', hours: 'Program Hours', instructors: 'Instructors', type: 'Program Type', manager: 'Program Manager', drive: 'Drive Folder', pinned: 'Pinned', archived: 'Archived' },
  instructors: { table: 'Instructors', name: 'Instructor Name' },
  work: { table: 'Work', session: 'Session', step: 'Steps', name: 'Task Name', due: 'Due Date', manualDue: 'Manual Due Date', offset: 'Offset Days', status: 'Task Status', completed: 'Completed Date', role: 'Role', owner: 'Owner', notes: 'Notes', deps: 'Depends On', partner: 'Partner Owned', category: 'Category', priority: 'Priority', deleted: 'Deleted', attachments: 'Attachments', links: 'Links' },
  log: { table: 'Change Log', at: 'Timestamp', user: 'User', session: 'Session', work: 'Work', field: 'Field', from: 'Old Value', to: 'New Value', note: 'Note' },
};
// Program fields stored on the Site record (the rest live on the Session).
const SITE_KEYS = ['name', 'location', 'partnerOrg', 'pocName', 'pocEmail', 'pocPhone', 'shipping', 'city', 'state'];

// ---------- dates ----------
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const diffDays = (a, b) => Math.round((parse(a) - parse(b)) / 86400000);
const fmt = s => s ? parse(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—';
const fmtLong = s => s ? parse(s).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '—';
const fmtWhen = ts => new Date(ts).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const rid = p => `${p}_${Math.random().toString(36).slice(2, 10)}`;

// Planning can start up to 6 months before Day 1.
const PHASES = [
  { label: '4–6 months prior', test: o => o <= -120 },
  { label: '3–4 months prior', test: o => o > -120 && o <= -90 },
  { label: '2–3 months prior', test: o => o > -90 && o <= -60 },
  { label: '1–2 months prior', test: o => o > -60 && o <= -30 },
  { label: 'Final month', test: o => o > -30 && o <= -8 },
  { label: 'Final week', test: o => o > -8 && o < 0 },
  { label: 'Program week (days 1–5)', test: o => o >= 0 && o <= 4 },
  { label: 'Post-program', test: o => o > 4 },
];
const phaseOf = o => (PHASES.find(p => p.test(o)) || PHASES[0]).label;
const timingLabel = o => {
  if (o >= 0 && o <= 4) return `Program day ${o + 1}`;
  const a = o < 0 ? -o : o - 4, side = o < 0 ? 'prior' : 'post';
  if (a >= 60 && a % 30 === 0) return `${a / 30} months ${side}`;
  if (a % 7 === 0) return a === 7 ? `1 week ${side}` : `${a / 7} weeks ${side}`;
  return `${a} day${a > 1 ? 's' : ''} ${side}`;
};

// ---------- timeline generation (PRD §10) ----------
function generateTasks({ program, templates, users }) {
  const tpl = templates.filter(t => t.types.includes(program.typeId)).sort((a, b) => a.offset - b.offset);
  const idFor = Object.fromEntries(tpl.map(t => [t.id, rid('tsk')]));
  const active = users.filter(u => u.active);
  return tpl.map(t => {
    const holders = t.role === 'Partner'
      ? active.filter(u => u.role === 'Partner' && u.programId === program.id)
      : active.filter(u => u.role === t.role);
    return {
      id: idFor[t.id], programId: program.id, templateId: t.id, name: t.name,
      due: addDays(program.day1, t.offset), status: 'Not started', role: t.role,
      ownerId: holders.length === 1 ? holders[0].id : '', notes: '',
      dependsOn: (t.dependsOn || []).map(d => idFor[d]).filter(Boolean),
      partnerOwned: !!t.partnerOwned, manualDate: false, supportRoles: t.supportRoles || [],
      category: t.category || categorize(t.name, t.role), priority: false, attachments: [], links: [],
    };
  });
}

// ---------- seed ----------
const A = ['typ_LTS', 'typ_SSS', 'typ_YMCA', 'typ_CITY'];

// Timeline label from the NMU sheet -> days from Day 1. Program days 1–5 = offsets 0–4;
// "post" counts from the last program day (offset 4). [ASSUMPTION: 5-day program, 30-day months]
function parseTiming(label) {
  const l = label.toLowerCase(), n = parseInt(l.match(/\d+/)?.[0] || '0', 10);
  if (l.startsWith('program day')) return n - 1;
  const unit = /month/.test(l) ? 30 : /week/.test(l) ? 7 : 1;
  return /prior/.test(l) ? -n * unit : 4 + n * unit;
}

// Program-type rules applied to the shared sheet (PRD §10.2). Edit in the Program types screen.
const ONLY = {
  'Invite student athletes to sign up as volunteers': ['typ_SSS'],
  'Ask the host contact to share the campaign with alumni': ['typ_SSS'],
  'Test the registration system before it opens': ['typ_LTS', 'typ_SSS'],
  'Invite waitlisted families to register': ['typ_LTS', 'typ_SSS'],
  'Invite community contacts to register': ['typ_LTS', 'typ_SSS'],
};
// Added for type-specific and partner-owned work — not in NMU's sheet.
const EXTRA = [
  ['4 months prior', 'Partner: send site details (contact, shipping address, pool hours)', 'Partner', [], A, true],
  ['3 months prior', 'Compliance & legal review with city', 'Executive Director', [], ['typ_CITY'], false],
  ['5 weeks prior', 'Partner: publish listing in city registration system', 'Partner', [], ['typ_CITY'], true],
  ['5 weeks prior', 'Partner: open YMCA member registration', 'Partner', [], ['typ_YMCA'], true],
  ['3 weeks prior', 'Partner: confirm supplies received on site', 'Partner', [], A, true],
];
const DEPS = [
  ['Review and revise agreements as needed', 'Decide which agreement type will govern the partnership'],
  ['File the signed partnership agreement in the shared folder', 'Review and revise agreements as needed'],
  ['Notify selected lead instructors', 'Select lead instructors'],
  ['Collect uniform sizes from lead instructors', 'Notify selected lead instructors'],
  ['Record uniform sizes in the planning sheet', 'Collect uniform sizes from lead instructors'],
  ['Ship or deliver supplies to the host site', 'Check current inventory of program supplies'],
  ['Partner: confirm supplies received on site', 'Ship or deliver supplies to the host site'],
  ['Send calendar invitations for the virtual training', 'Confirm the virtual training date and time'],
  ['Run the virtual volunteer training', 'Send calendar invitations for the virtual training'],
  ['Send families the detailed preparation email', 'Finalize the detailed preparation email to families'],
  ['Send final registration lists to the host', 'Test the registration system before it opens'],
  ['Email certificates to instructors', 'Create certificates for instructors'],
  ['Send the report to sponsors', 'Draft the post-program report'],
  ['Publish the report online', 'Draft the post-program report'],
  ['Contact the winner to confirm contact details', 'Draw a winner for the survey incentive and document the process'],
  ['Send the incentive to the winner', 'Contact the winner to confirm contact details'],
];
const TPL = (() => {
  const all = [...TEMPLATE_ROWS.map(r => [...r, null, false]), ...EXTRA];
  const list = all.map(([timing, name, role, support, types, partnerOwned], i) => ({
    id: 'tpl_' + String(i + 1).padStart(3, '0'), name, offset: parseTiming(timing), role, supportRoles: support,
    types: types || ONLY[name] || A, dependsOn: [], partnerOwned, category: categorize(name, role),
  }));
  const byName = Object.fromEntries(list.map(t => [t.name, t]));
  DEPS.forEach(([a, b]) => { if (byName[a] && byName[b]) byName[a].dependsOn.push(byName[b].id); });
  return list;
})();

function seed() {
  const t0 = today();
  const Users = [
    ['usr_jordan', 'Jordan Ellis', 'jordan@nmu.org', 'Program Manager'],
    ['usr_sam', 'Sam Okafor', 'sam@nmu.org', 'Program Assistant'],
    ['usr_taylor', 'Taylor Brooks', 'taylor@nmu.org', 'Executive Director'],
    ['usr_riley', 'Riley Chen', 'riley@nmu.org', 'Marketing Director'],
    ['usr_morgan', 'Morgan Patel', 'morgan@nmu.org', 'Operations Director'],
    ['usr_casey', 'Casey Nguyen', 'casey@nmu.org', 'Grant Writer'],
    ['usr_chris', 'Chris Dunn', 'cdunn@uw.edu', 'Partner', 'prg_uw'],
    ['usr_sarah', 'Sarah Lin', 'slin@ymcatacoma.org', 'Partner', 'prg_ymca'],
  ].map(([id, name, email, role, programId]) => ({ id, name, email, role, programId: programId || '', active: true }));
  const ProgramTypes = [
    ['typ_LTS', 'LTS', 'Learn to Swim', 'Youth lessons at a partner pool. NMU runs registration and waivers.'],
    ['typ_SSS', 'SSS', 'Collegiate Swim Safely Series', 'Campus series for adult students. Student outreach, no parent consent.'],
    ['typ_YMCA', 'YMCA', 'YMCA partnership', 'The Y registers members through its own system; NMU staffs instruction.'],
    ['typ_CITY', 'CITY', 'City program', 'City parks department lists and registers. Extra compliance review.'],
  ].map(([id, code, name, description]) => ({ id, code, name, description }));
  const Programs = [
    { id: 'prg_uw', name: 'UW Swim Safely Series', typeId: 'typ_SSS', location: 'UW IMA Pool, Seattle WA', day1: addDays(t0, 24), partnerOrg: 'UW Recreation', pocName: 'Chris Dunn (Head Coach)', pocEmail: 'cdunn@uw.edu', pocPhone: '206-555-0142', shipping: '3924 Montlake Blvd NE, Seattle WA 98195', hours: 'Tue/Thu 6–8 PM', instructors: 'Jordan P., Alex R.', driveUrl: 'https://drive.google.com/drive/folders/uw-sss', managerId: 'usr_jordan', status: 'Active', city: 'Seattle', state: 'WA', pinned: true, archived: false },
    { id: 'prg_ymca', name: 'YMCA Tacoma Learn to Swim', typeId: 'typ_YMCA', location: 'Center for Healthy Living, Tacoma WA', day1: addDays(t0, 68), partnerOrg: 'YMCA of Pierce County', pocName: 'Sarah Lin (Aquatics Director)', pocEmail: 'slin@ymcatacoma.org', pocPhone: '253-555-0188', shipping: '1144 Market St, Tacoma WA 98402', hours: 'Sat 9 AM–12 PM', instructors: 'Sam T.', driveUrl: '', managerId: 'usr_jordan', status: 'Active', city: 'Tacoma', state: 'WA', pinned: false, archived: false },
    { id: 'prg_rb', name: 'Rainier Beach Community Swim', typeId: 'typ_CITY', location: 'Rainier Beach Pool, Seattle WA', day1: addDays(t0, 118), partnerOrg: 'Seattle Parks & Recreation', pocName: '', pocEmail: '', pocPhone: '', shipping: '', hours: '', instructors: '', driveUrl: '', managerId: 'usr_jordan', status: 'Active', city: 'Seattle', state: 'WA', pinned: false, archived: false },
    { id: 'prg_bel', name: 'Bellevue Learn to Swim Pilot', typeId: 'typ_LTS', location: 'Bellevue Aquatic Center, Bellevue WA', day1: addDays(t0, -35), partnerOrg: 'City of Bellevue Aquatics', pocName: 'Ken Ward', pocEmail: 'kward@bellevue.gov', pocPhone: '425-555-0110', shipping: '601 143rd Ave NE, Bellevue WA 98007', hours: 'Mon/Wed 4–6 PM', instructors: 'Jordan P.', driveUrl: 'https://drive.google.com/drive/folders/bel-lts', managerId: 'usr_jordan', status: 'Active', city: 'Bellevue', state: 'WA', pinned: false, archived: false },
    { id: 'prg_pdx', name: 'Portland Parks Learn to Swim', typeId: 'typ_CITY', location: 'Matt Dishman Pool, Portland OR', day1: addDays(t0, 52), partnerOrg: 'Portland Parks & Recreation', pocName: 'Dana Ruiz (Aquatics Supervisor)', pocEmail: 'druiz@portlandoregon.gov', pocPhone: '503-555-0127', shipping: '77 NE Knott St, Portland OR 97212', hours: 'Sat/Sun 10 AM–12 PM', instructors: '', driveUrl: '', managerId: 'usr_jordan', status: 'Active', city: 'Portland', state: 'OR', pinned: false, archived: false },
    { id: 'prg_old', name: 'Spokane Learn to Swim (spring)', typeId: 'typ_LTS', location: 'Hillyard Pool, Spokane WA', day1: addDays(t0, -170), partnerOrg: 'Spokane Parks', pocName: 'Lee Park', pocEmail: 'lpark@spokanecity.org', pocPhone: '509-555-0190', shipping: '', hours: 'Mon–Fri 9–11 AM', instructors: 'Alex R.', driveUrl: '', managerId: 'usr_jordan', status: 'Complete', city: 'Spokane', state: 'WA', pinned: false, archived: true },
  ];
  let Tasks = [];
  for (const p of Programs) Tasks.push(...generateTasks({ program: p, templates: TPL, users: Users }));
  Tasks = Tasks.map((t, i) => {
    const d = diffDays(t.due, t0);
    const status = t.programId === 'prg_old' || d < -2 ? 'Done' : d <= 7 ? (i % 2 ? 'In progress' : 'Not started') : 'Not started';
    return { ...t, status };
  });
  const set = (prog, name, patch) => { const t = Tasks.find(x => x.programId === prog && x.name === name); if (t) Object.assign(t, patch); };
  set('prg_uw', 'Send the volunteer roster to the host for screening', { status: 'Blocked', notes: `[${fmt(addDays(t0, -3))} · Jordan Ellis] Host compliance is backlogged on volunteer screening. Followed up by email.` });
  set('prg_uw', 'Ship or deliver supplies to the host site', { status: 'In progress', notes: `[${fmt(addDays(t0, -2))} · Morgan Patel] Kickboards backordered; vendor says ships this week.` });
  set('prg_uw', 'Select lead instructors', { status: 'In progress' });
  set('prg_ymca', 'Approach financial institutions and companies about matching gifts', { status: 'Not started' });
  set('prg_ymca', 'Launch a joint fundraising campaign with the host', { status: 'In progress' });
  set('prg_rb', 'Reach out to partner contacts at the host site', { status: 'In progress' });
  set('prg_uw', 'Send the volunteer roster to the host for screening', { priority: true });
  set('prg_ymca', 'Launch a joint fundraising campaign with the host', { priority: true, links: [{ title: 'Campaign page draft', url: 'https://docs.google.com/document/d/example' }] });
  set('prg_pdx', 'Send the host the required insurance paperwork for review', { priority: true });
  const ChangeLog = [
    [-3, 'usr_jordan', 'prg_uw', 'Send the volunteer roster to the host for screening', 'Status', 'In progress', 'Blocked', 'Host screening backlog'],
    [-4, 'usr_jordan', 'prg_ymca', '', 'Day 1', fmt(addDays(t0, 61)), fmt(addDays(t0, 68)), 'Pool maintenance closure moved launch a week; 24 open tasks shifted'],
    [-2, 'usr_morgan', 'prg_uw', 'Ship or deliver supplies to the host site', 'Status', 'Not started', 'In progress', ''],
    [-30, 'usr_jordan', 'prg_old', '', 'Archived', 'Active', 'Archived', 'Program finished; kept for reference'],
    [-1, 'usr_jordan', 'prg_rb', '', 'Program', '', 'Created', `Created from City program profile with ${Tasks.filter(x => x.programId === 'prg_rb').length} tasks`],
  ].map(([d, userId, programId, tpl, field, from, to, note], i) => {
    const t = tpl && Tasks.find(x => x.programId === programId && x.name === tpl);
    const at = parse(addDays(t0, d)); at.setHours(10 + i, 15);
    return { id: rid('log'), at: at.toISOString(), userId, programId, taskId: t ? t.id : '', field, from, to, note };
  });
  return { Users, ProgramTypes, TemplateTasks: TPL, Programs, Tasks, ChangeLog };
}

// ---------- adapters ----------
const KEY = 'nmu-launch-proto-db-v4';
const clone = o => JSON.parse(JSON.stringify(o));

function createMockAdapter() {
  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
  if (!db) db = seed();
  const persist = () => localStorage.setItem(KEY, JSON.stringify(db));
  persist();
  // Test switch: ?mock=1&lag=300 makes the sample data behave like the live adapter on a slow connection: writes run
  // one at a time and take `lag` ms; a read waits for the writes queued before it, then returns what it saw when it
  // started, 2x`lag` ms later. The app also reloads after each write, like it does live.
  const lag = (() => { try { return Number((/[?&]lag=(\d+)/.exec(location.search) || [])[1]) || 0; } catch (e) { return 0; } })();
  const wait = ms => (lag ? new Promise(r => setTimeout(r, ms)) : null);
  let queue = Promise.resolve();
  const queued = fn => { if (!lag) return Promise.resolve().then(fn); const p = queue.catch(() => { }).then(fn); queue = p; return p; };
  return {
    mode: 'mock',
    simulateServer: lag > 0,
    async listAll() { if (lag) await queue.catch(() => { }); const snap = clone(db); await wait(lag * 2); return snap; },
    createMany: (table, recs) => queued(async () => { await wait(lag / 2); db[table].push(...clone(recs)); persist(); return recs; }),
    update: (table, id, patch) => queued(async () => { await wait(lag); db[table] = db[table].map(r => r.id === id ? { ...r, ...patch } : r); persist(); }),
    updateMany: (table, list) => queued(async () => { await wait(lag); const m = Object.fromEntries(list.map(x => [x.id, x.patch])); db[table] = db[table].map(r => m[r.id] ? { ...r, ...m[r.id] } : r); persist(); }),
    async reset() { db = seed(); persist(); return clone(db); },
    // Sample data keeps small files in this browser only (localStorage is limited to a few MB).
    async uploadAttachment(taskId, file) {
      if (file.size > 400 * 1024) throw new Error('Sample data mode keeps files under 400 KB. The live app accepts up to 3 MB.');
      const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(file); });
      const att = { id: rid('att'), filename: file.name, url, size: file.size, type: file.type };
      db.Tasks = db.Tasks.map(t => t.id === taskId ? { ...t, attachments: [...(t.attachments || []), att] } : t); persist();
      return (db.Tasks.find(t => t.id === taskId) || {}).attachments || [att];
    },
  };
}

// ---------- Airtable adapter ----------
// Translates between the app's tables (Programs, Tasks, TemplateTasks, ProgramTypes, Users, ChangeLog)
// and NMU's base (Session + Site, Work, Steps, Template List, Users + Roles, Change Log).
//   Program      = a Session, plus the Site it runs at (name, location, contact, shipping live on the Site)
//   Task         = a Work record; its due date is calculated in Airtable from the Session start date
//   Template task = a Step; one shared list, each step tagged with the program types it applies to
// Offsets: the app counts days from Day 1 (negative = before); Airtable's "Days" counts days before
// the start date (positive = before). Airtable days = -(app offset).
function createAirtableAdapter({ proxyUrl }) {
  const A = AT;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let lastCall = 0;
  const request = async (url, { method = 'GET', body } = {}) => {
    const wait = 220 - (Date.now() - lastCall); // Airtable allows 5 requests per second per base
    if (wait > 0) await sleep(wait);
    lastCall = Date.now();
    // Optional team passcode: the server asks for one only when APP_PASSCODE is set there.
    const store = (() => { try { return window.localStorage; } catch (e) { return null; } })();
    const send = () => fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', 'X-App-Passcode': (store && store.getItem('nmu_passcode')) || '' },
      body: body ? JSON.stringify(body) : undefined,
    });
    let res = await send();
    // Sign-in is on and the session ended: show the sign-in screen instead of the passcode prompt.
    if ((res.status === 401 || res.status === 403) && window.NMUAuth) {
      const j = await res.clone().json().catch(() => ({}));
      const code = j && j.error && j.error.code;
      if (code === 'signin' || code === 'timeout' || code === 'pending') { window.NMUAuth.expired(code); throw new Error('Signed out'); }
    }
    for (let tries = 0; res.status === 401 && tries < 3; tries++) {
      const code = window.prompt(tries ? 'That passcode didn’t work. Try again:' : 'Enter the team passcode:');
      if (code == null) break;
      if (store) store.setItem('nmu_passcode', code.trim());
      res = await send();
    }
    if (!res.ok) {
      let msg = `Airtable ${res.status}`;
      try { const j = await res.json(); if (j.error) msg += ` · ${j.error.message || j.error.type || j.error}`; } catch (e) { }
      throw new Error(msg);
    }
    return res.json();
  };
  const call = (table, { method = 'GET', query = '', body } = {}) => request(`${proxyUrl}/${encodeURIComponent(table)}${query}`, { method, body });
  const uploadUrl = proxyUrl.replace(/\/airtable\/?$/, '') + '/upload';
  const listTable = async table => {
    const out = []; let offset = '';
    do {
      const j = await call(table, { query: offset ? `?offset=${encodeURIComponent(offset)}` : '' });
      out.push(...j.records); offset = j.offset || '';
    } while (offset);
    return out;
  };
  const chunks = (a, n = 10) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
  const one = v => (Array.isArray(v) ? v[0] : v) || '';
  const many = v => (Array.isArray(v) ? v : []);

  // Records the app creates get a temporary id ("prg_…", "tsk_…") until Airtable answers.
  const ids = {};
  const real = id => ids[id] || id;
  const isRec = id => /^rec[A-Za-z0-9]{14}$/.test(id || '');
  const link = id => (isRec(real(id)) ? [real(id)] : []);
  const links = list => (list || []).map(real).filter(isRec);

  // Writes run one at a time, in order, so a record exists before anything links to it.
  let queue = Promise.resolve();
  const queued = fn => { const p = queue.catch(() => { }).then(fn); queue = p; return p; };

  let cache = { Programs: [], Tasks: [], TemplateTasks: [], roleId: {} };
  const roleLink = name => (cache.roleId[name] ? [cache.roleId[name]] : []);
  const roleLinks = names => (names || []).map(n => cache.roleId[n]).filter(Boolean);
  const programOf = id => cache.Programs.find(p => p.id === real(id));

  async function listAll() {
    const T = await listTable(A.types.table), S = await listTable(A.steps.table), R = await listTable(A.roles.table);
    const U = await listTable(A.users.table), Si = await listTable(A.sites.table), Se = await listTable(A.sessions.table);
    const I = await listTable(A.instructors.table), W = await listTable(A.work.table), L = await listTable(A.log.table);
    const roleName = Object.fromEntries(R.map(r => [r.id, r.fields[A.roles.name] || '']));
    const roleId = Object.fromEntries(R.map(r => [r.fields[A.roles.name], r.id]));
    const siteById = Object.fromEntries(Si.map(r => [r.id, r]));
    const instName = Object.fromEntries(I.map(r => [r.id, r.fields[A.instructors.name] || '']));

    const ProgramTypes = T.filter(r => r.fields[A.types.status] !== 'Inactive').map(r => {
      const f = r.fields;
      return { id: r.id, code: f[A.types.code] || f[A.types.name] || '', name: f[A.types.name] || '', description: f[A.types.description] || '' };
    });
    const TemplateTasks = S.map(r => {
      const f = r.fields;
      return {
        id: r.id, name: f[A.steps.name] || '', offset: -(Number(f[A.steps.days]) || 0), role: roleName[one(f[A.steps.role])] || '',
        supportRoles: many(f[A.steps.support]).map(id => roleName[id]).filter(Boolean), types: many(f[A.steps.types]),
        dependsOn: many(f[A.steps.deps]), partnerOwned: !!f[A.steps.partner],
        category: f[A.steps.category] || '', categorySet: !!f[A.steps.category],
      };
    });
    TemplateTasks.forEach(t => { if (!t.category) t.category = categorize(t.name, t.role); });
    const tplById = Object.fromEntries(TemplateTasks.map(t => [t.id, t]));
    const Programs = Se.map(r => {
      const f = r.fields, site = siteById[one(f[A.sessions.site])], sf = site ? site.fields : {};
      return {
        id: r.id, siteId: site ? site.id : '', name: sf[A.sites.name] || f[A.sessions.label] || 'Untitled program',
        typeId: one(f[A.sessions.type]), location: sf[A.sites.location] || '', day1: f[A.sessions.start] || '', status: f[A.sessions.status] || 'Not started',
        partnerOrg: sf[A.sites.partnerOrg] || '', pocName: sf[A.sites.pocName] || '', pocEmail: sf[A.sites.pocEmail] || '', pocPhone: sf[A.sites.pocPhone] || '',
        shipping: sf[A.sites.shipping] || '', hours: f[A.sessions.hours] || '',
        instructors: many(f[A.sessions.instructors]).map(id => instName[id]).filter(Boolean).join(', '),
        driveUrl: f[A.sessions.drive] || '', managerId: one(f[A.sessions.manager]),
        city: sf[A.sites.city] || '', state: sf[A.sites.state] || '', pinned: !!f[A.sessions.pinned], archived: !!f[A.sessions.archived],
      };
    });
    const Tasks = W.map(r => {
      const f = r.fields, tpl = tplById[one(f[A.work.step])] || {};
      return {
        id: r.id, programId: one(f[A.work.session]), templateId: one(f[A.work.step]), name: f[A.work.name] || tpl.name || 'Untitled task',
        due: f[A.work.due] || '', status: f[A.work.status] || (f[A.work.completed] ? 'Done' : 'Not started'), doneOn: f[A.work.completed] || '',
        role: roleName[one(f[A.work.role])] || tpl.role || '', ownerId: one(f[A.work.owner]), notes: f[A.work.notes] || '',
        dependsOn: many(f[A.work.deps]), partnerOwned: !!f[A.work.partner], manualDate: !!f[A.work.manualDue],
        supportRoles: tpl.supportRoles || [],
        category: f[A.work.category] || tpl.category || '', categorySet: !!f[A.work.category], priority: !!f[A.work.priority], deleted: !!f[A.work.deleted],
        attachments: many(f[A.work.attachments]).map(a => ({ id: a.id, filename: a.filename, url: a.url, size: a.size, type: a.type })),
        links: parseLinks(f[A.work.links]),
      };
    });
    // A partner sees the program at their site: the next one coming up, else the most recent.
    const t0 = today();
    const partnerProgram = siteId => {
      const at = Programs.filter(p => p.siteId && p.siteId === siteId && !p.archived).sort((a, b) => (a.day1 < b.day1 ? -1 : 1));
      return (at.find(p => p.day1 >= t0) || at[at.length - 1] || {}).id || '';
    };
    const Users = U.map(r => {
      const f = r.fields, name = [f[A.users.first], f[A.users.last]].filter(Boolean).join(' ');
      return {
        id: r.id, name: name || f[A.users.email] || 'Unnamed user', email: f[A.users.email] || '', role: roleName[one(f[A.users.roles])] || '',
        programId: partnerProgram(one(f[A.users.site])), active: f[A.users.status] !== 'Inactive',
      };
    });
    const ChangeLog = L.map(r => {
      const f = r.fields;
      return {
        id: r.id, at: f[A.log.at] || r.createdTime, userId: one(f[A.log.user]), programId: one(f[A.log.session]), taskId: one(f[A.log.work]),
        field: f[A.log.field] || '', from: f[A.log.from] || '', to: f[A.log.to] || '', note: f[A.log.note] || '',
      };
    });
    Tasks.forEach(t => { if (!t.category) t.category = categorize(t.name, t.role); });
    const db = { Users, ProgramTypes, TemplateTasks, Programs, Tasks, ChangeLog };
    cache = { ...db, roleId };
    return JSON.parse(JSON.stringify(db));
  }

  // ----- app record -> Airtable fields -----
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const taskFields = (p, current = {}) => {
    const f = {};
    if (has(p, 'name')) f[A.work.name] = p.name;
    if (has(p, 'status')) { f[A.work.status] = p.status; f[A.work.completed] = p.status === 'Done' ? today() : null; }
    if (has(p, 'ownerId')) f[A.work.owner] = link(p.ownerId);
    if (has(p, 'notes')) f[A.work.notes] = p.notes;
    if (has(p, 'role')) f[A.work.role] = roleLink(p.role);
    if (has(p, 'dependsOn')) f[A.work.deps] = links(p.dependsOn);
    if (has(p, 'partnerOwned')) f[A.work.partner] = !!p.partnerOwned;
    if (has(p, 'category')) f[A.work.category] = p.category || null;
    if (has(p, 'priority')) f[A.work.priority] = !!p.priority;
    if (has(p, 'deleted')) f[A.work.deleted] = !!p.deleted;
    if (has(p, 'links')) f[A.work.links] = formatLinks(p.links);
    // Keeping an attachment means sending its id back; anything left out is removed.
    if (has(p, 'attachments')) f[A.work.attachments] = (p.attachments || []).map(a => ({ id: a.id }));
    if (p.manualDate === false) f[A.work.manualDue] = null;
    // A moved date is stored as a manual date. Dates that just follow Day 1 are left to Airtable's formula.
    if (has(p, 'due') && (p.manualDate === true || current.manualDate)) f[A.work.manualDue] = p.due || null;
    return f;
  };
  const sessionFields = p => {
    const f = {};
    if (has(p, 'day1')) f[A.sessions.start] = p.day1;
    if (has(p, 'typeId')) f[A.sessions.type] = link(p.typeId);
    if (has(p, 'hours')) f[A.sessions.hours] = p.hours;
    if (has(p, 'driveUrl')) f[A.sessions.drive] = p.driveUrl || null;
    if (has(p, 'managerId')) f[A.sessions.manager] = link(p.managerId);
    if (has(p, 'status') && ['Not started', 'In progress', 'Complete'].includes(p.status)) f[A.sessions.status] = p.status;
    if (has(p, 'pinned')) f[A.sessions.pinned] = !!p.pinned;
    if (has(p, 'archived')) f[A.sessions.archived] = !!p.archived;
    // "instructors" is a linked table in Airtable; it is read-only here (edit instructors in Airtable).
    return f;
  };
  const siteFields = p => {
    const f = {};
    for (const k of SITE_KEYS) if (has(p, k)) f[A.sites[k]] = p[k] || null;
    return f;
  };
  const stepFields = p => {
    const f = {};
    if (has(p, 'name')) f[A.steps.name] = p.name;
    if (has(p, 'offset')) f[A.steps.days] = -Number(p.offset || 0);
    if (has(p, 'role')) f[A.steps.role] = roleLink(p.role);
    if (has(p, 'supportRoles')) f[A.steps.support] = roleLinks(p.supportRoles);
    if (has(p, 'types')) f[A.steps.types] = links(p.types);
    if (has(p, 'dependsOn')) f[A.steps.deps] = links(p.dependsOn);
    if (has(p, 'partnerOwned')) f[A.steps.partner] = !!p.partnerOwned;
    if (has(p, 'category')) f[A.steps.category] = p.category || null;
    return f;
  };
  const userFields = p => {
    const f = {};
    if (has(p, 'name')) { const [first, ...rest] = String(p.name).trim().split(/\s+/); f[A.users.first] = first || ''; f[A.users.last] = rest.join(' '); }
    if (has(p, 'email')) f[A.users.email] = p.email || null;
    if (has(p, 'role')) f[A.users.roles] = roleLink(p.role);
    if (has(p, 'programId')) { const prog = programOf(p.programId); f[A.users.site] = prog && prog.siteId ? [prog.siteId] : []; }
    if (has(p, 'active')) f[A.users.status] = p.active ? 'Active' : 'Inactive';
    return f;
  };
  const typeFields = p => {
    const f = {};
    if (has(p, 'name')) f[A.types.name] = p.name;
    if (has(p, 'code')) f[A.types.code] = p.code;
    if (has(p, 'description')) f[A.types.description] = p.description;
    return f;
  };
  const logFields = e => ({
    [A.log.user]: link(e.userId), [A.log.session]: link(e.programId), [A.log.work]: link(e.taskId),
    [A.log.field]: e.field || '', [A.log.from]: String(e.from ?? ''), [A.log.to]: String(e.to ?? ''), [A.log.note]: e.note || '',
  });

  // One app patch can touch several Airtable tables (a Program = Session + Site).
  const patchToWrites = (table, id, p) => {
    const rid = real(id);
    if (table === 'Tasks') {
      const cur = cache.Tasks.find(t => t.id === rid) || {};
      if (has(p, 'manualDate')) cur.manualDate = p.manualDate;
      return [[A.work.table, rid, taskFields(p, cur)]];
    }
    if (table === 'Programs') {
      const prog = programOf(id) || {};
      const out = [[A.sessions.table, rid, sessionFields(p)]];
      if (prog.siteId) out.push([A.sites.table, prog.siteId, siteFields(p)]);
      // Completed tasks keep their dates when Day 1 moves: pin them before the start date changes.
      if (has(p, 'day1') && p.day1 !== prog.day1) {
        cache.Tasks.filter(t => t.programId === rid && t.status === 'Done' && !t.manualDate && t.due)
          .forEach(t => { t.manualDate = true; out.unshift([A.work.table, t.id, { [A.work.manualDue]: t.due }]); });
      }
      return out;
    }
    if (table === 'TemplateTasks') return [[A.steps.table, rid, stepFields(p)]];
    if (table === 'Users') return [[A.users.table, rid, userFields(p)]];
    if (table === 'ProgramTypes') return [[A.types.table, rid, typeFields(p)]];
    return []; // Change Log entries are never edited
  };
  const writeAll = async writes => {
    const byTable = {};
    for (const [t, id, fields] of writes) if (isRec(id) && Object.keys(fields).length) (byTable[t] = byTable[t] || []).push({ id, fields });
    for (const [t, recs] of Object.entries(byTable)) for (const c of chunks(recs)) await call(t, { method: 'PATCH', body: { records: c } });
  };
  const create = async (table, fieldsList) => {
    const made = [];
    for (const c of chunks(fieldsList)) { const j = await call(table, { method: 'POST', body: { records: c.map(fields => ({ fields })) } }); made.push(...j.records); }
    return made;
  };

  async function createMany(table, recs) {
    if (table === 'Programs') {
      for (const r of recs) {
        const [site] = await create(A.sites.table, [siteFields(r)]);
        const [session] = await create(A.sessions.table, [{ ...sessionFields({ ...r, status: 'Not started' }), [A.sessions.site]: [site.id] }]);
        ids[r.id] = session.id;
        cache.Programs.push({ ...r, id: session.id, siteId: site.id });
      }
    } else if (table === 'Tasks') {
      const fieldsList = recs.map(r => {
        const prog = programOf(r.programId) || {}, tpl = cache.TemplateTasks.find(t => t.id === real(r.templateId));
        const offset = tpl ? tpl.offset : (prog.day1 && r.due ? diffDays(r.due, prog.day1) : 0);
        return {
          ...taskFields({ ...r, dependsOn: undefined, attachments: undefined }), [A.work.session]: link(r.programId), [A.work.step]: link(r.templateId),
          [A.work.offset]: -offset, [A.work.manualDue]: r.manualDate ? r.due || null : null,
        };
      });
      const made = await create(A.work.table, fieldsList);
      made.forEach((m, i) => { ids[recs[i].id] = m.id; });
      const withDeps = recs.filter(r => r.dependsOn && r.dependsOn.length); // second pass: links between new tasks
      for (const c of chunks(withDeps)) await call(A.work.table, { method: 'PATCH', body: { records: c.map(r => ({ id: real(r.id), fields: { [A.work.deps]: links(r.dependsOn) } })) } });
    } else if (table === 'TemplateTasks') {
      const made = await create(A.steps.table, recs.map(r => stepFields({ ...r, dependsOn: undefined })));
      made.forEach((m, i) => { ids[recs[i].id] = m.id; });
      const withDeps = recs.filter(r => r.dependsOn && r.dependsOn.length);
      for (const c of chunks(withDeps)) await call(A.steps.table, { method: 'PATCH', body: { records: c.map(r => ({ id: real(r.id), fields: { [A.steps.deps]: links(r.dependsOn) } })) } });
    } else if (table === 'Users') {
      const made = await create(A.users.table, recs.map(r => ({ ...userFields(r), [A.users.status]: 'Active' })));
      made.forEach((m, i) => { ids[recs[i].id] = m.id; });
    } else if (table === 'ProgramTypes') {
      const made = await create(A.types.table, recs.map(r => ({ ...typeFields(r), [A.types.status]: 'Active' })));
      made.forEach((m, i) => { ids[recs[i].id] = m.id; });
    } else if (table === 'ChangeLog') {
      await create(A.log.table, recs.map(logFields));
    }
    return Object.fromEntries(recs.map(r => [r.id, real(r.id)]));
  }

  return {
    mode: 'airtable',
    listAll: () => queue.catch(() => { }).then(listAll),
    createMany: (table, recs) => queued(() => createMany(table, recs)),
    update: (table, id, patch) => queued(() => writeAll(patchToWrites(table, id, patch))),
    updateMany: (table, list) => queued(() => writeAll(list.flatMap(x => patchToWrites(table, x.id, x.patch)))),
    resolveId: id => real(id),
    // Sends the file to the server, which uploads it to the task's Attachments field. Returns the task's full attachment list.
    uploadAttachment: (taskId, file) => queued(async () => {
      if (file.size > 3 * 1024 * 1024) throw new Error('Files must be 3 MB or smaller. For bigger files, add a Drive link instead.');
      const recordId = real(taskId);
      if (!isRec(recordId)) throw new Error('This task is still saving. Try again in a moment.');
      const data = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(file); });
      const j = await request(uploadUrl, { method: 'POST', body: { recordId, filename: file.name, contentType: file.type || 'application/octet-stream', file: data } });
      const list = Object.values(j.fields || {}).find(Array.isArray) || [];
      return list.map(a => ({ id: a.id, filename: a.filename, url: a.url, size: a.size, type: a.type }));
    }),
    async reset() { throw new Error('Reset is only available with mock data'); },
  };
}

const createAdapter = () => (window.NMU_AIRTABLE && window.NMU_AIRTABLE.proxyUrl) ? createAirtableAdapter(window.NMU_AIRTABLE) : createMockAdapter();

window.NMUData = { TEMPLATE_ROWS, ROLES, STATUSES, CATEGORIES, categorize, stateOf, cityOf, parseLinks, formatLinks, AT, iso, parse, today, addDays, diffDays, fmt, fmtLong, fmtWhen, rid, PHASES, phaseOf, timingLabel, generateTasks, parseTiming, createMockAdapter, createAirtableAdapter, createAdapter };
})();
