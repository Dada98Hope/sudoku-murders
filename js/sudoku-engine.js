/* Sudoku generator + human-style solver.
   A puzzle's difficulty is the hardest technique you actually need to finish it,
   and the same solver explains hints, so no puzzle ever requires blind guessing. */
(function (root) {
  const SM = (root.SM = root.SM || {});

  const LEVELS = [
    { id: 1, name: "Breezy", needs: "Look at one box at a time", floor: 44 },
    { id: 2, name: "Easy", needs: "Singles across rows and columns", floor: 34 },
    { id: 3, name: "Medium", needs: "Pairs and pointing digits", floor: 0 },
    { id: 4, name: "Hard", needs: "Hidden pairs and triples", floor: 0 },
    { id: 5, name: "Expert", needs: "X-Wings and XY-Wings", floor: 0 },
    { id: 6, name: "Master", needs: "Swordfish, XYZ-Wings, colouring", floor: 0 },
    { id: 7, name: "Diabolical", needs: "Forcing chains: follow a what-if to its dead end", floor: 0 },
  ];

  /* ---------- geometry ---------- */
  const ROW = [], COL = [], BOX = [], UNITS = [], PEERS = [], UNITS_OF = [];
  for (let i = 0; i < 81; i++) {
    ROW[i] = (i / 9) | 0;
    COL[i] = i % 9;
    BOX[i] = ((ROW[i] / 3) | 0) * 3 + ((COL[i] / 3) | 0);
  }
  for (let u = 0; u < 27; u++) UNITS.push([]);
  for (let i = 0; i < 81; i++) {
    UNITS[ROW[i]].push(i);
    UNITS[9 + COL[i]].push(i);
    UNITS[18 + BOX[i]].push(i);
    UNITS_OF[i] = [ROW[i], 9 + COL[i], 18 + BOX[i]];
  }
  for (let i = 0; i < 81; i++) {
    PEERS[i] = [];
    for (let j = 0; j < 81; j++)
      if (i !== j && (ROW[i] === ROW[j] || COL[i] === COL[j] || BOX[i] === BOX[j])) PEERS[i].push(j);
  }
  const SEES = PEERS.map((p) => { const a = new Uint8Array(81); p.forEach((j) => (a[j] = 1)); return a; });
  const ALL = 0x1ff;
  const POP = new Uint8Array(512), DIGIT = new Uint8Array(512);
  for (let m = 1; m < 512; m++) POP[m] = POP[m >> 1] + (m & 1);
  for (let d = 1; d <= 9; d++) DIGIT[1 << (d - 1)] = d;
  const bit = (d) => 1 << (d - 1);
  const digits = (m) => { const o = []; for (let d = 1; d <= 9; d++) if (m & bit(d)) o.push(d); return o; };
  /* wording for the hints; in Czech a unit reads "v řádku 3", so sentences are built around that */
  const L = (en, vars) => SM.L(en, vars);
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const cellName = (c) => L("row {r}, column {c}", { r: ROW[c] + 1, c: COL[c] + 1 });
  const unitName = (u) => (u < 9 ? L("row {n}", { n: u + 1 }) : u < 18 ? L("column {n}", { n: u - 8 }) : L("box {n}", { n: u - 17 }));
  const list = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " " + L("and") + " " + a[a.length - 1]);

  /* ---------- fast solver (counts solutions) ---------- */
  function countSolutions(grid, limit) {
    const g = Uint8Array.from(grid);
    const R = new Uint16Array(9), C = new Uint16Array(9), B = new Uint16Array(9);
    for (let i = 0; i < 81; i++)
      if (g[i]) {
        const b = bit(g[i]);
        if ((R[ROW[i]] | C[COL[i]] | B[BOX[i]]) & b) return 0;
        R[ROW[i]] |= b; C[COL[i]] |= b; B[BOX[i]] |= b;
      }
    let count = 0;
    (function rec() {
      let best = -1, bestN = 10, bestM = 0;
      for (let i = 0; i < 81; i++) {
        if (g[i]) continue;
        const m = ALL & ~(R[ROW[i]] | C[COL[i]] | B[BOX[i]]);
        const n = POP[m];
        if (n < bestN) { best = i; bestN = n; bestM = m; if (n < 2) break; }
      }
      if (best < 0) { count++; return; }
      while (bestM && count < limit) {
        const b = bestM & -bestM;
        bestM ^= b;
        g[best] = DIGIT[b];
        R[ROW[best]] |= b; C[COL[best]] |= b; B[BOX[best]] |= b;
        rec();
        R[ROW[best]] ^= b; C[COL[best]] ^= b; B[BOX[best]] ^= b;
        g[best] = 0;
      }
    })();
    return count;
  }

  function fullGrid(rng) {
    const g = new Uint8Array(81);
    const R = new Uint16Array(9), C = new Uint16Array(9), B = new Uint16Array(9);
    (function rec() {
      let best = -1, bestN = 10, bestM = 0;
      for (let i = 0; i < 81; i++) {
        if (g[i]) continue;
        const m = ALL & ~(R[ROW[i]] | C[COL[i]] | B[BOX[i]]);
        if (POP[m] < bestN) { best = i; bestN = POP[m]; bestM = m; }
      }
      if (best < 0) return true;
      for (const d of rng.shuffle(digits(bestM))) {
        const b = bit(d);
        g[best] = d;
        R[ROW[best]] |= b; C[COL[best]] |= b; B[BOX[best]] |= b;
        if (rec()) return true;
        R[ROW[best]] ^= b; C[COL[best]] ^= b; B[BOX[best]] ^= b;
        g[best] = 0;
      }
      return false;
    })();
    return g;
  }

  /* ---------- human-style solver ---------- */
  function makeState(grid) {
    const st = { v: new Uint8Array(81), k: new Uint16Array(81).fill(ALL), left: 81 };
    for (let i = 0; i < 81; i++) if (grid[i]) place(st, i, grid[i]);
    return st;
  }
  function place(st, c, d) {
    st.v[c] = d;
    st.k[c] = 0;
    st.left--;
    const nb = ~bit(d);
    const p = PEERS[c];
    for (let i = 0; i < 20; i++) st.k[p[i]] &= nb;
  }
  const spots = (st, u, d) => UNITS[u].filter((c) => st.k[c] & bit(d));
  const elimFrom = (st, cells, mask) => {
    const out = [];
    for (const c of cells) if (st.k[c] & mask) out.push({ c, m: st.k[c] & mask });
    return out;
  };

  /* Every technique returns null or
     {tech, tier, place:{c,d}} / {tech, tier, elim:[{c,m}]} plus cells to highlight and text(). */
  function hiddenSingle(st, from, to, tier) {
    for (let u = from; u < to; u++) {
      let once = 0, twice = 0;
      for (const c of UNITS[u]) { twice |= once & st.k[c]; once |= st.k[c]; }
      const only = once & ~twice;
      if (only) {
        const d = DIGIT[only & -only];
        const c = spots(st, u, d)[0];
        const open = UNITS[u].filter((x) => !st.v[x]).length;
        return {
          tech: open === 1 ? "Last empty square" : "Hidden single", tier, place: { c, d }, cells: UNITS[u],
          text: () => open === 1
            ? L("Only one square is empty in {u}, so it must be {d}.", { u: unitName(u), U: cap(unitName(u)), d })
            : L("In {u}, the only square that can still hold a {d} is {c}.", { u: unitName(u), U: cap(unitName(u)), d, c: cellName(c) }),
        };
      }
    }
    return null;
  }
  function nakedSingle(st) {
    for (let c = 0; c < 81; c++)
      if (!st.v[c] && POP[st.k[c]] === 1) {
        const d = DIGIT[st.k[c]];
        return { tech: "Naked single", tier: 2, place: { c, d }, cells: [c],
          text: () => L("Every other digit is ruled out at {c}. Only {d} is left.", { c: cellName(c), C: cap(cellName(c)), d }) };
      }
    return null;
  }
  function lockedCandidates(st) {
    for (let u = 0; u < 27; u++)
      for (let d = 1; d <= 9; d++) {
        const s = spots(st, u, d);
        if (s.length < 2 || s.length > 3) continue;
        const targets = u >= 18
          ? [s.every((c) => ROW[c] === ROW[s[0]]) ? ROW[s[0]] : -1, s.every((c) => COL[c] === COL[s[0]]) ? 9 + COL[s[0]] : -1]
          : [s.every((c) => BOX[c] === BOX[s[0]]) ? 18 + BOX[s[0]] : -1];
        for (const t of targets) {
          if (t < 0) continue;
          const elim = elimFrom(st, UNITS[t].filter((c) => !s.includes(c)), bit(d));
          if (elim.length)
            return { tech: u >= 18 ? "Pointing digits" : "Claiming digits", tier: 3, elim, cells: s,
              text: () => L("In {u}, every possible {d} also sits in {t}. One of them must be the {d}, so {d} can't appear anywhere else in {t}.", { u: unitName(u), U: cap(unitName(u)), t: unitName(t), d }) };
        }
      }
    return null;
  }
  function combos(arr, k, fn) {
    const pick = [];
    return (function rec(i) {
      if (pick.length === k) return fn(pick);
      for (; i <= arr.length - (k - pick.length); i++) {
        pick.push(arr[i]);
        const r = rec(i + 1);
        pick.pop();
        if (r) return r;
      }
      return null;
    })(0);
  }
  const SIZE = { 2: "pair", 3: "triple" };
  function nakedSet(st, k, tier) {
    for (let u = 0; u < 27; u++) {
      const cells = UNITS[u].filter((c) => !st.v[c]);
      if (cells.length <= k) continue;
      const r = combos(cells.filter((c) => POP[st.k[c]] <= k), k, (p) => {
        const m = p.reduce((a, c) => a | st.k[c], 0);
        if (POP[m] !== k) return null;
        const elim = elimFrom(st, cells.filter((c) => !p.includes(c)), m);
        if (!elim.length) return null;
        const hl = p.slice();
        return { tech: "Naked " + SIZE[k], tier, elim, cells: hl,
          text: () => L("In {u}, these {k} squares can only hold {ds}. They use those digits up, so no other square in {u} can have them.", { u: unitName(u), U: cap(unitName(u)), k, ds: list(digits(m)) }) };
      });
      if (r) return r;
    }
    return null;
  }
  function hiddenSet(st, k, tier) {
    for (let u = 0; u < 27; u++) {
      const cells = UNITS[u].filter((c) => !st.v[c]);
      if (cells.length <= k) continue;
      const ds = [];
      for (let d = 1; d <= 9; d++) { const n = spots(st, u, d).length; if (n >= 1 && n <= k) ds.push(d); }
      const r = combos(ds, k, (p) => {
        const m = p.reduce((a, d) => a | bit(d), 0);
        const at = cells.filter((c) => st.k[c] & m);
        if (at.length !== k) return null;
        const elim = elimFrom(st, at, ALL & ~m);
        if (!elim.length) return null;
        const names = p.slice();
        return { tech: "Hidden " + SIZE[k], tier, elim, cells: at,
          text: () => L("In {u}, the digits {ds} only fit in these {k} squares, so those squares can't hold anything else.", { u: unitName(u), U: cap(unitName(u)), k, ds: list(names) }) };
      });
      if (r) return r;
    }
    return null;
  }
  function fish(st, k, tier) {
    for (let d = 1; d <= 9; d++)
      for (const base of [0, 9]) {
        const lines = [];
        for (let i = 0; i < 9; i++) { const s = spots(st, base + i, d); if (s.length >= 2 && s.length <= k) lines.push({ u: base + i, s }); }
        const across = base ? ROW : COL, cover0 = base ? 0 : 9;
        const r = combos(lines, k, (p) => {
          const cover = new Set();
          p.forEach((l) => l.s.forEach((c) => cover.add(across[c])));
          if (cover.size !== k) return null;
          const mine = p.flatMap((l) => l.s);
          const elim = [];
          cover.forEach((i) => elim.push(...elimFrom(st, UNITS[cover0 + i].filter((c) => !mine.includes(c)), bit(d))));
          if (!elim.length) return null;
          const us = p.map((l) => l.u), cs = [...cover].sort().map((i) => cover0 + i);
          return { tech: k === 2 ? "X-Wing" : "Swordfish", tier, elim, cells: mine,
            text: () => L("In {a}, the digit {d} only fits where they cross {b}. Those lines need one {d} each, so {d} can be removed from the rest of {b}.", { a: list(us.map(unitName)), b: list(cs.map(unitName)), d }) };
        });
        if (r) return r;
      }
    return null;
  }
  function wing(st, pivotSize, tier) {
    const bi = [];
    for (let c = 0; c < 81; c++) if (POP[st.k[c]] === 2) bi.push(c);
    for (let p = 0; p < 81; p++) {
      if (POP[st.k[p]] !== pivotSize) continue;
      const near = bi.filter((c) => SEES[p][c]);
      const r = combos(near, 2, ([a, b]) => {
        const shared = st.k[a] & st.k[b];
        if (POP[shared] !== 1) return null;
        if (pivotSize === 2 ? (shared & st.k[p]) || (st.k[a] | st.k[b]) !== (st.k[p] | shared) : (st.k[a] | st.k[b]) !== st.k[p]) return null;
        const seen = PEERS[a].filter((c) => SEES[b][c] && c !== p && (pivotSize === 2 || SEES[p][c]));
        const elim = elimFrom(st, seen, shared);
        if (!elim.length) return null;
        const d = DIGIT[shared];
        return { tech: pivotSize === 2 ? "XY-Wing" : "XYZ-Wing", tier, elim, cells: [p, a, b],
          text: () => L("Whatever goes in {c}, a {d} ends up in one of the highlighted squares. Any square that sees all of the possible {d}s can't be {d}.", { c: cellName(p), d }) };
      });
      if (r) return r;
    }
    return null;
  }
  function colouring(st) {
    for (let d = 1; d <= 9; d++) {
      const link = {};
      for (let u = 0; u < 27; u++) {
        const s = spots(st, u, d);
        if (s.length === 2) { (link[s[0]] = link[s[0]] || []).push(s[1]); (link[s[1]] = link[s[1]] || []).push(s[0]); }
      }
      const col = {};
      for (const start of Object.keys(link).map(Number)) {
        if (col[start] !== undefined) continue;
        const side = [[start], []], q = [start];
        col[start] = 0;
        while (q.length) {
          const c = q.pop();
          for (const n of link[c]) if (col[n] === undefined) { col[n] = 1 - col[c]; side[col[n]].push(n); q.push(n); }
        }
        const both = side[0].concat(side[1]);
        if (both.length < 4) continue;
        for (const s of [0, 1])
          if (side[s].some((a) => side[s].some((b) => SEES[a][b])))
            return { tech: "Colouring", tier: 6, elim: elimFrom(st, side[s], bit(d)), cells: both,
              text: () => L("These squares alternate: if one is {d}, its partner isn't. One alternating group would put two {d}s in the same line or box, so that whole group can't be {d}.", { d }) };
        const elim = [];
        for (let c = 0; c < 81; c++)
          if (st.k[c] & bit(d) && !both.includes(c) && side[0].some((a) => SEES[c][a]) && side[1].some((a) => SEES[c][a])) elim.push({ c, m: bit(d) });
        if (elim.length)
          return { tech: "Colouring", tier: 6, elim, cells: both,
            text: () => L("These squares alternate: exactly one of the two groups is all {d}s. A square that sees both groups can never be {d}.", { d }) };
      }
    }
    return null;
  }
  /* Assume c = d, follow singles only; returns where it breaks, or null. */
  function breaksAt(st, c, d) {
    const t = { v: st.v.slice(), k: st.k.slice(), left: st.left };
    place(t, c, d);
    for (;;) {
      let moved = false;
      for (let i = 0; i < 81; i++) {
        if (t.v[i]) continue;
        if (!t.k[i]) return () => L("{c} with no digit left", { c: cellName(i) });
        if (POP[t.k[i]] === 1) { place(t, i, DIGIT[t.k[i]]); moved = true; }
      }
      for (let u = 0; u < 27; u++) {
        let once = 0, twice = 0, have = 0;
        for (const x of UNITS[u]) { twice |= once & t.k[x]; once |= t.k[x]; if (t.v[x]) have |= bit(t.v[x]); }
        const missing = ALL & ~(once | have);
        if (missing) return () => L("{u} with nowhere to put a {d}", { u: unitName(u), d: DIGIT[missing & -missing] });
        let only = once & ~twice;
        while (only) {
          const b = only & -only;
          only ^= b;
          const at = UNITS[u].find((x) => t.k[x] & b);
          if (at === undefined) return () => L("{u} with nowhere to put a {d}", { u: unitName(u), d: DIGIT[b] });
          place(t, at, DIGIT[b]);
          moved = true;
        }
      }
      if (!moved) return null;
    }
  }
  function forcing(st) {
    const cells = [];
    for (let c = 0; c < 81; c++) if (!st.v[c]) cells.push(c);
    cells.sort((a, b) => POP[st.k[a]] - POP[st.k[b]]);
    for (const c of cells)
      for (const d of digits(st.k[c])) {
        const why = breaksAt(st, c, d);
        if (why) return { tech: "Forcing chain", tier: 7, elim: [{ c, m: bit(d) }], cells: [c],
          text: () => L("What if {c} were {d}? Fill in the singles that follow and you end up at {w}. So it isn't {d}.", { c: cellName(c), d, w: why() }) };
      }
    return null;
  }

  const TECHS = [
    [1, (s) => hiddenSingle(s, 18, 27, 1)],
    [2, (s) => hiddenSingle(s, 0, 18, 2)],
    [2, nakedSingle],
    [3, lockedCandidates],
    [3, (s) => nakedSet(s, 2, 3)],
    [4, (s) => hiddenSet(s, 2, 4)],
    [4, (s) => nakedSet(s, 3, 4)],
    [4, (s) => hiddenSet(s, 3, 4)],
    [5, (s) => fish(s, 2, 5)],
    [5, (s) => wing(s, 2, 5)],
    [6, (s) => fish(s, 3, 6)],
    [6, (s) => wing(s, 3, 6)],
    [6, colouring],
    [7, forcing],
  ];
  function nextStep(st, maxTier) {
    for (const [tier, fn] of TECHS) {
      if (tier > maxTier) return null;
      const s = fn(st);
      if (s) return s;
    }
    return null;
  }
  function applyStep(st, step) {
    if (step.place) place(st, step.place.c, step.place.d);
    else for (const e of step.elim) st.k[e.c] &= ~e.m;
  }
  /* Returns the tier needed, or 0 if techniques up to maxTier can't finish it. */
  function grade(grid, maxTier) {
    const st = makeState(grid);
    let top = 0;
    while (st.left) {
      const s = nextStep(st, maxTier);
      if (!s) return 0;
      if (s.tier > top) top = s.tier;
      applyStep(st, s);
    }
    return top;
  }

  /* ---------- generator ---------- */
  function* generate(seed, level) {
    const rng = SM.rng("sudoku:" + level + ":" + seed);
    const { floor } = LEVELS[level - 1];
    for (let attempt = 1; ; attempt++) {
      const solution = fullGrid(rng);
      const g = solution.slice();
      let givens = 81;
      const order = rng.shuffle([...Array(41).keys()]);
      for (const c of order) {
        const pair = c === 40 ? [40] : [c, 80 - c];
        if (givens - pair.length < floor) continue;
        const keep = pair.map((x) => g[x]);
        pair.forEach((x) => (g[x] = 0));
        /* logic-solvable implies a unique solution; level 7 checks uniqueness directly */
        const ok = level === 7 ? countSolutions(g, 2) === 1 : grade(g, level) > 0;
        if (ok) givens -= pair.length;
        else pair.forEach((x, i) => (g[x] = keep[i]));
        if (givens < 40) yield;
      }
      if (grade(g, 7) === level) return { puzzle: Array.from(g), solution: Array.from(solution), level, seed, givens, attempt };
      yield;
    }
  }

  SM.sudoku = { LEVELS, ROW, COL, BOX, PEERS, SEES, UNITS, POP, bit, digits, countSolutions, makeState, nextStep, applyStep, grade, generate };
})(typeof globalThis !== "undefined" ? globalThis : window);
