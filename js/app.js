(function () {
  'use strict';
  const KEY = 'revit2027-study';
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const main = $('#main'), byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};

  /* ---------- saved state ---------- */
  const clean = s => { s = obj(s); return { done: obj(s.done), quiz: obj(s.quiz), notes: obj(s.notes), cards: obj(s.cards), proj: obj(s.proj), ex: obj(s.ex),
    last: byId[s.last] ? s.last : null, size: [0, 1, 2].includes(s.size) ? s.size : 1, theme: ['auto', 'light', 'dark'].includes(s.theme) ? s.theme : 'auto' }; };
  let S;
  try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { S = clean({}); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Your progress could not be saved on this device.'); } };
  const look = () => { document.documentElement.dataset.size = S.size; document.documentElement.dataset.theme = S.theme; };
  look();

  let toastT;
  function toast(msg, act, fn) {
    const el = $('#toast'); el.textContent = msg; clearTimeout(toastT);
    if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = fn; el.append(b); } else toastT = setTimeout(() => el.hidden = true, 3500);
    el.hidden = false;
  }

  /* ---------- lesson markup ---------- */
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[\[(.+?)\]\]/g, (_, x) => `<span class="path">${x.split('&gt;').map(y => `<span>${y.trim()}</span>`).join('')}</span>`);
  const NOTE = { 'E> ': ['eng', "Engineer's note"], '!> ': ['warn', 'Watch out'], 'N> ': ['new', 'New in 2027'], 'T> ': ['try', 'Try it in Revit'] };
  function render(src) {
    const out = []; let list = null, table = null;
    const flush = () => {
      if (list) { out.push(`<${list.k}>${list.i.map(x => `<li>${inline(x)}</li>`).join('')}</${list.k}>`); list = null; }
      if (table) { const row = (c, g) => `<tr>${c.map(x => `<${g}>${inline(x)}</${g}>`).join('')}</tr>`;
        out.push(`<div class="scroll"><table><thead>${row(table[0], 'th')}</thead><tbody>${table.slice(1).map(c => row(c, 'td')).join('')}</tbody></table></div>`); table = null; }
    };
    for (const line of src.trim().split('\n')) {
      const L = line.trim(); let m;
      if (!L) { flush(); continue; }
      if ((m = L.match(/^- (.*)/)) || (m = L.match(/^\d+\. (.*)/))) {
        const k = L[0] === '-' ? 'ul' : 'ol'; if (table || (list && list.k !== k)) flush(); (list ||= { k, i: [] }).i.push(m[1]); continue;
      }
      if (L[0] === '|') { if (list) flush(); (table ||= []).push(L.slice(1, -1).split('|').map(x => x.trim())); continue; }
      flush();
      if (L.startsWith('## ')) out.push(`<h2>${inline(L.slice(3))}</h2>`);
      else if ((m = L.match(/^\{\{(\w+)\}\}$/))) out.push(FIG[m[1]] ? `<figure><div class="scroll">${FIG[m[1]][1]}</div><figcaption>${FIG[m[1]][0]}</figcaption></figure>`
        : `<figure class="live"><div data-live="${m[1]}"></div><figcaption>${INTERACTIVE[m[1]][0]}</figcaption></figure>`);
      else if (NOTE[L.slice(0, 3)]) { const n = NOTE[L.slice(0, 3)]; out.push(`<aside class="${n[0]}"><b>${n[1]}</b><p>${inline(L.slice(3))}</p></aside>`); }
      else out.push(`<p>${inline(L)}</p>`);
    }
    flush(); return out.join('');
  }

  /* ---------- home: the course drawn as a column grid ---------- */
  const doneIn = m => LESSONS.filter(l => l.id[0] === m.id && S.done[l.id]).length, countIn = m => LESSONS.filter(l => l.id[0] === m.id).length;
  function plan() {
    const X = i => 92 + i * 98, Y = n => 100 + (n - 1) * 76; let s = '';
    MODULES.forEach((m, i) => { s += `<line class="gl" x1="${X(i)}" y1="52" x2="${X(i)}" y2="440"/><circle class="gb" cx="${X(i)}" cy="30" r="21"/><text class="gt" x="${X(i)}" y="37">${m.id}</text>`; });
    for (let n = 1; n <= 5; n++) s += `<line class="gl" x1="52" y1="${Y(n)}" x2="812" y2="${Y(n)}"/><circle class="gb" cx="30" cy="${Y(n)}" r="21"/><text class="gt" x="30" y="${Y(n) + 7}">${n}</text>`;
    LESSONS.forEach(l => { const i = MODULES.findIndex(m => m.id === l.id[0]), n = +l.id[1], x = X(i), y = Y(n);
      if (!S.done[l.id]) return;
      if (S.done[l.id[0] + (n + 1)]) s += `<line class="gm" x1="${x}" y1="${y}" x2="${x}" y2="${Y(n + 1)}"/>`;
      if (MODULES[i + 1] && S.done[MODULES[i + 1].id + n]) s += `<line class="gm" x1="${x}" y1="${y}" x2="${X(i + 1)}" y2="${y}"/>`; });
    const nx = next();
    LESSONS.forEach(l => { const x = X(MODULES.findIndex(m => m.id === l.id[0])), y = Y(+l.id[1]);
      s += `<a href="#/lesson/${l.id}" aria-label="${l.id} ${esc(l.t)}${S.done[l.id] ? ', complete' : ''}"><title>${l.id} ${esc(l.t)}</title><rect class="hit" x="${x - 34}" y="${y - 34}" width="68" height="68"/><rect class="col${S.done[l.id] ? ' on' : ''}${nx && nx.id === l.id ? ' nx' : ''}" x="${x - 15}" y="${y - 15}" width="30" height="30"/></a>`; });
    return `<svg class="plan" viewBox="0 0 830 445" role="group" aria-label="Course map">${s}</svg>`;
  }
  const next = () => (S.last && !S.done[S.last] && byId[S.last]) || LESSONS.find(l => !S.done[l.id]);

  const PR = makePractice({ $, $$, esc, main, state: () => S, save, byId });
  const V = { practice: PR.view };
  V.learn = () => {
    const n = Object.keys(S.done).filter(k => byId[k]).length, nx = next();
    main.innerHTML = `<header class="top"><h1>Revit 2027 for structural engineers</h1>
      <p class="lead">${n === 0 ? 'Each square is a lesson. Finish lessons and the frame goes up.' : n === LESSONS.length ? 'The frame is complete. Keep the cards fresh.' : `${n} of ${LESSONS.length} columns are up.`}</p></header>
      ${plan()}
      ${nx ? `<a class="btn main" href="#/lesson/${nx.id}">${n || S.last ? 'Continue' : 'Start'}: ${nx.id} ${esc(nx.t)}</a>` : ''}
      <label class="search"><span class="vh">Search lessons</span><input type="search" id="q" placeholder="Search lessons, terms and 2027 changes"></label><div id="hits" aria-live="polite"></div>
      <div id="mods">${MODULES.map(m => `<section class="mod"><div class="bub" aria-hidden="true">${m.id}</div><div><h2>${m.t}</h2><p>${m.d} <span class="ct">${doneIn(m)}/${countIn(m)}</span></p>
        <ul class="rows">${LESSONS.filter(l => l.id[0] === m.id).map(l => `<li><a href="#/lesson/${l.id}"><i class="${S.done[l.id] ? 'on' : ''}"></i><b>${l.id}</b><span>${esc(l.t)}</span></a></li>`).join('')}</ul></div></section>`).join('')}</div>`;
    $('#q').oninput = e => {
      const q = e.target.value.trim().toLowerCase(); $('#mods').hidden = q.length > 1;
      if (q.length < 2) { $('#hits').innerHTML = ''; return; }
      const R = [], snip = b => { const x = b.replace(/\*\*|\[\[|\]\]|\{\{\w+\}\}|^(##|[E!NT]>) /gm, '').replace(/\s*\|\s*/g, ' ').replace(/\n/g, ' '), i = x.toLowerCase().indexOf(q); return i < 0 ? '' : (i > 50 ? '…' : '') + x.slice(Math.max(0, i - 50), i + 90) + '…'; };
      LESSONS.forEach(l => { const a = l.t.toLowerCase().includes(q), b = snip(l.body); if (a || b) R.push([a ? 0 : 2, `#/lesson/${l.id}`, l.id + ' ' + l.t, b || l.goal]); });
      CARDS.forEach(c => { if (c[0].toLowerCase().includes(q)) R.push([1, `#/lesson/${c[2]}`, c[0], c[1]]); });
      WHATSNEW.forEach(w => { if ((w.t + w.d).toLowerCase().includes(q)) R.push([1, `#/lesson/${w.lesson}`, `${w.t} (${w.rel})`, w.d]); });
      R.sort((a, b) => a[0] - b[0]);
      $('#hits').innerHTML = R.length ? `<ul class="rows hits">${R.slice(0, 30).map(x => `<li><a href="${x[1]}"><span><b>${esc(x[2])}</b><small>${esc(x[3])}</small></span></a></li>`).join('')}</ul>` : `<p>No results for "${esc(q)}". Try a shorter word, such as "cover" or "panel".</p>`;
    };
  };

  V.lesson = id => {
    const l = byId[id]; if (!l) { location.hash = '#/learn'; return; }
    S.last = id; save();
    const i = LESSONS.indexOf(l), nx = LESSONS[i + 1], pv = LESSONS[i - 1], m = MODULES.find(m => m.id === id[0]);
    main.innerHTML = `<article><a class="back" href="#/learn">All lessons</a><header class="lh"><div class="bub" aria-hidden="true">${id}</div><div><p class="kick">${m.t}</p><h1>${esc(l.t)}</h1></div></header>
      <p class="lead">${esc(l.goal)}</p>${render(l.body)}
      <section class="quiz"><h2>Check yourself</h2>${l.quiz.map((q, k) => `<fieldset data-k="${k}"><legend>${esc(q[0])}</legend>${q[1].map((o, a) => [Math.random(), `<button type="button" data-a="${a}">${esc(o)}</button>`]).sort((a, b) => a[0] - b[0]).map(x => x[1]).join('')}<p class="why" aria-live="polite"></p></fieldset>`).join('')}</section>
      ${PR.forLesson(id).length ? `<section><h2>Practise this</h2><ul class="rows">${PR.forLesson(id).map(x => `<li><a href="${x.href}"><i class="${x.done ? 'on' : ''}"></i><span>${esc(x.name)}<small>${x.kind}</small></span></a></li>`).join('')}</ul></section>` : ''}
      <section><h2><label for="note">My notes</label></h2><textarea id="note" rows="4" placeholder="Saved on this device"></textarea></section>
      <button class="btn main" id="done"></button>
      <nav class="pn" aria-label="Lessons">${pv ? `<a href="#/lesson/${pv.id}">Previous: ${esc(pv.t)}</a>` : '<span></span>'}${nx ? `<a href="#/lesson/${nx.id}">Next: ${esc(nx.t)}</a>` : ''}</nav></article>`;
    $$('[data-live]').forEach(e => INTERACTIVE[e.dataset.live][1](e));
    const note = $('#note'); note.value = typeof S.notes[id] === 'string' ? S.notes[id] : '';
    note.oninput = () => { if (note.value) S.notes[id] = note.value; else delete S.notes[id]; save(); };
    const score = {};
    $$('fieldset').forEach(f => $$('button', f).forEach(b => b.onclick = () => {
      const k = +f.dataset.k, ok = b.dataset.a === '0'; score[k] = ok;
      $$('button', f).forEach(x => { x.disabled = true; if (x.dataset.a === '0') x.classList.add('ok'); }); if (!ok) b.classList.add('no');
      $('.why', f).textContent = (ok ? 'Correct. ' : 'Not quite. ') + l.quiz[k][2];
      if (Object.keys(score).length === l.quiz.length) { S.quiz[id] = Object.values(score).filter(Boolean).length; save(); }
    }));
    const d = $('#done'), lab = () => { d.textContent = S.done[id] ? 'Completed. Tap to mark as not done' : nx ? 'Mark complete and continue' : 'Mark complete'; d.classList.toggle('quiet', !!S.done[id]); }; lab();
    d.onclick = () => { if (S.done[id]) { delete S.done[id]; save(); lab(); } else { S.done[id] = 1; save(); location.hash = nx ? '#/lesson/' + nx.id : '#/learn'; } };
  };

  V.new = () => {
    const areas = ['All', ...new Set(WHATSNEW.map(w => w.area))]; let a = 'All';
    main.innerHTML = `<header class="top"><h1>What changed in 2027</h1><p class="lead">Changes that affect structural work, from the first release to 2027.4. Each opens the lesson that explains it.</p></header><div class="chips">${areas.map(x => `<button type="button" aria-pressed="${x === a}">${x}</button>`).join('')}</div><div id="wl"></div>`;
    const draw = () => { $('#wl').innerHTML = [...new Set(WHATSNEW.map(w => w.rel))].map(r => { const W = WHATSNEW.filter(w => w.rel === r && (a === 'All' || w.area === a)); return W.length ? `<section><h2>Revit ${r}</h2><ul class="wn">${W.map(w => `<li><a href="#/lesson/${w.lesson}">${esc(w.t)}</a><p>${esc(w.d)}</p><small>${w.area}. Lesson ${w.lesson}.${w.url ? ` <a href="${w.url}" target="_blank" rel="noopener">Autodesk page (online)</a>` : ''}</small></li>`).join('')}</ul></section>` : ''; }).join(''); };
    $$('.chips button').forEach(b => b.onclick = () => { a = b.textContent; $$('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }); draw();
  };

  /* ---------- cards: Leitner boxes ---------- */
  const DAYS = [0, 1, 3, 7, 16, 35], DAY = 864e5;
  V.cards = () => {
    const now = Date.now(), st = c => obj(S.cards[c[0]]), due = CARDS.filter(c => !(st(c).due > now));
    const known = CARDS.filter(c => st(c).box >= 3).length;
    const q = due.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 15); let shown = 0; const total = q.length;
    const draw = () => {
      const c = q[0];
      main.innerHTML = `<header class="top"><h1>Cards</h1><p class="lead">${known} of ${CARDS.length} terms well known. ${due.length} were due when you opened this page.</p></header>` + (c ? `<div class="card"><small>${Math.min(shown + 1, total)} of ${total} in this round</small><h2>${esc(c[0])}</h2><p id="ans" hidden>${esc(c[1])}</p><a id="al" hidden href="#/lesson/${c[2]}">Open lesson ${c[2]}</a></div>
        <div class="pair" id="acts"><button class="btn main" id="show">Show answer</button></div>` : `<div class="card"><h2>${total ? 'Round finished' : 'Nothing is due'}</h2><p>${total ? 'Cards you knew come back later. Cards you missed come back sooner.' : 'Come back tomorrow, or read a lesson in the meantime.'}</p></div>${total ? '<button class="btn main" id="again">Next round</button>' : ''}`);
      if (!c) { if (total) $('#again').onclick = V.cards; return; }
      $('#show').onclick = () => { $('#ans').hidden = $('#al').hidden = false; $('#acts').innerHTML = '<button class="btn" id="n">Again</button><button class="btn main" id="y">I knew it</button>'; $('#y').focus();
        $('#y').onclick = () => { const b = Math.min((st(c).box || 0) + 1, 5); S.cards[c[0]] = { box: b, due: Date.now() + DAYS[b] * DAY }; save(); q.shift(); shown++; draw(); };
        $('#n').onclick = () => { S.cards[c[0]] = { box: 0, due: 0 }; save(); q.push(q.shift()); draw(); }; };
    }; draw();
  };

  V.project = () => {
    const all = PROJECT.flatMap((p, i) => p.s.map((_, j) => i + '.' + j)), n = () => all.filter(k => S.proj[k]).length;
    main.innerHTML = `<header class="top"><h1>Practice project</h1><p class="lead">A three-storey concrete frame, taken from template to drawing issue. Do it in Revit with this list beside you. Loads and sizes are for practice, not a design.</p><p id="pc"></p></header>
      ${PROJECT.map((p, i) => `<section class="mod"><div class="bub" aria-hidden="true">${i + 1}</div><div><h2>${p.t}</h2>${p.s.map((s, j) => `<label class="ck"><input type="checkbox" data-p="${i}.${j}" ${S.proj[i + '.' + j] ? 'checked' : ''}><span>${esc(s)}</span></label>`).join('')}<a href="#/lesson/${p.l}">Lesson ${p.l}: ${esc(byId[p.l].t)}</a></div></section>`).join('')}`;
    const c = () => $('#pc').textContent = `${n()} of ${all.length} steps done`; c();
    $$('[data-p]').forEach(b => b.onchange = () => { if (b.checked) S.proj[b.dataset.p] = 1; else delete S.proj[b.dataset.p]; save(); c(); });
  };

  V.keys = () => {
    main.innerHTML = `<header class="top"><h1>Keyboard shortcuts</h1><p class="lead">Type the two letters without pressing Enter. These are the usual defaults. Your office may have changed them, so type KS in Revit to check.</p></header><div class="keys">${SHORTCUTS.map(g => `<section><h2>${g[0]}</h2><dl>${g[1].map(k => `<div><dt>${k[0]}</dt><dd>${k[1]}</dd></div>`).join('')}</dl></section>`).join('')}</div>`;
  };

  V.more = () => {
    const seg = (k, opts) => `<div class="chips" data-seg="${k}">${opts.map(o => `<button type="button" data-v="${o[0]}" aria-pressed="${String(S[k]) === String(o[0])}">${o[1]}</button>`).join('')}</div>`;
    const notes = LESSONS.filter(l => typeof S.notes[l.id] === 'string');
    main.innerHTML = `<header class="top"><h1>Settings and backup</h1></header>
      <section><h2>Updates</h2><p id="ver"></p><button class="btn main" id="upd">Check for updates</button><p id="um" role="status"></p></section>
      <section><h2>Offline</h2><p id="off">Checking…</p><p>To install on iPad: open this site in Safari, tap Share, then <b>Add to Home Screen</b>. Open it once from the new icon while you are online. The Home Screen app and Safari keep separate progress.</p></section>
      <section><h2>Text size</h2>${seg('size', [[0, 'Small'], [1, 'Medium'], [2, 'Large']])}<h2>Appearance</h2>${seg('theme', [['auto', 'Match iPad'], ['light', 'Light'], ['dark', 'Dark']])}</section>
      <section><h2>Backup</h2><p>Progress and notes stay on this device only. Export a file now and then, or to move to another device.</p><div class="pair"><button class="btn" id="exp">Export progress</button><label class="btn">Import progress<input class="vh" type="file" id="imp" accept=".json,application/json"></label></div></section>
      <section><h2>My notes</h2>${notes.length ? notes.map(l => `<p class="nt"><a href="#/lesson/${l.id}">${l.id} ${esc(l.t)}</a><br>${esc(S.notes[l.id])}</p>`).join('') : '<p>Notes you write in lessons are collected here.</p>'}</section>
      <section><h2>How far to trust this</h2><p>Items marked "New in 2027" were checked in December 2026 against Autodesk's 2027 Help and two reseller reviews. The rest describes long-standing Revit behaviour and was written with AI, without testing every step in the program. Menu positions can differ, so if a step does not match your screen, follow the Help. Engineering values are examples. Your code and your own judgement decide.</p><ul>${SOURCES.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul><p>This is an independent study aid. It is not made or endorsed by Autodesk. Autodesk and Revit are trademarks of Autodesk, Inc.</p></section>`;
    $$('[data-seg]').forEach(g => $$('button', g).forEach(b => b.onclick = () => { const k = g.dataset.seg; S[k] = k === 'size' ? +b.dataset.v : b.dataset.v; save(); look(); $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b)); }));
    version().then(v => { const e = $('#ver'); if (e) e.textContent = (v ? `You have version ${v}. ` : '') + 'Updating keeps your progress and notes.'; });
    $('#upd').onclick = checkUpdate;
    $('#exp').onclick = async () => {
      const f = new File([JSON.stringify({ app: KEY, state: S }, null, 1)], 'revit-2027-study-progress.json', { type: 'application/json' });
      if (navigator.maxTouchPoints > 0 && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    };
    $('#imp').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (d.app !== KEY) throw 0; if (!confirm('Replace the progress and notes on this device with this file?')) return; S = clean(d.state); save(); look(); V.more(); toast('Progress imported.'); } catch { toast('That file is not a progress export from this app.'); } };
    offline().then(ok => { const o = $('#off'); if (o) o.textContent = ok ? 'Ready. The whole app is saved on this device and works without internet.' : 'Not saved yet. Stay online for a moment, then reopen this page.'; });
  };
  const offline = async () => { if (!('caches' in window) || !navigator.serviceWorker) return false; const r = await navigator.serviceWorker.getRegistration(); return !!(r && r.active); };

  /* ---------- updates ---------- */
  const version = async () => { if (!('caches' in window)) return ''; const n = (await caches.keys()).filter(k => /^revit2027-study-\d+$/.test(k)).map(k => +k.split('-').pop()); return n.length ? Math.min(...n) : ''; };
  async function checkUpdate() {
    const b = $('#upd'), say = m => { const e = $('#um'); if (e) e.textContent = m; };
    if (!navigator.onLine) return say('You are offline. Connect to the internet and try again.');
    b.disabled = true; say('Checking…');
    try {
      const r = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (!r) { location.reload(); return; }
      await r.update();
      const w = r.installing || r.waiting;
      if (!w) say('You have the latest version.');
      else {
        say('Downloading the new version…');
        await new Promise((ok, no) => { const f = () => { if (w.state === 'redundant') no(); else if (w.state !== 'installing') ok(); }; w.addEventListener('statechange', f); f(); setTimeout(no, 60000); });
        say('Installing. The app will reopen.');
        navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
        w.postMessage('update');
      }
    } catch { say('The update could not be downloaded. Check your connection and try again.'); }
    b.disabled = false;
  }

  /* ---------- router ---------- */
  function go() {
    const [, v = 'learn', a, b] = location.hash.split('/'), name = Object.hasOwn(V, v) ? v : 'learn';
    V[name](a, b);
    $$('#nav a').forEach(x => { const on = x.dataset.v === (name === 'lesson' ? 'learn' : name); if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    const h = $('h1', main); document.title = (name === 'learn' ? '' : (h ? h.textContent + ' | ' : '')) + 'Revit 2027 Study';
    scrollTo(0, 0); if (go.ran) main.focus({ preventScroll: true }); go.ran = true;
  }
  addEventListener('hashchange', go); go();

  /* ---------- offline ---------- */
  if ('serviceWorker' in navigator) {
    const had = !!navigator.serviceWorker.controller; let re = false;
    navigator.serviceWorker.register('sw.js').then(r => {
      const ask = w => toast('A new version is ready.', 'Update', () => w.postMessage('update'));
      if (r.waiting && had) ask(r.waiting);
      r.addEventListener('updatefound', () => { const w = r.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) ask(w); else if (w.state === 'activated' && !had) toast('Saved on this device. It now works offline.'); }); });
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !re) { re = true; location.reload(); } });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }
})();
