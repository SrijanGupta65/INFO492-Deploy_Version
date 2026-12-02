/* Sign-in screens for the NMU Program Planner. Plain script (no framework) that runs before the app.
   It asks /api/auth/config whether sign-in is on; if not (or opened as a local file) it does nothing.
   Exposes window.NMUAuth = { ready, user, signOut(), changePassword(), expired(code) }. */
(function () {
  if (!/^https?:$/.test(location.protocol)) return;
  var IDLE_MS = 30 * 60 * 1000, user = null, last = Date.now(), card, root, mode = '';
  var api = function (action, body) {
    return fetch('/api/auth/' + action, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin' })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); });
  };
  var css = document.createElement('style');
  css.textContent = '#nmu-auth{position:fixed;inset:0;z-index:99999;background:#FBF8F1;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:32px 16px;box-sizing:border-box;font-family:"Atkinson Hyperlegible Next","Atkinson Hyperlegible",system-ui,sans-serif;color:#14213D}' +
    '#nmu-auth .ac{width:100%;max-width:420px;margin:6vh auto;background:#fff;border:1px solid #D9DEEA;border-radius:16px;padding:28px;box-sizing:border-box}' +
    '#nmu-auth .brand{font-size:12px;letter-spacing:.06em;text-transform:uppercase;font-weight:700;color:#56627F;margin:0 0 6px}' +
    '#nmu-auth h1{font-family:"Source Serif 4",Georgia,serif;font-size:28px;line-height:1.15;margin:0 0 6px;font-weight:600}' +
    '#nmu-auth p{margin:0 0 14px;font-size:14.5px;line-height:1.45;color:#46526F}' +
    '#nmu-auth label{display:block;font-size:13.5px;font-weight:600;margin:12px 0 4px}' +
    '#nmu-auth .f{display:flex;gap:8px}#nmu-auth .f input{flex:1;min-width:0}' +
    '#nmu-auth input{width:100%;box-sizing:border-box;min-height:44px;padding:8px 12px;font:inherit;font-size:15px;border:1px solid #8A93A8;border-radius:8px;background:#fff;color:#14213D}' +
    '#nmu-auth input:focus-visible,#nmu-auth button:focus-visible,#nmu-auth a:focus-visible{outline:2px solid #243084;outline-offset:2px}' +
    '#nmu-auth button.pri{width:100%;margin-top:18px;min-height:46px;border:0;border-radius:10px;background:#243084;color:#fff;font:inherit;font-weight:700;font-size:15px;cursor:pointer}' +
    '#nmu-auth button.pri:disabled{opacity:.6;cursor:default}' +
    '#nmu-auth button.sec{min-height:44px;padding:0 12px;border:1px solid #8A93A8;border-radius:8px;background:#fff;color:#243084;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}' +
    '#nmu-auth button.lnk{border:0;background:none;padding:6px 0;margin:0;font:inherit;font-size:14px;color:#1F3A9E;text-decoration:underline;cursor:pointer;text-align:left}' +
    '#nmu-auth .row{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;margin-top:14px}' +
    '#nmu-auth .err{margin:12px 0 0;padding:10px 12px;border-radius:8px;background:#FDECEC;color:#8A1C1C;font-size:14px;border:1px solid #F2B8B8}' +
    '#nmu-auth .ok{margin:12px 0 0;padding:10px 12px;border-radius:8px;background:#E6F4EC;color:#14532D;font-size:14px;border:1px solid #A8D8BC}' +
    '#nmu-auth .hint{font-size:12.5px;color:#56627F;margin:4px 0 0}' +
    '#nmu-auth .demo{margin-top:16px;padding:10px 12px;border-radius:8px;background:#E8ECF7;font-size:13px;color:#14213D}' +
    '#nmu-auth .demo button{margin-left:8px}';
  document.head.appendChild(css);

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var q = new URLSearchParams(location.search);
  function show(html, focusId) {
    if (!root) { root = document.createElement('div'); root.id = 'nmu-auth'; card = document.createElement('div'); card.className = 'ac'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); root.appendChild(card); document.body.appendChild(root); document.documentElement.style.overflow = 'hidden'; }
    card.innerHTML = '<p class="brand">NMU · No More Under</p>' + html;
    var h = card.querySelector('h1'); if (h) card.setAttribute('aria-labelledby', (h.id = 'au-h'));
    setTimeout(function () { var el = document.getElementById(focusId || 'au-h'); if (el) { if (!focusId) el.tabIndex = -1; el.focus(); } }, 30);
  }
  function hide() { if (root) { root.remove(); root = card = null; document.documentElement.style.overflow = ''; } }
  var fieldPw = function (id, label, auto, hint) {
    return '<label for="' + id + '">' + label + '</label><div class="f"><input id="' + id + '" type="password" autocomplete="' + auto + '" required><button type="button" class="sec" data-show="' + id + '" aria-pressed="false">Show</button></div>' + (hint ? '<p class="hint">' + hint + '</p>' : '');
  };
  var msgBox = function (kind, text) { var b = card.querySelector('#au-msg'); b.className = kind; b.textContent = text; b.hidden = false; b.setAttribute('role', kind === 'err' ? 'alert' : 'status'); };
  var PW_HINT = 'At least 12 characters. A few unrelated words works well.';
  var val = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };

  function wire(onSubmit) {
    var form = card.querySelector('form');
    card.querySelectorAll('[data-show]').forEach(function (b) { b.onclick = function () { var i = document.getElementById(b.getAttribute('data-show')); var on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? 'Hide' : 'Show'; b.setAttribute('aria-pressed', String(on)); }; });
    card.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { screens[b.getAttribute('data-go')](); }; });
    if (form) form.onsubmit = function (e) { e.preventDefault(); var btn = form.querySelector('.pri'); btn.disabled = true; Promise.resolve(onSubmit()).catch(function () { msgBox('err', 'Could not reach the server. Check your connection and try again.'); }).then(function () { if (btn.isConnected) btn.disabled = false; }); };
  }
  var MSG = '<div id="au-msg" hidden></div>';
  var done = function (u) { user = u; last = Date.now(); if (u.pending) return screens.pending(); hide(); if (resolve) { resolve(u); resolve = null; } else location.reload(); };
  var resolve;

  var screens = {
    signin: function (note) {
      mode = 'signin';
      show('<h1>Sign in</h1><p>Use your NMU Program Planner account.</p>' + (note ? '<div class="ok" role="status">' + esc(note) + '</div>' : '') +
        '<form novalidate><label for="au-e">Email</label><input id="au-e" type="email" autocomplete="username" inputmode="email" required>' + fieldPw('au-p', 'Password', 'current-password') + MSG +
        '<button class="pri" type="submit">Sign in</button></form>' +
        '<div class="row"><button class="lnk" data-go="forgot">Forgot password?</button><button class="lnk" data-go="create">Create account</button></div>' +
        (cfg.demo ? '<div class="demo">Demo account: <strong>demo@email.com</strong> / <strong>123456789</strong><button class="sec" type="button" id="au-fill">Fill in</button></div>' : ''), 'au-e');
      wire(function () {
        return api('login', { email: val('au-e'), password: val('au-p') }).then(function (j) {
          if (j.ok) return done(j.user);
          if (j.error && j.error.code === 'locked') return screens.locked(val('au-e'));
          msgBox('err', (j.error && j.error.message) || 'Could not sign in.');
        });
      });
      var f = document.getElementById('au-fill'); if (f) f.onclick = function () { document.getElementById('au-e').value = 'demo@email.com'; document.getElementById('au-p').value = '123456789'; document.getElementById('au-p').focus(); };
    },
    create: function () {
      mode = 'create';
      show('<h1>Create account</h1><p>New accounts start with no access. An admin turns it on for you after you sign up.</p>' +
        '<form novalidate><label for="au-n">Name</label><input id="au-n" autocomplete="name" required><label for="au-e">Email</label><input id="au-e" type="email" autocomplete="username" inputmode="email" required>' +
        fieldPw('au-p', 'Password', 'new-password', PW_HINT) + MSG + '<button class="pri" type="submit">Create account</button></form><div class="row"><button class="lnk" data-go="signin">I already have an account</button></div>', 'au-n');
      wire(function () {
        return api('register', { name: val('au-n'), email: val('au-e'), password: val('au-p') }).then(function (j) { if (j.ok) return done(j.user); msgBox('err', (j.error && j.error.message) || 'Could not create the account.'); });
      });
    },
    forgot: function () {
      mode = 'forgot';
      show('<h1>Reset your password</h1><p>Enter your email and we will send a reset link.</p><form novalidate><label for="au-e">Email</label><input id="au-e" type="email" autocomplete="username" inputmode="email" required>' + MSG +
        '<button class="pri" type="submit">Send reset link</button></form><div class="row"><button class="lnk" data-go="signin">Back to sign in</button></div>', 'au-e');
      wire(function () { return api('forgot', { email: val('au-e') }).then(function (j) { msgBox(j.ok ? 'ok' : 'err', j.ok ? j.message : (j.error && j.error.message) || 'Try again.'); if (j.ok && j.link) console.info('[dev] reset link', j.link); }); });
    },
    reset: function (email, token, invite) {
      mode = 'reset';
      show('<h1>' + (invite ? 'Set your password' : 'Choose a new password') + '</h1><p>' + esc(email) + '</p><form novalidate>' + (invite ? '<label for="au-n">Name</label><input id="au-n" autocomplete="name">' : '') + fieldPw('au-p', 'New password', 'new-password', PW_HINT) + MSG +
        '<button class="pri" type="submit">Save password</button></form>', invite ? 'au-n' : 'au-p');
      wire(function () {
        return api(invite ? 'accept' : 'reset', { email: email, token: token, password: val('au-p'), name: val('au-n') }).then(function (j) {
          if (j.ok) { history.replaceState(null, '', location.pathname); return screens.signin(j.message); }
          msgBox('err', (j.error && j.error.message) || 'Could not save the password.');
        });
      });
    },
    locked: function (email) {
      mode = 'locked';
      show('<h1>Account locked</h1><p>Too many wrong passwords. Request a 6-digit code by email to unlock it, then sign in again.</p><form novalidate><label for="au-e">Email</label><input id="au-e" type="email" value="' + esc(email) + '" required>' +
        '<button class="pri" type="submit" style="margin-top:12px">Email me a code</button></form><form id="au-f2" novalidate><label for="au-c">6-digit code</label><input id="au-c" inputmode="numeric" autocomplete="one-time-code" maxlength="6">' + MSG +
        '<button class="pri" type="submit" id="au-unlock">Unlock account</button></form><div class="row"><button class="lnk" data-go="signin">Back to sign in</button></div>', 'au-e');
      var forms = card.querySelectorAll('form');
      card.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { screens[b.getAttribute('data-go')](); }; });
      forms[0].onsubmit = function (e) { e.preventDefault(); api('unlock-request', { email: val('au-e') }).then(function (j) { msgBox(j.ok ? 'ok' : 'err', j.ok ? 'If that address has an account, a code is on its way. It expires in 15 minutes.' : (j.error && j.error.message) || 'Try again.'); if (j.code) console.info('[dev] unlock code', j.code); document.getElementById('au-c').focus(); }); };
      forms[1].onsubmit = function (e) { e.preventDefault(); api('unlock', { email: val('au-e'), code: val('au-c') }).then(function (j) { if (j.ok) screens.signin(j.message); else msgBox('err', (j.error && j.error.message) || 'Try again.'); }); };
    },
    pending: function () {
      mode = 'pending';
      show('<h1>Waiting for access</h1><p>Your account (' + esc(user.email) + ') is created, but an admin has not turned on access yet. Check back later, or ask an admin to set your role.</p><button class="pri" id="au-re">Check again</button><div class="row"><button class="lnk" id="au-out">Sign out</button></div>', 'au-re');
      document.getElementById('au-re').onclick = function () { location.reload(); };
      document.getElementById('au-out').onclick = function () { NMUAuth.signOut(); };
    },
    timeout: function () { screens.signin('You were signed out after 30 minutes of no activity. Sign in to continue.'); },
    password: function () {
      mode = 'password';
      show('<h1>Change password</h1><form novalidate>' + fieldPw('au-c', 'Current password', 'current-password') + fieldPw('au-p', 'New password', 'new-password', PW_HINT) + MSG + '<button class="pri" type="submit">Change password</button></form><div class="row"><button class="lnk" id="au-x">Cancel</button></div>', 'au-c');
      document.getElementById('au-x').onclick = hide;
      wire(function () { return api('change-password', { current: val('au-c'), password: val('au-p') }).then(function (j) { if (j.ok) { msgBox('ok', 'Password changed. Other devices were signed out.'); setTimeout(hide, 1400); } else msgBox('err', (j.error && j.error.message) || 'Try again.'); }); });
    },
  };

  var cfg = { required: false };
  var NMUAuth = window.NMUAuth = {
    user: null,
    signOut: function () { return api('logout', {}).then(function () { user = null; resolve = function () { location.reload(); }; screens.signin('You are signed out.'); }); },
    changePassword: function () { screens.password(); },
    expired: function (code) { if (mode === 'signin' || mode === 'create') return; user = null; resolve = function () { location.reload(); }; if (code === 'pending') return screens.pending(); (code === 'timeout' ? screens.timeout : screens.signin)(); },
  };
  NMUAuth.ready = api('config').then(function (c) {
    if (!c.ok || !c.required) return null;
    cfg = c;
    return new Promise(function (res) {
      resolve = res;
      var link = q.get('auth'), e = q.get('e'), t = q.get('t');
      api('me').then(function (j) {
        if (j.ok) { user = j.user; if (user.pending) { screens.pending(); return; } hide(); resolve = null; return res(user); }
        if (link === 'reset' || link === 'invite') return screens.reset(e || '', t || '', link === 'invite');
        if (j.error && j.error.code === 'timeout') return screens.timeout();
        screens.signin();
      });
    }).then(function (u) { NMUAuth.user = u; return u; });
  }).catch(function () { return null; });

  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { last = Date.now(); }, true); });
  setInterval(function () {
    if (!user || user.pending || root) return;
    if (Date.now() - last > IDLE_MS) { api('logout', {}); NMUAuth.expired('timeout'); return; }
    if (Date.now() - last < 5 * 60 * 1000) api('ping', {}).then(function (j) { if (!j.ok) NMUAuth.expired(j.error && j.error.code); });
  }, 60 * 1000);
})();
