/* Murder case generator + deduction solver.

   The board: N people on an N x N floor plan, exactly one per row and per column.
   The victim shares a room with exactly one other person, and that is the murderer.

   A case is only accepted once the deduction solver below can finish it step by step from the
   statements alone. That guarantees one solution, no guessing, and a hint for every position. */
(function (root) {
  const SM = (root.SM = root.SM || {});
  const D = () => SM.murderData;

  /* tech: 1 = read the statement / only one spot left, 2 = compare two people or count a room,
           3 = groups of people sharing rows or columns, 4 = "what if" contradictions */
  const LEVELS = [
    { id: 1, name: "Rookie", n: 5, rooms: 4, minTech: 1, maxTech: 1, block: 0.24, note: "5 people, plain statements",
      w: { room: 6, on: 5, beside: 4, row: 2, col: 2, window: 2, corner: 1 } },
    { id: 2, name: "Constable", n: 6, rooms: 5, minTech: 2, maxTech: 2, block: 0.26, note: "6 people, some know where others were",
      w: { room: 3, on: 4, beside: 5, row: 1, col: 1, window: 2, corner: 2, roomOr: 3, off: 3, dir: 2, sameRoom: 2 } },
    { id: 3, name: "Sergeant", n: 7, rooms: 6, minTech: 2, maxTech: 2, block: 0.28, note: "7 people, head counts and company",
      w: { room: 1, on: 4, beside: 5, window: 2, corner: 3, roomOr: 3, off: 3, dir: 3, sameRoom: 2, count: 2, withAttr: 3, diag: 2 } },
    { id: 4, name: "Inspector", n: 8, rooms: 7, minTech: 3, maxTech: 3, block: 0.3, note: "8 people, overlapping stories",
      w: { on: 4, beside: 5, window: 3, corner: 3, roomOr: 2, off: 3, dir: 3, sameRoom: 2, count: 2, withAttr: 3, diag: 2, rowObj: 2, colObj: 2, floor: 1 } },
    { id: 5, name: "Chief Inspector", n: 9, rooms: 8, minTech: 3, maxTech: 3, block: 0.31, note: "9 people, vague and evasive",
      w: { on: 3, beside: 5, window: 3, corner: 3, roomOr: 1, off: 2, dir: 4, sameRoom: 2, count: 3, withAttr: 4, diag: 2, rowObj: 3, colObj: 3, floor: 2 } },
    { id: 6, name: "Mastermind", n: 9, rooms: 8, minTech: 4, maxTech: 4, block: 0.27, note: "9 people, only a what-if cracks it",
      w: { on: 2, beside: 4, window: 3, corner: 3, off: 1, dir: 5, sameRoom: 2, count: 3, withAttr: 4, diag: 2, rowObj: 3, colObj: 3, floor: 3 } },
  ];

  /* statement types that joined in version 2 */
  const EXTRA = [
    { notRoom: 1, edge: 1 }, { notRoom: 2, edge: 1, half: 2, near: 1 }, { notRoom: 2, half: 2, clear: 1, near: 2, apart: 1 },
    { notRoom: 2, half: 2, clear: 2, near: 2, apart: 2, edge: 1 }, { notRoom: 2, half: 2, clear: 3, near: 2, apart: 3, edge: 2 }, { notRoom: 3, half: 2, clear: 3, near: 2, apart: 4, edge: 2 },
  ];
  const LEVELS2 = LEVELS.map((l, i) => Object.assign({}, l, { v2: true, w: Object.assign({}, l.w, EXTRA[i]) }));

  const TRAITS = { woman: "a woman", man: "a man", glasses: "someone with glasses", hat: "someone in a hat", beard: "someone with a beard", red: "someone with red hair",
    blond: "someone with blond hair", grey: "someone with grey hair", bow: "someone in a bow tie", scarf: "someone in a scarf", beads: "someone wearing a necklace" };
  const bits = (m) => { let n = 0; while (m) { m &= m - 1; n++; } return n; };

  /* ================= solver ================= */
  function makeSolver(cs) {
    const n = cs.n, FULL = (1 << n) - 1;
    const roomRow = cs.rooms.map((_, R) => Array.from({ length: n }, (_, r) => { let m = 0; for (let c = 0; c < n; c++) if (cs.roomOf[r * n + c] === R) m |= 1 << c; return m; }));
    const openRow = Array.from({ length: n }, (_, r) => { let m = 0; for (let c = 0; c < n; c++) if (!cs.blocked[r * n + c]) m |= 1 << c; return m; });

    const mask = (fn) => Array.from({ length: n }, (_, r) => { let m = 0; for (let c = 0; c < n; c++) if (fn(r * n + c, r, c)) m |= 1 << c; return m; });
    const nbrs = (i) => { const r = (i / n) | 0, c = i % n, o = []; if (r) o.push(i - n); if (r < n - 1) o.push(i + n); if (c) o.push(i - 1); if (c < n - 1) o.push(i + 1); return o; };
    const isCorner = (i) => { const r = (i / n) | 0, c = i % n, R = cs.roomOf[i]; const wall = (rr, cc) => rr < 0 || cc < 0 || rr >= n || cc >= n || cs.roomOf[rr * n + cc] !== R;
      const v = wall(r - 1, c) || wall(r + 1, c), h = wall(r, c - 1) || wall(r, c + 1); return v && h; };
    const unary = {
      room: (q) => mask((i) => cs.roomOf[i] === q.room),
      roomOr: (q) => mask((i) => cs.roomOf[i] === q.room || cs.roomOf[i] === q.room2),
      on: (q) => mask((i) => cs.obj[i] === q.obj),
      beside: (q) => mask((i) => nbrs(i).some((j) => cs.obj[j] === q.obj && cs.roomOf[j] === cs.roomOf[i])),
      row: (q) => mask((i, r) => r === q.k),
      col: (q) => mask((i, r, c) => c === q.k),
      window: () => mask((i) => cs.windows[i] !== undefined),
      corner: () => mask(isCorner),
      floor: () => mask((i) => !cs.obj[i]),
      notRoom: (q) => mask((i) => cs.roomOf[i] !== q.room && cs.roomOf[i] !== q.room2),
      edge: () => mask((i, r, c) => !r || !c || r === n - 1 || c === n - 1),
      clear: () => mask((i) => !nbrs(i).some((j) => cs.obj[j] && cs.roomOf[j] === cs.roomOf[i])),
      half: (q) => mask((i, r, c) => ({ N: r < q.k, S: r >= n - q.k, W: c < q.k, E: c >= n - q.k })[q.d]),
      rowObj: (q) => mask((i, r) => { for (let c = 0; c < n; c++) if (cs.obj[r * n + c] === q.obj && r * n + c !== i) return true; return false; }),
      colObj: (q) => mask((i, r, c) => { for (let x = 0; x < n; x++) if (cs.obj[x * n + c] === q.obj && x * n + c !== i) return true; return false; }),
    };
    /* where q's person may be in row r2, if p's person is at (r,c) */
    const rel = {
      dir: (q, r, c, r2) => q.d === "N" ? (r2 > r ? FULL : 0) : q.d === "S" ? (r2 < r ? FULL : 0) : q.d === "W" ? FULL & ~((2 << c) - 1) : (1 << c) - 1,
      off: (q, r, c, r2) => q.d === "N" ? (r2 === r + q.k ? FULL : 0) : q.d === "S" ? (r2 === r - q.k ? FULL : 0) : q.d === "W" ? (c + q.k < n ? 1 << (c + q.k) : 0) : c - q.k >= 0 ? 1 << (c - q.k) : 0,
      sameRoom: (q, r, c, r2) => roomRow[cs.roomOf[r * n + c]][r2],
      apart: (q, r, c, r2) => FULL & ~roomRow[cs.roomOf[r * n + c]][r2],
      near: (q, r, c, r2) => { let m = 0; if (Math.abs(r2 - r) <= 2) for (let x = Math.max(0, c - 2); x <= Math.min(n - 1, c + 2); x++) m |= 1 << x; return m; },
      diag: (q, r, c, r2) => (Math.abs(r2 - r) === 1 ? ((1 << (c + 1)) | (c ? 1 << (c - 1) : 0)) & FULL : 0),
    };

    function start(clues) {
      const S = { dom: new Int32Array(n * n), dead: false, trace: null, top: 0 };
      for (let p = 0; p < n; p++) for (let r = 0; r < n; r++) S.dom[p * n + r] = openRow[r];
      S.bin = clues.filter((q) => rel[q.t]);
      S.grp = clues.filter((q) => q.t === "count" || q.t === "withAttr" || q.t === "roomCount");
      S.un = clues.filter((q) => unary[q.t]).map((q) => ({ q, m: unary[q.t](q) }));
      return S;
    }
    /* keep only the squares in `keep` for person p */
    function cut(S, p, keep, tech, uses, why) {
      let changed = false, any = 0;
      const before = S.trace ? S.dom.slice(p * n, p * n + n) : null;
      for (let r = 0; r < n; r++) {
        const o = S.dom[p * n + r], k = o & keep(r);
        if (k !== o) { S.dom[p * n + r] = k; changed = true; }
        any |= k;
      }
      if (!any) S.dead = true;
      if (changed) {
        if (tech > S.top) S.top = tech;
        if (S.trace) S.trace.push({ p, tech, uses, why, before, after: S.dom.slice(p * n, p * n + n) });
      }
      return changed;
    }
    const count = (S, p) => { let t = 0; for (let r = 0; r < n; r++) t += bits(S.dom[p * n + r]); return t; };
    const cellOf = (S, p) => { for (let r = 0; r < n; r++) if (S.dom[p * n + r]) return r * n + Math.log2(S.dom[p * n + r]); return -1; };
    const canBeIn = (S, p, R) => { for (let r = 0; r < n; r++) if (S.dom[p * n + r] & roomRow[R][r]) return true; return false; };
    const mustBeIn = (S, p, R) => { for (let r = 0; r < n; r++) if (S.dom[p * n + r] & ~roomRow[R][r]) return false; return true; };
    const others = (p) => { const o = []; for (let i = 0; i < n; i++) if (i !== p) o.push(i); return o; };

    function readStatements(S) {
      let ch = false;
      for (const { q, m } of S.un) ch = cut(S, q.p, (r) => m[r], 1, [], { k: "clue", q }) || ch;
      return ch;
    }
    function basics(S) {
      let ch = false;
      for (let p = 0; p < n && !S.dead; p++)
        if (count(S, p) === 1) {
          const c = cellOf(S, p), pr = (c / n) | 0, pb = ~(1 << c % n);
          for (const o of others(p)) ch = cut(S, o, (r) => (r === pr ? 0 : pb), 1, [p], { k: "taken", by: p, cell: c }) || ch;
        }
      for (let l = 0; l < n && !S.dead; l++) {
        let rowP = -1, rowN = 0, colP = -1, colN = 0;
        for (let p = 0; p < n; p++) {
          if (S.dom[p * n + l]) { rowN++; rowP = p; }
          let c = 0; for (let r = 0; r < n; r++) c |= S.dom[p * n + r];
          if (c & (1 << l)) { colN++; colP = p; }
        }
        if (!rowN || !colN) { S.dead = true; return true; }
        if (rowN === 1) ch = cut(S, rowP, (r) => (r === l ? FULL : 0), 1, others(rowP), { k: "onlyLine", row: l }) || ch;
        if (colN === 1) ch = cut(S, colP, () => 1 << l, 1, others(colP), { k: "onlyLine", col: l }) || ch;
      }
      return ch;
    }
    function relations(S) {
      let ch = false;
      for (const q of S.bin) {
        if (S.dead) return true;
        const okP = new Int32Array(n), okQ = new Int32Array(n), f = rel[q.t];
        for (let r = 0; r < n; r++) {
          const row = S.dom[q.p * n + r];
          for (let c = 0; c < n; c++) {
            if (!(row & (1 << c))) continue;
            for (let r2 = 0; r2 < n; r2++) {
              if (r2 === r) continue;
              const m = S.dom[q.q * n + r2] & f(q, r, c, r2) & ~(1 << c);
              if (m) { okP[r] |= 1 << c; okQ[r2] |= m; }
            }
          }
        }
        ch = cut(S, q.p, (r) => okP[r], 2, [q.q], { k: "clue", q }) || ch;
        ch = cut(S, q.q, (r) => okQ[r], 2, [q.p], { k: "clue", q }) || ch;
      }
      return ch;
    }
    /* room R must hold exactly k of `who`; resolves whoever is still undecided */
    function fillRoom(S, R, who, k, uses, why) {
      let must = 0, may = 0, ch = false;
      for (const o of who) { if (canBeIn(S, o, R)) { may++; if (mustBeIn(S, o, R)) must++; } }
      if (must > k || may < k) { S.dead = true; return true; }
      if (must === may) return false;
      if (must === k) { for (const o of who) if (!mustBeIn(S, o, R)) ch = cut(S, o, (r) => ~roomRow[R][r], 2, uses.concat(who.filter((x) => x !== o && mustBeIn(S, x, R))), why("full", R)) || ch; }
      else if (may === k) { for (const o of who) if (canBeIn(S, o, R)) ch = cut(S, o, (r) => roomRow[R][r], 2, uses.concat(who.filter((x) => x !== o)), why("need", R)) || ch; }
      return ch;
    }
    function company(S) {
      let ch = false;
      const rule = { t: "count", p: cs.victim, k: 1, rule: true };
      for (const q of [rule].concat(S.grp)) {
        if (S.dead) return true;
        if (q.t === "roomCount") { ch = fillRoom(S, q.room, others(-1), q.k, [], (w, R) => ({ k: "company", q, w, R })) || ch; continue; }
        const who = q.t === "withAttr" ? others(q.p).filter((o) => cs.people[o].traits.includes(q.attr)) : others(q.p);
        const bad = [];
        let home = -1;
        cs.rooms.forEach((_, R) => {
          if (!canBeIn(S, q.p, R)) return;
          if (mustBeIn(S, q.p, R)) home = R;
          let must = 0, may = 0;
          for (const o of who) if (canBeIn(S, o, R)) { may++; if (mustBeIn(S, o, R)) must++; }
          if (q.t === "withAttr" ? may === 0 : must > q.k || may < q.k) bad.push(R);
        });
        if (bad.length) ch = cut(S, q.p, (r) => ~bad.reduce((a, R) => a | roomRow[R][r], 0), 2, who, { k: "company", q, w: "no", Rs: bad }) || ch;
        if (S.dead) return true;
        if (home >= 0) {
          if (q.t === "count") ch = fillRoom(S, home, who, q.k, [q.p], (w, R) => ({ k: "company", q, w, R })) || ch;
          else {
            const can = who.filter((o) => canBeIn(S, o, home));
            if (can.length === 1) ch = cut(S, can[0], (r) => roomRow[home][r], 2, [q.p].concat(who.filter((o) => o !== can[0])), { k: "company", q, w: "need", R: home }) || ch;
          }
        }
      }
      return ch;
    }
    function groups(S) {
      let ch = false;
      const rows = [], cols = [];
      for (let p = 0; p < n; p++) { let a = 0, b = 0; for (let r = 0; r < n; r++) { const m = S.dom[p * n + r]; if (m) a |= 1 << r; b |= m; } rows.push(a); cols.push(b); }
      for (const [lines, isRow] of [[rows, true], [cols, false]])
        for (let k = 1; k <= 3; k++) {
          const cand = []; for (let p = 0; p < n; p++) if (bits(lines[p]) <= k) cand.push(p);
          const go = (i, pick, u) => {
            if (bits(u) > k || S.dead) return;
            if (pick.length === k) {
              for (let o = 0; o < n; o++) if (!pick.includes(o) && lines[o] & u)
                ch = cut(S, o, isRow ? (r) => (u & (1 << r) ? 0 : FULL) : () => ~u, k === 1 ? 2 : 3, pick.slice(), { k: "group", who: pick.slice(), lines: u, isRow }) || ch;
              return;
            }
            for (; i < cand.length; i++) go(i + 1, pick.concat(cand[i]), u | lines[cand[i]]);
          };
          go(0, [], 0);
          if (ch) return true;
        }
      /* a square that would leave somebody else with nowhere to stand */
      for (let q = 0; q < n; q++) {
        if (count(S, q) > 6) continue;
        const keep = new Int32Array(n).fill(FULL);
        let hit = false;
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
          let left = false;
          for (let r2 = 0; r2 < n && !left; r2++) if (r2 !== r && S.dom[q * n + r2] & ~(1 << c)) left = true;
          if (!left) { keep[r] &= ~(1 << c); hit = true; }
        }
        if (hit) for (const o of others(q)) ch = cut(S, o, (r) => keep[r], 3, [q], { k: "crowd", who: q }) || ch;
        if (ch) return true;
      }
      return ch;
    }
    function whatIf(S) {
      const order = others(-1).sort((a, b) => count(S, a) - count(S, b));
      for (const p of order) {
        if (count(S, p) === 1) continue;
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
          if (!(S.dom[p * n + r] & (1 << c))) continue;
          const T = { dom: S.dom.slice(), dead: false, trace: null, top: 0, bin: S.bin, grp: S.grp, un: S.un };
          for (let x = 0; x < n; x++) T.dom[p * n + x] = x === r ? 1 << c : 0;
          run(T, 2);
          if (T.dead) return cut(S, p, (x) => (x === r ? ~(1 << c) : FULL), 4, others(p), { k: "whatIf", cell: r * n + c, stuck: stuckWho(T) });
        }
      }
      return false;
    }
    const stuckWho = (T) => { for (let p = 0; p < n; p++) if (count(T, p) === 0) return p; return -1; };
    const solved = (S) => { for (let p = 0; p < n; p++) if (count(S, p) !== 1) return false; return true; };
    /* returns true when finished; stopWhen(S) lets hints stop at the first new placement */
    function run(S, maxTech, stopWhen) {
      const T = [readStatements, basics, relations, company, groups, whatIf], need = [1, 1, 2, 2, 3, 4];
      for (let i = 0; i < T.length; ) {
        if (S.dead) return false;
        if (stopWhen && stopWhen(S)) return true;
        if (need[i] > maxTech) break;
        i = T[i](S) ? 0 : i + 1;
      }
      return !S.dead && solved(S);
    }
    return { n, start, run, cut, count, cellOf, unary, rel, roomRow };
  }

  /* Do the statements hold for a complete or partial set of positions?  true / false / null (can't tell yet) */
  function judge(cs, q, pos) {
    const sv = cs.solver || (cs.solver = makeSolver(cs)), n = cs.n;
    if (q.t === "roomCount") {
      const c = pos.filter((x) => x >= 0 && cs.roomOf[x] === q.room).length;
      return c > q.k ? false : pos.some((x) => x < 0) ? null : c === q.k;
    }
    const a = pos[q.p];
    if (a < 0) return null;
    const r = (a / n) | 0, c = a % n;
    if (sv.unary[q.t]) return !!(sv.unary[q.t](q)[r] & (1 << c));
    if (sv.rel[q.t]) {
      const b = pos[q.q];
      return b < 0 ? null : !!(sv.rel[q.t](q, r, c, (b / n) | 0) & (1 << b % n));
    }
    const R = cs.roomOf[a], open = pos.some((x) => x < 0);
    const with_ = pos.map((x, i) => i).filter((i) => i !== q.p && pos[i] >= 0 && cs.roomOf[pos[i]] === R);
    if (q.t === "withAttr") return with_.some((i) => cs.people[i].traits.includes(q.attr)) ? true : open ? null : false;
    return with_.length > q.k ? false : open ? null : with_.length === q.k;
  }

  /* ================= board ================= */
  function floorPlan(rng, n, want) {
    let rects = [[0, 0, n, n]];
    const target = want + 1 + rng.int(2);
    for (let guard = 0; rects.length < target && guard < 200; guard++) {
      rects.sort((a, b) => b[2] * b[3] - a[2] * a[3] || a[0] - b[0] || a[1] - b[1]);
      const i = rng.chance(0.75) ? 0 : rng.int(rects.length);
      const [r, c, h, w] = rects[i];
      const vertical = w > h || (w === h && rng.chance(0.5));
      const len = vertical ? w : h;
      if (len < 4 && !(len === 3 && (vertical ? h : w) >= 3)) continue;
      const at = len === 3 ? 1 + rng.int(2) : 2 + rng.int(len - 3);
      rects.splice(i, 1, ...(vertical ? [[r, c, h, at], [r, c + at, h, w - at]] : [[r, c, at, w], [r + at, c, h - at, w]]));
    }
    const at = new Array(n * n);
    rects.forEach(([r, c, h, w], i) => { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) at[y * n + x] = i; });
    let k = rects.length;
    const size = () => { const s = {}; at.forEach((x) => (s[x] = (s[x] || 0) + 1)); return s; };
    while (k > want) {
      /* merging neighbours gives L- and T-shaped rooms */
      const s = size(), pairs = [];
      for (let i = 0; i < n * n; i++) for (const j of [i % n < n - 1 ? i + 1 : -1, i + n < n * n ? i + n : -1])
        if (j >= 0 && at[i] !== at[j]) pairs.push([s[at[i]] + s[at[j]], at[i], at[j]]);
      const small = pairs.filter((p) => p[0] <= n * 1.7);
      const [, a, b] = small.length ? rng.pick(small) : pairs.sort((x, y) => x[0] - y[0])[0];
      for (let i = 0; i < n * n; i++) if (at[i] === b) at[i] = a;
      k--;
    }
    const s = size();
    /* every room needs a stretch two squares wide, so its name fits */
    const wide = new Set(at.filter((x, i) => i % n < n - 1 && at[i + 1] === x));
    if (wide.size !== k) return null;
    if (k !== want || Object.values(s).some((x) => x < 3 || x > n * 2.4)) return null;
    const ids = {}; let next = 0;
    return at.map((x) => (ids[x] === undefined ? (ids[x] = next++) : ids[x]));
  }

  function makeCast(rng, theme, n) {
    const letters = new Set(), roles = rng.shuffle(theme.jobs), lasts = rng.shuffle(D().NAMES.last.slice(0, D().V1.last)), out = [];
    while (out.length < n) {
      const g = rng.chance(0.5) ? "f" : "m", first = rng.pick(D().NAMES[g].slice(0, D().V1[g]));
      if (letters.has(first[0])) continue;
      letters.add(first[0]);
      const look = {
        skin: rng.int(6), hair: rng.int(6), style: rng.int(6), shirt: rng.int(8), brow: rng.int(3), mouth: rng.int(4), extra: rng.int(3),
        glasses: rng.chance(0.3), hat: rng.chance(0.26) ? 1 + rng.int(3) : 0, beard: g === "m" && rng.chance(0.4) ? 1 + rng.int(3) : 0,
      };
      const traits = [g === "f" ? "woman" : "man"];
      if (look.glasses) traits.push("glasses");
      if (look.hat) traits.push("hat");
      if (look.beard) traits.push("beard");
      if (look.hair === 4) traits.push("red");
      out.push({ first, last: lasts[out.length], g, look, traits, role: roles[out.length] });
    }
    return out;
  }

  /* version 2: any age, many more clothes, and jobs that fit any setting. Everything the statements can mention is in `traits`. */
  function makeCast2(rng, theme, n, v) {
    const d = D(), used = new Set(), out = [], lasts = rng.shuffle(d.NAMES.last);
    const jobs = rng.shuffle(theme.jobs), any = rng.shuffle(SM.murderText.fitting("JOBS", theme, v).map((i) => d.JOBS[i]).filter((j) => !theme.jobs.includes(j)));
    while (out.length < n) {
      const g = rng.chance(0.5) ? "f" : "m", first = rng.pick(d.NAMES[g]);
      if (used.has(first[0])) continue;
      used.add(first[0]);
      const age = 19 + rng.int(33) + rng.int(33), man = g === "m";
      const hair = age > 54 && rng.chance(0.65) ? 5 : rng.chance(0.06) ? 6 + rng.int(2) : rng.pick([0, 0, 1, 1, 2, 8, 3, 3, 4, 4]);
      const look = {
        v: 2, skin: rng.int(6), hair, style: rng.int(9), shirt: rng.int(12), garment: rng.int(10), brow: rng.int(3), mouth: rng.int(4), face: rng.int(4), extra: rng.int(4),
        glasses: rng.chance(0.28) ? 1 + rng.int(3) : 0, hat: rng.chance(0.3) ? 1 + rng.int(12) : 0, beard: man && rng.chance(0.4) ? 1 + rng.int(3) : 0,
        neck: rng.pick([0, 0, 0, 0, 0, 1, 2, 2, man ? 1 : 3, man ? 4 : 3]), tint: rng.int(5), old: age > 60 ? 2 : age > 45 ? 1 : 0,
      };
      const bald = man && look.style === 6, traits = [man ? "man" : "woman"];
      if (look.glasses) traits.push("glasses");
      if (look.hat) traits.push("hat");
      if (look.beard) traits.push("beard");
      if (!bald) { if (hair === 4) traits.push("red"); if (hair === 3) traits.push("blond"); if (hair === 5) traits.push("grey"); }
      if (look.neck) traits.push([0, "bow", "scarf", "beads", "tie"][look.neck]);
      out.push({ first, last: lasts[out.length], g, age, look, traits, role: any.length && rng.chance(0.35) ? any.pop() : jobs.pop() || any.pop() });
    }
    return out;
  }

  function trueClues(rng, cs, lvl) {
    const { n, sol, victim, killer } = cs, sv = cs.solver, out = [];
    const push = (q) => { if (lvl.w[q.t]) { q.id = out.length; out.push(q); } };
    const near = (i) => { const r = (i / n) | 0, c = i % n; return [r && i - n, r < n - 1 && i + n, c && i - 1, c < n - 1 && i + 1].filter((x) => x !== false && x !== 0 || (x === 0 && ((r === 1 && c === 0) || (r === 0 && c === 1)))); };
    for (let p = 0; p < n; p++) {
      const at = sol[p], R = cs.roomOf[at], r = (at / n) | 0, c = at % n;
      const isV = p === victim;
      push({ t: "room", p, room: R });
      const adj = [...new Set(cs.roomOf.filter((x) => x !== R))];
      push({ t: "roomOr", p, ...((a) => (rng.chance(0.5) ? { room: R, room2: a } : { room: a, room2: R }))(rng.pick(adj)) });
      push({ t: "row", p, k: r }); push({ t: "col", p, k: c });
      if (cs.obj[at]) push({ t: "on", p, obj: cs.obj[at] }); else push({ t: "floor", p });
      for (const o of new Set(near(at).filter((j) => cs.obj[j] && cs.roomOf[j] === R).map((j) => cs.obj[j]))) push({ t: "beside", p, obj: o });
      for (const q of [{ t: "window", p }, { t: "corner", p }]) if (sv.unary[q.t](q)[r] & (1 << c)) push(q);
      if (lvl.w.notRoom) {
        const no = rng.shuffle(cs.rooms.map((_, i) => i).filter((x) => x !== R));
        push({ t: "notRoom", p, room: no[0], room2: no[1] });
        const k = Math.max(2, Math.floor(n / 3));
        for (const d of "NSWE") { const q = { t: "half", p, d, k }; if (sv.unary.half(q)[r] & (1 << c)) push(q); }
        for (const q of [{ t: "edge", p }, { t: "clear", p }]) if (sv.unary[q.t](q)[r] & (1 << c)) push(q);
      }
      const kinds = [...new Set(cs.obj.filter(Boolean))];
      for (const t of ["rowObj", "colObj"]) for (const o of kinds) { const q = { t, p, obj: o }; if (sv.unary[t](q)[r] & (1 << c)) push(q); }
      if (isV) continue;                    // the victim only ever gets physical evidence
      for (let q = 0; q < n; q++) {
        if (q === p) continue;
        const b = sol[q], dr = ((b / n) | 0) - r, dc = (b % n) - c;
        push({ t: "dir", p, q, d: dr > 0 ? "N" : "S" }); push({ t: "dir", p, q, d: dc > 0 ? "W" : "E" });
        if (Math.abs(dr) <= 3) push({ t: "off", p, q, d: dr > 0 ? "N" : "S", k: Math.abs(dr) });
        if (Math.abs(dc) <= 3) push({ t: "off", p, q, d: dc > 0 ? "W" : "E", k: Math.abs(dc) });
        if (q !== victim && cs.roomOf[b] === R) push({ t: "sameRoom", p, q });
        if (q !== victim && Math.abs(dr) === 1 && Math.abs(dc) === 1) push({ t: "diag", p, q });
        if (q !== victim && cs.roomOf[b] !== R) push({ t: "apart", p, q });
        if (q !== victim && Math.abs(dr) <= 2 && Math.abs(dc) <= 2) push({ t: "near", p, q });
      }
      if (p === killer) continue;           // no hints about the murderer's company: that is the puzzle
      const co = sol.map((x, i) => i).filter((i) => i !== p && cs.roomOf[sol[i]] === R);
      push({ t: "count", p, k: co.length });
      for (const a of new Set(co.flatMap((i) => cs.people[i].traits))) if (TRAITS[a]) push({ t: "withAttr", p, attr: a });
    }
    return out;
  }

  /* detective's notes: how many people were in a room (never the crime scene) */
  function roomFacts(cs) {
    const out = [];
    cs.rooms.forEach((_, R) => {
      if (R === cs.scene) return;
      const k = cs.sol.filter((x) => cs.roomOf[x] === R).length;
      if (k !== 1) out.push({ t: "roomCount", p: -1, room: R, k });
    });
    return out;
  }

  function tryCase(rng, theme, lvl, cast) {
    const n = lvl.n;
    const roomOf = floorPlan(rng, n, lvl.rooms);
    if (!roomOf) return null;
    const cols = rng.shuffle([...Array(n).keys()]), who = rng.shuffle([...Array(n).keys()]);
    const sol = new Array(n);
    who.forEach((p, r) => (sol[p] = r * n + cols[r]));
    const inRoom = Array.from({ length: lvl.rooms }, () => []);
    sol.forEach((c, p) => inRoom[roomOf[c]].push(p));
    const scenes = inRoom.map((x, i) => i).filter((i) => inRoom[i].length === 2);
    if (!scenes.length) return null;
    const scene = rng.pick(scenes), [victim, killer] = rng.shuffle(inRoom[scene]);
    const rooms = rng.shuffle(theme.rooms).slice(0, lvl.rooms);

    const obj = new Array(n * n).fill(null), blocked = new Array(n * n).fill(false), OB = D().OBJECTS;
    for (let R = 0; R < rooms.length; R++) {
      const cells = rng.shuffle(roomOf.map((x, i) => (x === R ? i : -1)).filter((i) => i >= 0));
      const solid = rooms[R].items.filter((k) => !OB[k][2]), soft = rooms[R].items.filter((k) => OB[k][2]);
      let left = Math.round(cells.length * lvl.block + rng.next() - 0.5);
      for (const i of cells) {
        if (left > 0 && !sol.includes(i) && solid.length) { obj[i] = rng.pick(solid); blocked[i] = true; left--; }
        else if (soft.length && rng.chance(0.36)) obj[i] = rng.pick(soft);
      }
    }
    const windows = {};
    for (let i = 0; i < n * n; i++) {
      const r = (i / n) | 0, c = i % n, s = [];
      if (!r) s.push("N"); if (r === n - 1) s.push("S"); if (!c) s.push("W"); if (c === n - 1) s.push("E");
      if (s.length && rng.chance(0.3)) windows[i] = rng.pick(s);
    }
    const cs = { n, rooms, roomOf, obj, blocked, windows, sol, victim, killer, scene, people: cast || makeCast(rng, theme, n) };
    cs.solver = makeSolver(cs);
    const solve = (clues, t) => cs.solver.run(cs.solver.start(clues), t);

    /* deal each person a handful of true statements, then take away all that aren't needed */
    const pool = trueClues(rng, cs, lvl), hand = [];
    const weight = (q) => lvl.w[q.t] / pool.filter((x) => x.p === q.p && x.t === q.t).length * (q.q === victim ? 0.4 : 1);
    for (let p = 0; p < n; p++) {
      let mine = pool.filter((q) => q.p === p).map((q) => ({ q, w: weight(q) }));
      const take = p === victim ? 1 : 5;
      for (let i = 0; i < take && mine.length; i++) {
        let x = rng.next() * mine.reduce((a, m) => a + m.w, 0), j = 0;
        while (j < mine.length - 1 && (x -= mine[j].w) > 0) j++;
        hand.push(mine[j].q);
        const t = mine[j].q.t, tq = mine[j].q.q;
        mine = mine.filter((m, y) => y !== j && !(m.q.t === t && t !== "beside" && t !== "dir") && !(tq !== undefined && m.q.q === tq));
      }
    }
    let clues = hand.concat(lvl.id >= 3 ? rng.shuffle(roomFacts(cs)).slice(0, 2) : []);
    const t0 = Math.min(3, lvl.maxTech);
    if (!solve(clues, lvl.maxTech)) return null;
    const mineLeft = (p) => clues.filter((q) => q.p === p).length;
    const shrink = (tech) => {
      /* people with the most statements lose theirs first */
      const plain = new Set(lvl.v2 ? clues.filter((q) => (q.t === "beside" || q.t === "off") && rng.chance(0.6)) : []);
      for (const q of rng.shuffle(clues).sort((a, b) => (b.p === victim) - (a.p === victim) || plain.has(b) - plain.has(a))) {
        if (q.p >= 0 && q.p !== victim && mineLeft(q.p) === 1) continue;
        const less = clues.filter((x) => x !== q);
        if (solve(less, tech)) clues = less;
      }
    };
    if (solve(clues, t0)) shrink(t0);
    if (lvl.maxTech > t0) shrink(lvl.maxTech);
    for (let p = 0; p < n; p++) if (mineLeft(p) > 2) return null;
    const S = cs.solver.start(clues);
    if (!cs.solver.run(S, 4) || S.top < lvl.minTech || S.top > lvl.maxTech) return null;
    /* solver result must match the crime we committed */
    for (let p = 0; p < n; p++) if (cs.solver.cellOf(S, p) !== sol[p]) throw new Error("solver disagrees with solution");
    cs.clues = clues;
    return cs;
  }

  /* A code is level, theme, seed: "3EF-K7QX2". Version 1 had a single theme letter, "3F-K7QX2"; version 2 counted its two
     letters from AA, "3AF-K7QX2"; version 3 counts them from EA. Old codes still open exactly the case they always did. */
  const FROM = 104;
  const letter = (i) => String.fromCharCode(65 + i);
  const makeCode = (level, theme, seed, v = 3) => { const t = theme + (v === 3 ? FROM : 0); return level + (v === 1 ? "" : letter((t / 26) | 0)) + letter(t % 26) + "-" + seed; };
  function parseCode(code) {
    const s = String(code).trim().toUpperCase().replace(/\s/g, ""), themes = D().THEMES.length;
    const two = /^([1-6])([A-Z])([A-Z])(-?)([A-Z0-9]{3,12})$/.exec(s), one = /^([1-6])([A-Z])(-?)([A-Z0-9]{3,12})$/.exec(s);
    if (two && (two[4] || s.length === 8)) {
      const theme = (two[2].charCodeAt(0) - 65) * 26 + two[3].charCodeAt(0) - 65;
      if (theme < D().V2.themes) return { level: +two[1], theme, seed: two[5], v: 2 };
      if (theme >= FROM && theme - FROM < themes) return { level: +two[1], theme: theme - FROM, seed: two[5], v: 3 };
    }
    if (!one || one[2].charCodeAt(0) - 65 >= D().V1.themes) return null;
    return { level: +one[1], theme: one[2].charCodeAt(0) - 65, seed: one[4], v: 1 };
  }
  /* who is in a case and what it is about, without building the puzzle; used to steer away from recent ones */
  function preview(code) {
    const p = parseCode(code), theme = D().THEMES[p.theme];
    const people = makeCast2(SM.rng("cast:" + code), theme, LEVELS[p.level - 1].n, p.v);
    return { theme, people, story: SM.murderText.story2(SM.rng("story:" + code), theme, p.v) };
  }
  function* generate(code) {
    const p = parseCode(code), full = makeCode(p.level, p.theme, p.seed, p.v), rng = SM.rng("murder:" + full);
    const lvl = (p.v === 1 ? LEVELS : LEVELS2)[p.level - 1], theme = D().THEMES[p.theme], pre = p.v === 1 ? null : preview(full);
    for (let attempt = 1; ; attempt++) {
      const cs = tryCase(rng, theme, lvl, pre && pre.people);
      if (cs) {
        cs.code = full; cs.v = p.v; cs.level = p.level; cs.theme = theme; cs.attempt = attempt;
        cs.story = pre ? pre.story : SM.murderText.story(rng, cs);
        cs.talk = SM.murderText.talk(SM.rng("talk:" + full), cs);
        return cs;
      }
      yield;
    }
  }

  /* The reasoning that leads to the next person who can be placed, given the correct placements so far. */
  function hint(cs, known) {
    const sv = cs.solver, n = cs.n, S = sv.start(cs.clues);
    S.trace = [];
    known.forEach((c, p) => { if (c >= 0) for (let r = 0; r < n; r++) S.dom[p * n + r] = r === ((c / n) | 0) ? 1 << c % n : 0; });
    let found = -1;
    sv.run(S, 4, (s) => { for (let p = 0; p < n; p++) if (known[p] < 0 && sv.count(s, p) === 1) { found = p; return true; } return false; });
    if (found < 0) return null;
    /* walk backwards and keep only the steps this placement depends on */
    const need = new Set([found]), steps = [];
    for (let i = S.trace.length - 1; i >= 0; i--) {
      const s = S.trace[i];
      if (!need.has(s.p)) continue;
      steps.unshift(s);
      s.uses.forEach((u) => { if (known[u] < 0) need.add(u); });
    }
    return { person: found, cell: sv.cellOf(S, found), steps };
  }

  SM.murder = { LEVELS, TRAITS, makeSolver, judge, generate, preview, makeCode, parseCode, hint };
})(typeof globalThis !== "undefined" ? globalThis : window);
