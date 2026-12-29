(function () {
  const { $, $$, store, esc, L } = SM, M = SM.murder, T = SM.murderText, D = SM.murderData;
  const opts = Object.assign({ check: true, shade: true }, store.get("murder:opts", {}));
  let cs = null, g = null, sel = -1, tool = "place", hint = null, cancel = null, theme = -1, focusCell = 0;

  const small = matchMedia("(max-width: 940px)");
  small.addEventListener("change", () => { if (!small.matches) $("#briefbox").open = true; });

  /* ---------- start screen ---------- */
  function showStart() {
    if (cancel) cancel();
    $("#game").hidden = $("#busy").hidden = $("#menu").hidden = true;
    $("#start").hidden = false;
    document.body.classList.remove("playing");
    const stats = store.get("stats:murder", {}), saved = store.get("murder:game", null);
    $("#levels").innerHTML = M.LEVELS.map((l) => {
      const s = stats[l.id];
      return `<li><button data-level="${l.id}"><span class="no">${l.id}</span><span class="nm">${L(l.name)}<span class="nt">${L(l.note)}</span></span><span class="st">${s ? L("{n} closed<br>best {t}", { n: s.solved, t: SM.time(s.best) }) + (s.score ? "<br>" + L("score {n}", { n: SM.num(s.score) }) : "") : ""}</span></button></li>`;
    }).join("");
    $("#themes").innerHTML = [`<button class="btn" data-theme="-1" aria-pressed="${theme < 0}">${L("Surprise me")}</button>`]
      .concat(D.THEMES.map((t, i) => `<button class="btn" data-theme="${i}" aria-pressed="${theme === i}"><span aria-hidden="true">${t.icon}</span> ${T.themeName(t)}</button>`)).join("");
    placeNow();
    $("#resume").hidden = !saved || saved.done;
    if (saved) $("#resume").textContent = L("Continue: {x}", { x: saved.titles ? saved.titles[SM.lang] : saved.title });
    window.scrollTo(0, 0);
  }

  const placeNow = () => ($("#placenow").textContent = theme < 0 ? L("Surprise me") : D.THEMES[theme].icon + " " + T.themeName(D.THEMES[theme]));

  /* friends and family take over a suspect of the same gender; the logic of the case is untouched */
  const guests = () => store.get("murder:guests", { f: "", m: "" });
  function inviteGuests() {
    const r = SM.rng("guests:" + cs.code), book = guests();
    for (const k of ["f", "m"]) {
      const names = r.shuffle(book[k].split(",").map((x) => x.trim().slice(0, 16)).filter((x) => /^\p{L}/u.test(x)));
      const seats = r.shuffle(cs.people.filter((p) => p.g === k));
      for (const name of names) {
        const at = seats.findIndex((p) => cs.people.every((o) => o === p || o.first[0].toUpperCase() !== name[0].toUpperCase()));
        if (at < 0) continue;
        const p = seats.splice(at, 1)[0];
        p.first = name[0].toUpperCase() + name.slice(1);
        p.last = "";
      }
    }
  }

  function make(code, resume, label) {
    if (cancel) cancel();
    $("#start").hidden = $("#game").hidden = true;
    $("#busy").hidden = $("#menu").hidden = false;
    $("#busytext").textContent = L("Rounding up the suspects…");
    cancel = SM.runSliced(M.generate(code), (made) => {
      cancel = null;
      cs = made;
      inviteGuests();
      const n = cs.n;
      g = resume || { code: cs.code, label, pos: new Array(n).fill(-1), maybe: new Array(n * n).fill(0), x: new Array(n * n).fill(0), time: 0, hints: 0, wrong: 0, done: false, undo: [], redo: [] };
      const now = SM.lang;
      g.titles = {};
      for (SM.lang of ["en", "cs"]) g.titles[SM.lang] = T.title(cs);
      SM.lang = now;
      asked = {};
      hint = null; sel = g.done ? -1 : g.pos.indexOf(-1); tool = "place"; focusCell = cs.blocked.indexOf(false);
      $("#busy").hidden = true;
      $("#game").hidden = false;
      document.body.classList.add("playing");
      $("#briefbox").open = !small.matches || !resume;
      build();
      draw();
      save();
      window.scrollTo(0, 0);
    }, (e) => { console.error(e); SM.toast(L("That case couldn't be opened. Try another one.")); showStart(); });
  }
  const save = () => store.set("murder:game", g);

  /* ---------- drawing ---------- */
  const tok = (p, cls) => `<span class="tok ${p === cs.victim ? "victim " : ""}${cls || ""}">${SM.portrait(cs.people[p])}<b>${esc(cs.people[p].first[0])}</b></span>`;
  const LOOKS = { glasses: "glasses", hat: "hat", beard: "beard", red: "red hair", blond: "blond hair", grey: "grey hair", bow: "bow tie", scarf: "scarf", beads: "necklace", tie: "tie" };
  const about = (p) => [p.traits[0]].concat(p.traits.slice(1).map((t) => LOOKS[t])).map((t) => L(t)).join(", ");
  const BUB = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4H20Q21.500 4 21.500 5.500V15Q21.500 16.500 20 16.500H11L6 21V16.500H4Q2.500 16.500 2.500 15V5.500Q2.500 4 4 4Z"/><path d="M7 8.500H17M7 12H14"/></svg>`;
  const MAG = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg>`;
  let cellEls = [], cardEls = [], faceEls = [];

  function build() {
    const n = cs.n;
    $("#game").style.setProperty("--n", n);
    $("#gtitle").textContent = T.title(cs);
    $("#gmeta").textContent = (g.label ? L(g.label) + ", " : "") + L(M.LEVELS[cs.level - 1].name) + ", " + L("code {x}", { x: cs.code });
    $("#brief").textContent = T.intro(cs);
    $("#cols").innerHTML = Array.from({ length: n }, (_, i) => `<span>${String.fromCharCode(65 + i)}</span>`).join("");
    $("#rows").innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join("");
    /* each room's name goes on its widest stretch of floor */
    const nameAt = {};
    cs.roomOf.forEach((R, i) => {
      if (i % n && cs.roomOf[i - 1] === R) return;
      let w = 1;
      while ((i + w) % n && cs.roomOf[i + w] === R) w++;
      if (!nameAt[R] || w > nameAt[R].w) nameAt[R] = { i, w };
    });
    $("#board").innerHTML = cs.roomOf.map((R, i) => {
      const c = i % n, o = cs.obj[i] && D.OBJECTS[cs.obj[i]], cls = [];
      if (c < n - 1 && cs.roomOf[i + 1] !== R) cls.push("wr");
      if (i + n < n * n && cs.roomOf[i + n] !== R) cls.push("wb");
      if (cs.blocked[i]) cls.push("solid");
      if (cs.obj[i] === "rug") cls.push("rug");
      let label = "";
      if (nameAt[R].i === i) { label = `<span class="rn">${T.roomName(cs, R)}</span>`; cls.push("lab"); }
      return `<button data-c="${i}" class="${cls.join(" ")}" style="--fill:var(--r${R})">${label}${cs.windows[i] ? `<span class="win ${cs.windows[i]}"></span>` : ""}${o && o[0] ? `<span class="ob">${o[0]}</span>` : ""}<span class="lay" style="display:contents"></span></button>`;
    }).join("");
    cellEls = $$("button", $("#board"));
    const facts = cs.clues.filter((q) => q.p < 0);
    $("#facts").innerHTML = `<h2>${L("Detective's notes")}</h2><ul>${[{ t: "count", p: cs.victim, k: 1, rule: true }].concat(facts).map((q, i) => `<li data-f="${i}">${esc(T.clue(cs, q))}</li>`).join("")}</ul>`;
    const order = cs.people.map((_, i) => i).sort((a, b) => (b === cs.victim) - (a === cs.victim) || cs.people[a].first.localeCompare(cs.people[b].first));
    $("#people").innerHTML = order.map((p) => `<div class="pcard"><button class="person" data-p="${p}">${tok(p)}<span class="who">${esc(T.full(cs.people[p]))}<small>${who(p)}${age(p)} (${about(cs.people[p])})</small></span>${says(p)}</button>${askBtn(p)}</div>`).join("");
    $("#faces").innerHTML = order.map((p) => `<button data-p="${p}" aria-label="${esc(cs.people[p].first)}">${tok(p)}</button>`).join("");
    cardEls = $$(".person"); faceEls = $$("#faces button");
  }
  const age = (p) => (cs.people[p].age ? ", " + cs.people[p].age : "");
  const askBtn = (p) => { const x = p === cs.victim ? L("Examine the body") : L("Question {x}", { x: cs.people[p].first }); return `<button class="ask" data-ask="${p}" aria-label="${esc(x)}" title="${esc(x)}">${p === cs.victim ? MAG : BUB}</button>`; };
  const who = (p) => (p === cs.victim ? L("the victim") : esc(T.role(cs, p)));
  const quote = (s) => (SM.lang === "cs" ? "„" + s + "“" : "“" + s + "”");
  const said = (p) => cs.clues.filter((q) => q.p === p);
  const verdict = (q) => { const v = opts.check ? M.judge(cs, q, g.pos) : null; return v === true ? "ok" : v === false ? "no" : ""; };
  const says = (p) => `<ul>${said(p).map((q) => `<li>${p === cs.victim ? esc(T.clue(cs, q)) : quote(esc(T.clue(cs, q)))}</li>`).join("") || `<li>${L("Not saying anything, for obvious reasons.")}</li>`}</ul>`;

  function draw() {
    const n = cs.n, rows = new Set(), cols = new Set(), at = {};
    g.pos.forEach((c, p) => { if (c >= 0) { rows.add((c / n) | 0); cols.add(c % n); at[c] = p; } });
    cellEls.forEach((el, i) => {
      const p = at[i], t = el.classList;
      t.toggle("has", p !== undefined);
      t.toggle("off", opts.shade && p === undefined && (rows.has((i / n) | 0) || cols.has(i % n)));
      t.toggle("x", p === undefined && !!g.x[i]);
      t.toggle("aim", !!hint && hint.show === i);
      el.tabIndex = i === focusCell ? 0 : -1;
      let html = "";
      if (p !== undefined) html = tok(p);
      else if (g.maybe[i]) html = `<span class="maybe">${cs.people.map((q, k) => (g.maybe[i] & (1 << k) ? `<span class="${k === sel ? "me" : ""}">${esc(q.first[0])}</span>` : "")).join("")}</span>`;
      const lay = $(".lay", el);
      if (el._h !== html) { lay.innerHTML = html; el._h = html; }
      el.setAttribute("aria-label", describe(i) + (p !== undefined ? ", " + cs.people[p].first : g.x[i] ? ", " + L("ruled out") : ""));
    });
    cardEls.concat(faceEls).forEach((el) => {
      const p = +el.dataset.p;
      el.setAttribute("aria-pressed", p === sel);
      el.classList.toggle("placed", g.pos[p] >= 0);
    });
    cardEls.forEach((el) => { const qs = said(+el.dataset.p); $$("li", el).forEach((li, i) => (li.className = qs[i] ? verdict(qs[i]) : "")); });
    const facts = [{ t: "count", p: cs.victim, k: 1 }].concat(cs.clues.filter((q) => q.p < 0));
    $$("#facts li").forEach((li, i) => (li.className = verdict(facts[i])));
    $("#says").innerHTML = sel < 0 ? L("Choose someone to see what they said.") : `${askBtn(sel)}<b>${esc(cs.people[sel].first)}</b>, ${who(sel)}${age(sel)} (${about(cs.people[sel])}). ${sel === cs.victim && !said(sel).length ? esc(T.clue(cs, { t: "count", p: cs.victim, k: 1 })) : said(sel).map((q) => `<span style="${verdict(q) === "no" ? "color:var(--red)" : ""}">${esc(T.clue(cs, q))}</span>`).join(" ")}`;
    $$("[data-tool]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tool === tool));
    $("#undo").disabled = !g.undo.length || g.done;
    $("#redo").disabled = !g.redo.length || g.done;
    $("#hint").disabled = g.done;
    const left = g.pos.filter((c) => c < 0).length;
    $("#accuse").disabled = !g.done && left > 0;
    $("#accuse").textContent = g.done ? L("Read the confession again") : left ? L("Place {n} more to make an accusation", { n: left }) : L("Make an accusation");
    $("#clock").textContent = SM.time(g.time);
    if (!$("#info").textContent) info(focusCell);
    drawHint();
  }
  function describe(i) {
    const o = cs.obj[i];
    return T.cell(cs, i) + ", " + T.roomName(cs, cs.roomOf[i]) + (o ? ", " + T.objName(o) + (cs.blocked[i] ? " (" + L("blocked") + ")" : "") : "") + (cs.windows[i] ? ", " + T.nextToWindow(cs) : "");
  }
  const info = (i) => ($("#info").textContent = describe(i));

  /* ---------- moves ---------- */
  const snap = () => ({ pos: g.pos.slice(), maybe: g.maybe.slice(), x: g.x.slice() });
  function change(fn) {
    if (g.done) return;
    const before = snap();
    fn();
    if (JSON.stringify(before) === JSON.stringify(snap())) return;
    g.undo.push(before);
    if (g.undo.length > 200) g.undo.shift();
    g.redo = [];
    hint = null;
    draw();
    save();
  }
  function put(p, i) {
    const was = g.pos.indexOf(i);
    if (was >= 0) g.pos[was] = -1;
    g.pos[p] = was === p ? -1 : i;
  }
  function use(i, how) {
    info(i);
    focusCell = i;
    if (g.done) return;
    if (cs.blocked[i]) return SM.toast(L("Nobody fits on {c}: {o}.", { c: T.cell(cs, i), o: T.objName(cs.obj[i]) }));
    const there = g.pos.indexOf(i);
    if (how === "x") return there >= 0 ? null : change(() => (g.x[i] = g.x[i] ? 0 : 1));
    /* picking up someone already on the board */
    if (there >= 0 && there !== sel && how === "place" && (sel < 0 || g.pos[sel] >= 0)) { sel = there; return draw(); }
    if (sel < 0) return SM.toast(L("Choose a person first, then a square."));
    if (how === "maybe") return there >= 0 ? null : change(() => (g.maybe[i] ^= 1 << sel));
    change(() => put(sel, i));
  }
  function travel(from, to) {
    if (!g[from].length || g.done) return;
    g[to].push(snap());
    Object.assign(g, g[from].pop());
    hint = null;
    draw();
    save();
  }

  /* ---------- hints ---------- */
  function askHint() {
    if (g.done) return;
    if (hint) { if (!hint.wrong) hint.open = true; return draw(); }
    const wrong = g.pos.findIndex((c, p) => c >= 0 && c !== cs.sol[p]);
    if (wrong >= 0) hint = { wrong, person: wrong, show: g.pos[wrong] };
    else if (g.pos.every((c) => c >= 0)) return SM.toast(L("Everyone is in the right place. Make your accusation."));
    else hint = M.hint(cs, g.pos);
    if (!hint) return;
    g.hints++;
    sel = hint.person;
    draw();
    save();
  }
  function drawHint() {
    const box = $("#hintbox");
    box.hidden = !hint;
    if (!hint) return;
    const x = esc(cs.people[hint.person].first), c = T.cell(cs, hint.wrong !== undefined ? hint.show : hint.cell), close = `<button class="btn" data-h="close">${L("Close")}</button>`;
    let html;
    if (hint.wrong !== undefined) html = `<h2>${L("Not on this square: {x}", { x })}</h2><p>${L("Somebody's story doesn't fit {x} at {c}.", { x, c })}</p><div class="row"><button class="btn main" data-h="remove">${L("Take off the board")}</button>${close}</div>`;
    else if (!hint.open) html = `<h2>${L("Next up: {x}", { x })}</h2><p>${L("There is already enough to work out the exact square.")}</p><div class="row"><button class="btn main" data-h="open">${L("Show the reasoning")}</button>${close}</div>`;
    else {
      const all = hint.steps.map((s) => `<li>${esc(T.because(cs, s))}</li>`).filter((x, i, a) => a.indexOf(x) === i), cut = hint.all ? 0 : Math.max(0, all.length - 6);
      html = `<h2>${x}: ${c}</h2>${cut ? `<p>${L("These are the last steps.")} <button class="btn" data-h="all">${L("Show earlier steps ({n})", { n: cut })}</button></p>` : ""}<ol start="${cut + 1}">${all.slice(cut).join("")}</ol><div class="row"><button class="btn main" data-h="apply">${L("Place on {c}", { c })}</button>${close}</div>`;
    }
    if (box._h !== html) { box.innerHTML = html; box._h = html; box.scrollIntoView({ block: "nearest" }); }
  }
  $("#hintbox").addEventListener("click", (e) => {
    const b = e.target.closest("[data-h]");
    if (!b || !hint) return;
    const h = hint, k = b.dataset.h;
    if (k === "open") { h.open = true; h.show = h.cell; draw(); }
    else if (k === "all") { h.all = true; draw(); }
    else if (k === "close") { hint = null; draw(); }
    else if (k === "remove") change(() => (g.pos[h.wrong] = -1));
    else change(() => put(h.person, h.cell));
  });

  /* ---------- questioning ---------- */
  const ASK = [
    ["Where were you?", (p) => T.line(cs, "LEADS", p) + " " + said(p).map((q) => T.clue(cs, q)).join(" "), true],
    ["How did you know {x}?", (p) => T.line(cs, "LINKS", p)], ["What were you doing?", (p) => T.line(cs, "DOINGS", p)],
    ["Who do you suspect?", (p) => T.line(cs, "GOSSIP", p)], ["Are you hiding something?", (p) => T.line(cs, "NERVES", p)],
    ["Did you notice anything odd?", (p) => T.line(cs, "ODD", p)],
  ];
  const TEXTS = (p) => [L("Where were you?"), L("How did you know {x}?", { x: cs.people[cs.victim].first }), L("What were you doing?"), L("Who do you suspect?"), L("Are you hiding something?")].concat(cs.v === 3 ? L("Did you notice anything odd?") : []).map((x) => T.gen(cs.people[p].g, x));
  let asked = {}, talking = -1;
  function question(p) {
    const P = cs.people[p], body = p === cs.victim, wear = T.outfit(cs, p), heard = asked[p] || (asked[p] = []), qs = TEXTS(p);
    talking = p;
    const top = `<div class="askhead">${tok(p)}<div><h2>${esc(T.full(P))}</h2><p>${who(p)}${age(p)}</p>${wear ? `<p>${esc(L("Wearing: {o}.", { o: wear }))}</p>` : ""}${body || heard.length > 2 ? `<p>${esc(L("In the pockets: {o}.", { o: T.line(cs, "CARRY", p) }))}</p>` : ""}</div></div>`;
    const facts = [T.found(cs), L("The weapon: {o}.", { o: T.weapon(cs) }), T.clue(cs, { t: "count", p, k: 1 })].concat(said(p).map((q) => T.clue(cs, q))).filter(Boolean);
    const main = body ? `<ul>${facts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
      : `<div class="talk" aria-live="polite">${heard.map((i) => `<p class="q">${esc(qs[i])}</p><p class="a ${ASK[i][2] ? "fact" : ""}">${quote(esc(ASK[i][1](p)))}</p>`).join("")}</div><div class="qs">${qs.map((_, i) => (heard.includes(i) ? "" : `<button class="btn" data-q="${i}">${esc(qs[i])}</button>`)).join("")}</div>`;
    $("#askbox").innerHTML = top + main + `<div class="row"><button class="btn main" data-close>${L("Done")}</button></div>`;
    if (!$("#askdlg").open) $("#askdlg").showModal();
  }
  $("#askbox").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    asked[talking].push(+b.dataset.q);
    question(talking);
    const next = $(".qs .btn") || $("#askbox .btn.main");
    next.focus({ preventScroll: true });
    $("#askbox .row").scrollIntoView({ block: "nearest" });
  });

  /* ---------- the accusation ---------- */
  function accuse() {
    if (g.done) return confession();
    if (g.pos.some((c) => c < 0)) return;
    const n = cs.n, lines = new Set(g.pos.map((c) => "r" + ((c / n) | 0)).concat(g.pos.map((c) => "c" + (c % n))));
    if (lines.size < 2 * n) return SM.toast(L("Two people share a row or a column. Every line holds exactly one."));
    const broken = [{ t: "count", p: cs.victim, k: 1 }].concat(cs.clues).filter((q) => M.judge(cs, q, g.pos) !== true).length;
    if (broken) return SM.toast(L("Something doesn't fit this floor plan yet. Facts that clash: {n}.", { n: broken }));
    $("#accusebox").innerHTML = `<h2>${L("Who did it?")}</h2><p id="deny">${L("Every statement fits. Now point the finger.")}</p><div class="lineup">${cs.people.map((p, i) => (i === cs.victim ? "" : `<button data-accuse="${i}">${tok(i)}${esc(p.first)}</button>`)).join("")}</div>`;
    $("#accusedlg").showModal();
  }
  /* the faster the better, from twice the base down to the base; hints cost 15 % each and false accusations 25 % */
  const PAR = [240, 420, 660, 960, 1320, 1800];
  const points = () => { const par = PAR[cs.level - 1]; return Math.round(cs.level * 2000 * (1 + par / (par + g.time)) * 0.85 ** g.hints * 0.75 ** g.wrong); };
  function confession() {
    $("#accusebox").innerHTML = `${tok(cs.killer, "culprit")}<h2>${esc(L("{x} did it", { x: T.full(cs.people[cs.killer]) }))}</h2>${T.ending(cs).map((x) => `<p>${esc(x)}</p>`).join("")}<h3>${L("What the others were hiding")}</h3><ul>${T.secrets(cs).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>${T.after(cs) ? `<h3>${L("What happened next")}</h3><p>${esc(T.after(cs))}</p>` : ""}<h3>${L("Case closed in {t}", { t: SM.time(g.time) })}</h3><p>${L("Hints: {h}. False accusations: {w}.", { h: g.hints, w: g.wrong })}${g.score ? "<br>" + L("Score: {n}", { n: SM.num(g.score) }) + (g.top ? " <b>" + L("New best score!") + "</b>" : "") : ""}</p><div class="row"><button class="btn main" data-again="${cs.level}">${L("Next case")}</button>${cs.level < 6 ? `<button class="btn" data-again="${cs.level + 1}">${L("Get promoted")}</button>` : ""}<button class="btn" data-close>${L("Back to the scene")}</button></div>`;
    if (!$("#accusedlg").open) $("#accusedlg").showModal();
  }
  $("#accusebox").addEventListener("click", (e) => {
    const b = e.target.closest("[data-accuse]");
    if (!b) return;
    const p = +b.dataset.accuse;
    if (p !== cs.killer) {
      g.wrong++;
      b.disabled = true;
      b.style.opacity = 0.35;
      save();
      return ($("#deny").textContent = L("{x} was {r}, nowhere near the victim. Who shared the victim's room?", { x: cs.people[p].first, r: T.inRoom(cs, cs.roomOf[cs.sol[p]]), was: T.gen(cs.people[p].g, "byl|byla") }));
    }
    g.done = true;
    g.score = points();
    g.top = SM.recordWin("murder", cs.level, g.time, cs.code, g.score).score;
    hint = null; sel = -1;
    save();
    draw();
    confession();
  });

  /* ---------- wiring ---------- */
  function fresh(level) {
    const mem = store.get("murder:recent", {}), code = SM.murderFresh(level, theme, mem, () => SM.randomCode(5));
    store.set("murder:recent", mem);
    make(code);
  }
  document.addEventListener("click", (e) => {
    const lv = e.target.closest("[data-level]"), ag = e.target.closest("[data-again]"), th = e.target.closest("[data-theme]"), pp = e.target.closest("[data-p]"), tl = e.target.closest("[data-tool]"), ak = e.target.closest("[data-ask]");
    if (ak) return question(+ak.dataset.ask);
    if (lv) fresh(+lv.dataset.level);
    if (ag) { $("#accusedlg").close(); fresh(+ag.dataset.again); }
    if (th) { theme = +th.dataset.theme; $$("[data-theme]").forEach((b) => b.setAttribute("aria-pressed", b === th)); placeNow(); $("#places").open = false; }
    if (pp && !g.done) { sel = +pp.dataset.p; draw(); }
    if (tl) { tool = tl.dataset.tool; draw(); }
  });
  $("#resume").onclick = () => { const s = store.get("murder:game"); make(s.code, s); };
  $("#daily").onclick = () => {
    /* a different place every day until all have been used */
    const day = SM.today(), t = new Date(), nth = Math.round(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5), all = D.THEMES.length;
    const place = SM.rng("days" + Math.floor(nth / all)).shuffle(D.THEMES.map((_, i) => i))[nth % all];
    make(M.makeCode([3, 1, 2, 3, 4, 5, 6][t.getDay()], place, "DAY" + day.replace(/-/g, "")), null, "Today's case");
  };
  $("#codeform").onsubmit = (e) => {
    e.preventDefault();
    const p = M.parseCode($("#code").value);
    if (p) make(M.makeCode(p.level, p.theme, p.seed, p.v));
    else SM.toast(L("A code looks like 3AF-K7QX2: a level from 1 to 6, two letters for the place, then the case."));
  };
  /* typing part of a name narrows the list of places */
  const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  $("#findplace").oninput = (e) => $$("#themes [data-theme]").forEach((b) => (b.hidden = !plain(b.textContent).includes(plain(e.target.value.trim()))));
  for (const k of ["f", "m"]) {
    $("#g" + k).value = guests()[k];
    $("#g" + k).oninput = (e) => store.set("murder:guests", Object.assign(guests(), { [k]: e.target.value }));
  }
  $("#menu").onclick = showStart;
  $("#help").onclick = $("#help2").onclick = () => $("#helpdlg").showModal();
  $("#undo").onclick = () => travel("undo", "redo");
  $("#redo").onclick = () => travel("redo", "undo");
  $("#hint").onclick = askHint;
  $("#accuse").onclick = accuse;
  $("#restart").onclick = () => change(() => { g.pos.fill(-1); g.maybe.fill(0); g.x.fill(0); });
  $("#board").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) use(+b.dataset.c, tool); });
  $("#board").addEventListener("contextmenu", (e) => { const b = e.target.closest("button"); if (b) { e.preventDefault(); use(+b.dataset.c, "x"); } });
  $("#board").addEventListener("mouseover", (e) => { const b = e.target.closest("button"); if (b) info(+b.dataset.c); });
  $$("[data-opt]").forEach((el) => {
    el.checked = opts[el.dataset.opt];
    el.onchange = () => { opts[el.dataset.opt] = el.checked; store.set("murder:opts", opts); draw(); };
  });
  document.addEventListener("keydown", (e) => {
    if (!g || $("#game").hidden || $("dialog[open]") || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key;
    if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === "z") { e.preventDefault(); return e.shiftKey ? travel("redo", "undo") : travel("undo", "redo"); }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[k];
    if (move) {
      e.preventDefault();
      const n = cs.n, r = (((focusCell / n) | 0) + move[0] + n) % n, c = ((focusCell % n) + move[1] + n) % n;
      focusCell = r * n + c;
      draw(); info(focusCell);
      return cellEls[focusCell].focus();
    }
    const t = { 1: "place", 2: "maybe", 3: "x" }[k];
    if (t) { tool = t; return draw(); }
    const p = cs.people.findIndex((x) => x.first[0].toUpperCase() === k.toUpperCase());
    if (k.length === 1 && p >= 0 && !g.done) { sel = p; draw(); }
  });
  setInterval(() => {
    if (g && !g.done && !$("#game").hidden && !document.hidden) { g.time++; $("#clock").textContent = SM.time(g.time); if (g.time % 5 === 0) save(); }
  }, 1000);
  SM.onLang = () => {
    if ($("#game").hidden) { if ($("#busy").hidden) showStart(); return; }
    build();
    draw();
    info(focusCell);
    if ($("#askdlg").open) question(talking);
  };
  showStart();
})();
