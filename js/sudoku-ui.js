(function () {
  const { $, $$, store, esc, L } = SM, S = SM.sudoku;
  const opts = Object.assign({ mistakes: true, same: true, tidy: true }, store.get("sudoku:opts", {}));
  let g = null, sel = 40, noteMode = false, hint = null, cancel = null, paused = false;
  /* quick entry: a digit is locked and every tapped square gets it */
  let fast = store.get("sudoku:fast", false), lock = 0;
  const limited = () => opts.mistakes && (opts.limit === undefined ? document.documentElement.dataset.skin === "night" : opts.limit);

  const num = (n) => n.toLocaleString("en-US");

  /* ---------- start screen ---------- */
  function showStart() {
    if (cancel) cancel();
    $("#game").hidden = $("#busy").hidden = $("#menu").hidden = true;
    $("#start").hidden = false;
    document.body.classList.remove("playing");
    const stats = store.get("stats:sudoku", {}), saved = store.get("sudoku:game", null);
    $("#levels").innerHTML = S.LEVELS.map((l) => {
      const s = stats[l.id];
      return `<li><button data-level="${l.id}"><span class="no">${l.id}</span><span class="nm">${L(l.name)}<span class="nt">${L(l.needs)}</span></span><span class="st">${s ? L("{n} solved<br>best {t}", { n: s.solved, t: SM.time(s.best) }) + (s.score ? "<br>" + L("score {n}", { n: num(s.score) }) : "") : ""}</span></button></li>`;
    }).join("");
    $("#resume").hidden = !saved || saved.done;
    if (saved) $("#resume").textContent = L("Continue: {x}", { x: L(S.LEVELS[saved.level - 1].name) + ", " + SM.time(saved.time) });
    window.scrollTo(0, 0);
  }
  function make(level, seed, label) {
    if (cancel) cancel();
    $("#start").hidden = $("#game").hidden = true;
    $("#busy").hidden = $("#menu").hidden = false;
    $("#busytext").textContent = L("Making a new grid…");
    cancel = SM.runSliced(S.generate(seed, level), (p) => {
      cancel = null;
      open({ puzzle: p.puzzle, solution: p.solution, level, seed, label, val: p.puzzle.slice(), notes: new Array(81).fill(0), time: 0, hints: 0, done: false, undo: [], redo: [] });
    }, (e) => { console.error(e); SM.toast(L("That grid couldn't be made. Try another one.")); showStart(); });
  }
  function open(game) {
    g = game;
    hint = null;
    noteMode = false;
    paused = false;
    lock = 0;
    g.score = g.score || 0; g.paid = g.paid || []; g.last = g.last || g.time;
    g.miss = Math.min(g.miss || 0, limited() ? 2 : 999);
    sel = Math.max(0, g.val.indexOf(0));
    $("#start").hidden = $("#busy").hidden = true;
    $("#game").hidden = $("#menu").hidden = false;
    heading();
    document.body.classList.add("playing");
    window.scrollTo(0, 0);
    draw();
    save();
  }
  function heading() {
    const level = L(S.LEVELS[g.level - 1].name), code = L("code {x}", { x: g.level + "-" + g.seed });
    $("#gtitle").textContent = level;
    $("#gmeta").textContent = (g.label ? L(g.label) + ", " : "") + code;
  }
  const save = () => store.set("sudoku:game", g);

  /* ---------- drawing ---------- */
  const board = $("#board"), pad = $("#pad");
  board.innerHTML = Array.from({ length: 81 }, (_, i) => `<button data-c="${i}" class="${i % 9 === 2 || i % 9 === 5 ? "br " : ""}${(i / 9 | 0) === 2 || (i / 9 | 0) === 5 ? "bb" : ""}"></button>`).join("");
  pad.innerHTML = Array.from({ length: 9 }, (_, i) => `<button data-d="${i + 1}">${i + 1}<small></small></button>`).join("");
  const cells = $$("button", board), keys = $$("button", pad);

  function draw() {
    const v = fast && lock ? lock : g.val[sel], sees = S.SEES[sel];
    const focus = hint ? new Set(hint.show) : null;
    cells.forEach((el, i) => {
      const d = g.val[i], t = el.classList;
      t.toggle("given", !!g.puzzle[i]);
      t.toggle("sel", i === sel);
      t.toggle("peer", !focus && !!sees[i]);
      t.toggle("same", !focus && opts.same && !!d && d === v && i !== sel);
      t.toggle("focus", !!focus && focus.has(i));
      const clash = d && S.PEERS[i].some((p) => g.val[p] === d);
      t.toggle("bad", !!d && !g.puzzle[i] && ((opts.mistakes && d !== g.solution[i]) || clash));
      el.tabIndex = i === sel ? 0 : -1;
      let html = d || "";
      if (!d && g.notes[i]) html = `<span class="notes">${Array.from({ length: 9 }, (_, k) => g.notes[i] & (1 << k) ? (opts.same && v === k + 1 ? `<b>${k + 1}</b>` : `<span>${k + 1}</span>`) : "<span></span>").join("")}</span>`;
      if (el._h !== html) { el.innerHTML = html; el._h = html; }
      el.setAttribute("aria-label", L("row {r}, column {c}", { r: S.ROW[i] + 1, c: S.COL[i] + 1 }) + ", " + (d ? d + (g.puzzle[i] ? " " + L("given") : "") : g.notes[i] ? L("Notes") + " " + S.digits(g.notes[i]).join(" ") : L("empty")));
    });
    keys.forEach((el, k) => {
      const left = 9 - g.val.filter((d, i) => d === k + 1 && (!opts.mistakes || d === g.solution[i])).length;
      if (left <= 0 && lock === k + 1) lock = 0;
      el.classList.toggle("done", left <= 0);
      el.classList.toggle("lock", fast && lock === k + 1);
      $("small", el).textContent = left > 0 ? left : "";
      el.setAttribute("aria-label", L(noteMode ? "Notes" : "Place") + " " + (k + 1));
    });
    pad.classList.toggle("notes", noteMode);
    $("#notes").setAttribute("aria-pressed", noteMode);
    $("#pen").textContent = noteMode ? "ON" : "OFF";
    $("#fast").setAttribute("aria-checked", fast);
    $("#fastnote").textContent = !fast ? "" : lock ? L("Tap squares for {d}", { d: lock }) : L("Choose a digit");
    $("#score").hidden = $("#miss").hidden = !opts.mistakes;
    $("#score").textContent = L("Score: {n}", { n: num(g.score) });
    $("#miss").textContent = L("Mistakes: {n}", { n: g.miss + (limited() ? "/3" : "") });
    $("#limit").checked = !!limited();
    $("#paused").hidden = !paused;
    $("#game").classList.toggle("stopped", paused);
    $("#pause").classList.toggle("on", paused);
    $("#undo").disabled = !g.undo.length || g.done;
    $("#redo").hidden = !g.redo.length || g.done;
    for (const id of ["#hint", "#erase", "#auto"]) $(id).disabled = g.done;
    $("#clock").textContent = clock();
    drawHint();
  }

  const clock = () => (g.time < 600 ? "0" : "") + SM.time(g.time);

  /* ---------- moves ---------- */
  const snap = () => ({ val: g.val.slice(), notes: g.notes.slice() });
  function change(fn) {
    if (g.done || paused) return;
    const before = snap();
    fn();
    if (before.val.join() === g.val.join() && before.notes.join() === g.notes.join()) return;
    g.undo.push(before);
    if (g.undo.length > 200) g.undo.shift();
    g.redo = [];
    hint = null;
    draw();
    save();
    if (g.val.every((d, i) => d === g.solution[i])) win();
    else if (g.val.every(Boolean)) SM.toast(L("The grid is full, but something isn't right yet."));
  }
  function setDigit(c, d) {
    g.val[c] = d;
    g.notes[c] = 0;
    if (opts.tidy) S.PEERS[c].forEach((p) => (g.notes[p] &= ~S.bit(d)));
  }
  /* quicker answers and harder levels are worth more; each square pays once */
  function judge(c, d) {
    if (d !== g.solution[c]) return void g.miss++;
    if (g.paid.includes(c)) return;
    g.paid.push(c);
    g.score += g.level * (50 + Math.max(0, 90 - (g.time - g.last)));
    g.last = g.time;
  }
  function press(d, asNote) {
    if (g.puzzle[sel] || paused || g.done) return;
    change(() => {
      if (asNote) { if (!g.val[sel]) g.notes[sel] ^= S.bit(d); }
      else if (g.val[sel] === d) g.val[sel] = 0;
      else { setDigit(sel, d); judge(sel, d); }
    });
    if (limited() && g.miss >= 3 && !g.done) $("#lostdlg").showModal();
  }
  const erase = () => { if (!g.puzzle[sel]) change(() => { g.val[sel] = 0; g.notes[sel] = 0; }); };
  function travel(from, to) {
    if (!g[from].length || g.done || paused) return;
    g[to].push(snap());
    Object.assign(g, g[from].pop());
    hint = null;
    draw();
    save();
  }
  const cands = (i) => { let m = 511; S.PEERS[i].forEach((p) => { if (g.val[p]) m &= ~S.bit(g.val[p]); }); return m; };

  /* ---------- hints ---------- */
  function askHint() {
    if (g.done || paused) return;
    if (hint) { hint.open = true; return draw(); }
    g.hints++;
    const wrong = g.val.map((d, i) => i).filter((i) => g.val[i] && g.val[i] !== g.solution[i]);
    if (wrong.length) hint = { wrong, show: wrong };
    else {
      const st = S.makeState(g.val);
      /* believe the player's own notes as long as they still contain the answer */
      g.notes.forEach((m, i) => { if (!g.val[i] && m & S.bit(g.solution[i])) st.k[i] &= m; });
      const step = S.nextStep(st, 7);
      if (!step) return;
      hint = { step, st, show: step.cells };
      sel = step.place ? sel : step.cells[0];
    }
    draw();
    save();
  }
  function drawHint() {
    const box = $("#hintbox");
    box.hidden = !hint;
    if (!hint) return;
    const close = `<button class="btn" data-h="close">${L("Close")}</button>`;
    let html;
    if (hint.wrong) html = `<h2>${L("Something slipped in")}</h2><p>${L("Wrong digits: {n}. Look at the highlighted squares again.", { n: hint.wrong.length })}</p><div class="row"><button class="btn main" data-h="clear">${L("Remove")}</button>${close}</div>`;
    else {
      const s = hint.step;
      html = `<h2>${L(s.tech)}</h2>` + (hint.open
        ? `<p>${esc(s.text())}</p><div class="row"><button class="btn main" data-h="apply">${s.place ? L("Place") + " " + s.place.d : L("Cross those out in my notes")}</button>${close}</div>`
        : `<p>${L(s.cells.length > 1 ? "Look at the highlighted squares." : "Look at the highlighted square.")}</p><div class="row"><button class="btn main" data-h="open">${L("Explain it")}</button>${close}</div>`);
    }
    if (box._h !== html) { box.innerHTML = html; box._h = html; box.scrollIntoView({ block: "nearest" }); }
  }
  $("#hintbox").addEventListener("click", (e) => {
    const b = e.target.closest("[data-h]");
    if (!b || !hint) return;
    const h = hint, k = b.dataset.h;
    if (k === "open") { hint.open = true; return draw(); }
    if (k === "close") { hint = null; return draw(); }
    if (k === "clear") return change(() => h.wrong.forEach((i) => (g.val[i] = 0)));
    if (h.step.place) { sel = h.step.place.c; change(() => setDigit(h.step.place.c, h.step.place.d)); }
    else change(() => h.step.elim.forEach((x) => (g.notes[x.c] = h.st.k[x.c] & ~x.m)));
  });

  /* ---------- the end ---------- */
  function win() {
    g.done = true;
    const id = g.level + "-" + g.seed, old = store.get("stats:sudoku", {})[g.level];
    const best = SM.recordWin("sudoku", g.level, g.time, id);
    /* like the best time, a grid counts only the first time it is solved */
    const top = opts.mistakes && g.score > ((old && old.score) || 0) && !(old && old.ids.includes(id));
    if (top) { const all = store.get("stats:sudoku", {}); if (all[g.level]) { all[g.level].score = g.score; store.set("stats:sudoku", all); } }
    save();
    draw();
    const next = Math.min(7, g.level + 1);
    $("#win").innerHTML = `<h2>${L("Solved!")}</h2><p>${L(S.LEVELS[g.level - 1].name)}, <b>${SM.time(g.time)}</b>, ${g.hints ? SM.plural(g.hints, L("hint|hints")) : L("no hints")}.${opts.mistakes ? " " + L("Score: {n}", { n: num(g.score) }) + ". " + L("Mistakes: {n}", { n: g.miss }) + "." : ""}${best ? " " + L("That's your best time at this level.") : ""}${top ? " <b>" + L("New best score!") + "</b>" : ""}</p><div class="row"><button class="btn main" data-again="${g.level}">${L("Another one")}</button>${next > g.level ? `<button class="btn" data-again="${next}">${L("Try harder: {x}", { x: L(S.LEVELS[next - 1].name) })}</button>` : ""}<button class="btn" data-close>${L("Look at the grid")}</button></div>`;
    $("#windlg").showModal();
  }

  /* ---------- wiring ---------- */
  const fresh = (level) => make(level, SM.randomCode(6));
  document.addEventListener("click", (e) => {
    const lv = e.target.closest("[data-level]"), ag = e.target.closest("[data-again]");
    if (lv) fresh(+lv.dataset.level);
    if (ag) { $("#windlg").close(); fresh(+ag.dataset.again); }
  });
  $("#resume").onclick = () => open(store.get("sudoku:game"));
  $("#daily").onclick = () => make([3, 1, 2, 3, 4, 5, 6][new Date().getDay()], "DAILY" + SM.today().replace(/-/g, ""), "Today's puzzle");
  $("#codeform").onsubmit = (e) => {
    e.preventDefault();
    const m = /^([1-7])-?([A-Z0-9]{3,16})$/.exec($("#code").value.trim().toUpperCase());
    if (m) make(+m[1], m[2]);
    else SM.toast(L("A code looks like 3-K7QX2M: a level from 1 to 7, then letters and digits."));
  };
  $("#menu").onclick = showStart;
  $("#help").onclick = () => $("#helpdlg").showModal();
  board.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || paused) return; sel = +b.dataset.c; const d = g.val[sel]; if (fast && lock && !g.done && !g.puzzle[sel] && (!d || (opts.mistakes && d !== g.solution[sel]))) press(lock, noteMode); draw(); });
  pad.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || paused) return; const d = +b.dataset.d; if (!fast) return press(d, noteMode); lock = lock === d ? 0 : d; draw(); });
  $("#fast").onclick = () => { fast = !fast; lock = 0; store.set("sudoku:fast", fast); draw(); };
  $("#pause").onclick = $("#paused").onclick = () => { if (g.done) return; paused = !paused; hint = null; draw(); };
  $("#lostdlg").addEventListener("close", () => { if (g.miss >= 3) { g.miss = 2; draw(); save(); } });
  $("#lostrestart").onclick = () => { startOver(); $("#lostdlg").close(); };
  $("#lostnew").onclick = () => { $("#lostdlg").close(); showStart(); };
  SM.onLook = () => { if (g && !$("#game").hidden) draw(); };
  $("#notes").onclick = () => { noteMode = !noteMode; draw(); };
  $("#erase").onclick = erase;
  $("#undo").onclick = () => travel("undo", "redo");
  $("#redo").onclick = () => travel("redo", "undo");
  $("#hint").onclick = askHint;
  $("#auto").onclick = () => change(() => g.val.forEach((d, i) => { if (!d) g.notes[i] = g.notes[i] ? g.notes[i] & cands(i) : cands(i); }));
  const zero = { time: 0, hints: 0, done: false, score: 0, miss: 0, paid: [], last: 0 };
  const startOver = () => {
    if (g.done) return open(Object.assign(g, { val: g.puzzle.slice(), notes: new Array(81).fill(0), undo: [], redo: [] }, zero));
    Object.assign(g, { score: 0, miss: 0, paid: [], last: g.time });
    change(() => { g.val = g.puzzle.slice(); g.notes = new Array(81).fill(0); });
    draw();
    save();
  };
  $("#restart").onclick = startOver;
  $$("[data-opt]").forEach((el) => {
    el.checked = opts[el.dataset.opt];
    el.onchange = () => { opts[el.dataset.opt] = el.checked; store.set("sudoku:opts", opts); draw(); };
  });
  document.addEventListener("keydown", (e) => {
    if (!g || $("#game").hidden || $("dialog[open]") || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key;
    if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === "z") { e.preventDefault(); return e.shiftKey ? travel("redo", "undo") : travel("undo", "redo"); }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const d = /^(Digit|Numpad)([1-9])$/.exec(e.code);
    if (d) { e.preventDefault(); return press(+d[2], noteMode || e.shiftKey); }
    const move = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[k];
    if (move) {
      e.preventDefault();
      const r = S.ROW[sel], c = S.COL[sel];
      sel = move === -9 ? ((r + 8) % 9) * 9 + c : move === 9 ? ((r + 1) % 9) * 9 + c : r * 9 + ((c + move + 9) % 9);
      draw();
      return cells[sel].focus();
    }
    if (k === "Backspace" || k === "Delete" || k === "0") { e.preventDefault(); erase(); }
    else if (k.toLowerCase() === "n") { noteMode = !noteMode; draw(); }
    else if (k.toLowerCase() === "h") askHint();
  });
  setInterval(() => {
    if (g && !g.done && !paused && !$("dialog[open]") && !$("#game").hidden && !document.hidden) { g.time++; $("#clock").textContent = clock(); if (g.time % 5 === 0) save(); }
  }, 1000);
  SM.onLang = () => {
    if ($("#game").hidden) { if ($("#busy").hidden) showStart(); return; }
    heading();
    draw();
  };
  showStart();
})();
