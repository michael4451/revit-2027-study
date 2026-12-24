/* Exercise screens. app.js passes in the page helpers and a getter for the saved state. */
window.makePractice = function ({ $, $$, esc, main, state, save, byId }) {
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  const path = p => `<span class="path">${p.split('>').map(x => `<span>${esc(x)}</span>`).join('')}</span>`;
  const KIND = {
    find: { t: 'Find the command', d: 'Tap the right tab and command on a simplified 2027 ribbon.', n: EX.FIND.length, name: i => EX.FIND[i][0], l: i => EX.FIND[i][3] },
    fix: { t: 'Fix the model', d: 'Look at a problem, find the cause, then choose the repair.', n: EX.FIX.length, name: i => EX.FIX[i].t, l: i => EX.FIX[i].l },
    calc: { t: 'Hand checks', d: 'Reactions, base shear and rebar weights, with new numbers each time.', n: EX.CALC.length, name: i => EX.CALC[i].t, l: i => EX.CALC[i].l },
    order: { t: 'Put the steps in order', d: 'Build the correct workflow, one step at a time.', n: EX.ORDER.length, name: i => EX.ORDER[i].t, l: i => EX.ORDER[i].l }
  };
  const key = (k, i) => k + '.' + i, solved = k => Array.from({ length: KIND[k].n }, (_, i) => i).filter(i => state().ex[key(k, i)]).length;
  const mark = (k, i) => { state().ex[key(k, i)] = 1; save(); };

  function hub() {
    main.innerHTML = `<header class="top"><h1>Exercises</h1><p class="lead">A problem counts as solved when you get it right without a mistake. You can repeat them as often as you like.</p></header>` +
      Object.entries(KIND).map(([k, v], i) => `<section class="mod"><div class="bub" aria-hidden="true">${i + 1}</div><div><h2>${v.t}</h2><p>${v.d} <span class="ct">${solved(k)}/${v.n} solved</span></p><a class="btn${i ? '' : ' main'}" href="#/practice/${k}">${solved(k) === v.n ? 'Practise again' : solved(k) ? 'Continue' : 'Start'}</a></div></section>`).join('') +
      `<p>The practice project, with 41 steps to do in Revit, is under <a href="#/project">Project</a>.</p>`;
  }

  /* One round: unsolved problems first. A link from a lesson can ask for one problem by number. */
  function play(k, want) {
    const K = KIND[k], all = shuffle(Array.from({ length: K.n }, (_, i) => i));
    let q = [...all.filter(i => !state().ex[key(k, i)]), ...all.filter(i => state().ex[key(k, i)])];
    if (/^\d+$/.test(want || '') && +want < K.n) q = [+want, ...q.filter(i => i !== +want)];
    let at = 0;
    const show = () => {
      const i = q[at % q.length]; let clean = true, over = false;
      main.innerHTML = `<a class="back" href="#/practice">All exercises</a><header><p class="kick">${K.t}. <span id="cnt">${solved(k)} of ${K.n} solved</span></p></header><div id="ex"></div><p class="fb" id="fb" role="status"></p><div class="pair" id="end" hidden><button class="btn main" id="nx">Next problem</button><a class="btn" href="#/lesson/${K.l(i)}">Lesson ${K.l(i)}: ${esc(byId[K.l(i)].t)}</a></div>`;
      const api = {
        el: $('#ex'), miss() { clean = false; }, say(h, ok) { const e = $('#fb'); e.innerHTML = h; e.className = 'fb ' + (ok ? 'ok' : 'no'); },
        finish(h, ok = true) { if (over) return; over = true; if (clean && ok) mark(k, i); $('#cnt').textContent = `${solved(k)} of ${K.n} solved`; api.say(h, ok); $('#end').hidden = false; $('#end').scrollIntoView({ block: 'nearest' }); }
      };
      $('#nx').onclick = () => { at++; show(); scrollTo(0, 0); main.focus({ preventScroll: true }); };
      ({ find, fix, calc, order })[k](i, api);
    };
    show();
  }

  function find(i, api) {
    const [task, ok, note] = EX.FIND[i]; let tab = 'Structure', miss = 0, done = false;
    api.el.innerHTML = `<h1 class="task">${esc(task)}</h1><div class="rib"><div class="tabs" role="tablist" aria-label="Ribbon tabs">${Object.keys(EX.RIBBON).map(x => `<button type="button" role="tab" data-t="${x}">${x}</button>`).join('')}</div><div class="panels" role="tabpanel"></div></div><p><small>Simplified: only common structural commands are shown, and names stand in for icons. You can look through the tabs freely.</small></p>`;
    const draw = () => {
      $$('.tabs button').forEach(b => { b.setAttribute('aria-selected', b.dataset.t === tab); b.classList.toggle('hint', miss > 1 && ok.some(p => p.startsWith(b.dataset.t + '>'))); });
      $('.panels').innerHTML = Object.entries(EX.RIBBON[tab]).map(([p, c]) => `<div class="pnl"><div>${c.map(x => `<button type="button" data-c="${esc(tab + '>' + p + '>' + x)}"${done ? ' disabled' : ''}>${esc(x)}</button>`).join('')}</div><span>${p}</span></div>`).join('');
      $$('.panels button').forEach(b => { if (done && ok.includes(b.dataset.c)) b.classList.add('ok');
        b.onclick = () => { const c = b.dataset.c;
          if (ok.includes(c)) { done = true; draw(); api.finish(`<b>Correct.</b> ${path(c)}. ${esc(note)}`); return; }
          miss++; api.miss(); draw(); $$('.panels button').find(x => x.dataset.c === c).classList.add('no');
          if (miss > 2) { done = true; tab = ok[0].split('>')[0]; draw(); api.finish(`<b>Here it is:</b> ${path(ok[0])}. ${esc(note)}`, false); }
          else api.say(`Not ${path(c)}. ${miss > 1 ? 'Hint: look on the marked tab.' : 'Try again.'}`); }; });
    };
    $$('.tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); }); draw();
  }

  function fix(i, api) {
    const E = EX.FIX[i];
    api.el.innerHTML = `<h1 class="task">${esc(E.t)}</h1><p>${esc(E.q)}</p><figure><div class="scroll">${E.f}</div></figure><div class="quiz" id="steps"></div>`;
    const step = (title, opts, next) => {
      const fs = document.createElement('fieldset');
      fs.innerHTML = `<legend>${title}</legend>` + shuffle(opts.map((o, a) => `<button type="button" data-a="${a}">${esc(o)}</button>`)).join('');
      $('#steps').append(fs);
      $$('button', fs).forEach(b => b.onclick = () => {
        if (b.dataset.a !== '0') { b.classList.add('no'); b.disabled = true; api.miss(); api.say('That does not explain or solve it. Try another answer.'); return; }
        b.classList.add('ok'); $$('button', fs).forEach(x => x.disabled = true); $('#fb').textContent = ''; next();
      });
      return fs;
    };
    step('What is the cause?', E.c, () => step('How do you fix it?', E.x, () => api.finish(`<b>Solved.</b> ${esc(E.w)}`)).scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }

  function calc(i, api) {
    const E = EX.CALC[i], P = E.make(); let tries = 0;
    api.el.innerHTML = `<h1 class="task">${esc(E.t)}</h1><p class="big">${esc(P.q)}</p>${P.fig ? `<figure><div class="scroll">${P.fig}</div></figure>` : ''}<form class="ans"><label>Your answer in ${P.u}<input id="v" inputmode="decimal" autocomplete="off" enterkeyhint="done"></label><button class="btn main">Check</button></form><p><small>${P.exact ? 'Enter a whole number.' : 'Accepted within 2%.'}</small></p>`;
    $('.ans').onsubmit = e => {
      e.preventDefault(); const raw = $('#v').value.trim().replace(/\s/g, '').replace(',', '.'), v = Number(raw);
      if (!raw || !Number.isFinite(v)) { api.say('Enter a number, for example 42.5.'); return; }
      const ok = P.exact ? v === P.a : Math.abs(v - P.a) <= Math.abs(P.a) * .02 + 1e-9, end = (h, g) => { $('#v').disabled = $('.ans button').disabled = true; $('#v').blur(); api.finish(h, g); };
      if (ok) return end(`<b>Correct.</b> ${esc(P.s)}.`, true);
      api.miss(); tries++;
      if (tries > 1) return end(`<b>Solution:</b> ${esc(P.s)}.`, false);
      const k = v / P.a, near = (a, b) => Math.abs(a / b - 1) < .02;
      api.say(near(k, 2) ? 'You have twice the right value. One more try.' : near(k, .5) ? 'You have half the right value. One more try.' : [10, 100, 1000, .1, .01, .001].some(x => near(k, x)) ? 'The digits are right, but check your units. One more try.' : P.exact && Math.abs(v - P.a) === 1 ? 'Very close. Remember the difference between spaces and bars. One more try.' : 'Not yet. Check the formula and the units. One more try.');
    };
  }

  function order(i, api) {
    const E = EX.ORDER[i], n = E.s.length; let put = [], pool = shuffle([...E.s.keys()]), done = false, bad = [];
    if (pool.every((x, j) => x === j)) pool.reverse();
    api.el.innerHTML = `<h1 class="task">${esc(E.t)}</h1><p>Tap the steps in the order you would do them. Tap a placed step to take it back.</p><div class="ord"><section><h2>Your order</h2><ol id="put"></ol></section><section><h2>Steps</h2><div id="pool"></div></section></div><button class="btn main" id="chk" disabled>Check the order</button>`;
    const draw = () => {
      $('#put').innerHTML = Array.from({ length: n }, (_, j) => `<li>${j < put.length ? `<button type="button" data-j="${j}" class="${done ? 'ok' : bad.includes(put[j]) ? 'no' : ''}"${done ? ' disabled' : ''}>${esc(E.s[put[j]])}</button>` : '<span class="slot"></span>'}</li>`).join('');
      $('#pool').innerHTML = pool.map(x => `<button type="button" data-x="${x}">${esc(E.s[x])}</button>`).join('') || '<p>All steps are placed.</p>';
      $('#chk').disabled = done || put.length < n;
      $$('#pool button').forEach(b => b.onclick = () => { const x = +b.dataset.x; pool = pool.filter(y => y !== x); put.push(x); draw(); });
      $$('#put button').forEach(b => b.onclick = () => { const x = put.splice(+b.dataset.j, 1)[0]; pool.push(x); bad = []; draw(); });
    };
    let tries = 0;
    $('#chk').onclick = () => {
      const wrong = put.filter((x, j) => x !== j);
      if (!wrong.length) { done = true; draw(); api.finish(`<b>${tries ? 'Now it is right.' : 'Correct.'}</b> ${esc(E.w)}`); return; }
      tries++; api.miss();
      if (tries > 2) { put = [...E.s.keys()]; done = true; draw(); api.finish(`<b>This is the right order.</b> ${esc(E.w)}`, false); return; }
      const good = n - wrong.length; put = put.filter((x, j) => x === j && put.slice(0, j).every((y, m) => y === m)); pool = shuffle([...E.s.keys()].filter(x => !put.includes(x))); bad = []; draw();
      api.say(`${good} of ${n} steps were in the right place. ${put.length ? `The first ${put.length === 1 ? 'step is' : put.length + ' steps are'} correct and stay. Continue from there.` : 'Start again: what has to come first?'}`);
    };
    draw();
  }

  return {
    view: (k, i) => Object.hasOwn(KIND, k || '') ? play(k, i) : hub(),
    forLesson: id => Object.entries(KIND).flatMap(([k, v]) => Array.from({ length: v.n }, (_, i) => i).filter(i => v.l(i) === id).map(i => ({ href: `#/practice/${k}/${i}`, kind: v.t, name: v.name(i), done: !!state().ex[key(k, i)] })))
  };
};
