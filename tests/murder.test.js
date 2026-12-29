// node tests/murder.test.js [cases per level] [level, or 0 for all] [code of a case to print] [first seed] [en or cs]
// Re-solves every case with an independent brute-force search that shares no code with the generator's solver.
["core", "lang-cs", "i18n", "murder-data", "murder-cs", "murder-more", "murder-people", "murder-places", "murder-stories", "murder-engine", "murder-text"].forEach((f) => require("../js/" + f + ".js"));
const { murder: M, murderText: T, murderData: D } = globalThis.SM;
const SM = globalThis.SM;
const N = +process.argv[2] || 40;
let bad = 0;
const fail = (...a) => { bad++; console.log("BAD", ...a); };

for (const t of D.THEMES) for (const r of t.rooms) {
  if (r.name.length > 14) fail("room name too long", t.id, r.name);
  for (const k of r.items) if (!D.OBJECTS[k]) fail("unknown object", t.id, r.name, k);
  if (!r.items.some((k) => D.OBJECTS[k] && !D.OBJECTS[k][2]) || !r.items.some((k) => D.OBJECTS[k] && D.OBJECTS[k][2])) fail("room needs solid and soft objects", t.id, r.name);
}

function holds(cs, q, P) { // plain-English reading of each statement, on a full placement
  const n = cs.n, R = (i) => (i / n) | 0, C = (i) => i % n, a = P[q.p], b = P[q.q], rm = (i) => cs.roomOf[i];
  const touch = (i, j) => Math.abs(R(i) - R(j)) + Math.abs(C(i) - C(j)) === 1;
  const mates = (p) => P.map((_, i) => i).filter((i) => i !== p && rm(P[i]) === rm(P[p]));
  switch (q.t) {
    case "room": return rm(a) === q.room;
    case "roomOr": return [q.room, q.room2].includes(rm(a));
    case "on": return cs.obj[a] === q.obj;
    case "floor": return !cs.obj[a];
    case "beside": return cs.obj.some((o, j) => o === q.obj && touch(a, j) && rm(j) === rm(a));
    case "row": return R(a) === q.k;
    case "col": return C(a) === q.k;
    case "window": return a in cs.windows;
    case "corner": { const same = (r, c) => r >= 0 && c >= 0 && r < n && c < n && rm(r * n + c) === rm(a), r = R(a), c = C(a);
      return !(same(r - 1, c) && same(r + 1, c)) && !(same(r, c - 1) && same(r, c + 1)); }
    case "notRoom": return rm(a) !== q.room && rm(a) !== q.room2;
    case "edge": return [0, n - 1].includes(R(a)) || [0, n - 1].includes(C(a));
    case "clear": return !cs.obj.some((o, j) => o && touch(a, j) && rm(j) === rm(a));
    case "half": return { N: R(a) + 1 <= q.k, S: n - R(a) <= q.k, W: C(a) + 1 <= q.k, E: n - C(a) <= q.k }[q.d];
    case "apart": return rm(a) !== rm(b);
    case "near": return Math.max(Math.abs(R(a) - R(b)), Math.abs(C(a) - C(b))) <= 2;
    case "rowObj": return cs.obj.some((o, j) => o === q.obj && j !== a && R(j) === R(a));
    case "colObj": return cs.obj.some((o, j) => o === q.obj && j !== a && C(j) === C(a));
    case "dir": return { N: R(a) < R(b), S: R(a) > R(b), W: C(a) < C(b), E: C(a) > C(b) }[q.d];
    case "off": return { N: R(b) - R(a), S: R(a) - R(b), W: C(b) - C(a), E: C(a) - C(b) }[q.d] === q.k;
    case "sameRoom": return rm(a) === rm(b);
    case "diag": return Math.abs(R(a) - R(b)) === 1 && Math.abs(C(a) - C(b)) === 1;
    case "count": return mates(q.p).length === q.k;
    case "withAttr": return mates(q.p).some((i) => cs.people[i].traits.includes(q.attr));
    case "roomCount": return P.filter((x) => rm(x) === q.room).length === q.k;
  }
  throw new Error("unknown statement " + q.t);
}
function brute(cs) {
  const n = cs.n, P = new Array(n).fill(0), found = [];
  const one = cs.clues.filter((q) => !["dir", "off", "sameRoom", "diag", "apart", "near", "count", "withAttr", "roomCount"].includes(q.t));
  const two = cs.clues.filter((q) => ["dir", "off", "sameRoom", "diag", "apart", "near"].includes(q.t));
  const all = cs.clues.filter((q) => ["count", "withAttr", "roomCount"].includes(q.t)).concat({ t: "count", p: cs.victim, k: 1 });
  const dom = P.map((_, p) => cs.obj.map((_, i) => i).filter((i) => !cs.blocked[i] && one.filter((q) => q.p === p).every((q) => { P[p] = i; return holds(cs, q, P); })));
  const order = dom.map((_, p) => p).sort((a, b) => dom[a].length - dom[b].length), done = new Set();
  (function rec(d, rows, cols) {
    if (found.length > 1) return;
    if (d === n) { if (all.every((q) => holds(cs, q, P))) found.push(P.slice()); return; }
    const p = order[d];
    done.add(p);
    for (const i of dom[p]) {
      const r = 1 << ((i / n) | 0), c = 1 << i % n;
      if (rows & r || cols & c) continue;
      P[p] = i;
      if (two.every((q) => !((q.p === p && done.has(q.q)) || (q.q === p && done.has(q.p))) || holds(cs, q, P))) rec(d + 1, rows | r, cols | c);
    }
    done.delete(p);
  })(0, 0, 0);
  return found;
}

const kinds = {};
for (const L of M.LEVELS.filter((x) => !+process.argv[3] || x.id === +process.argv[3])) {
  const ms = [], att = [], cl = [], hs = [];
  for (let i = 0; i < N; i++) {
    const at = i + (+process.argv[5] || 0), v = [3, 3, 3, 2, 1][at % 5]; // old codes too
    const code = M.makeCode(L.id, (at * 13 + L.id * 7) % (v === 1 ? D.V1.themes : v === 2 ? D.V2.themes : D.THEMES.length), "T" + (100 + at), v);
    const t = performance.now();
    const it = M.generate(code);
    let r; do r = it.next(); while (!r.done);
    const cs = r.value;
    ms.push(performance.now() - t); att.push(cs.attempt); cl.push(cs.clues.length);
    cs.clues.forEach((q) => (kinds[q.t] = (kinds[q.t] || 0) + 1));
    const f = brute(cs);
    if (f.length !== 1 || f[0].join() !== cs.sol.join()) fail(code, "solutions:", f.length);
    if (cs.clues.some((q) => M.judge(cs, q, cs.sol) !== true)) fail(code, "judge disagrees");
    for (SM.lang of ["cs", "en"]) {
      if (cs.clues.some((q) => /undefined|[{|]/.test(T.clue(cs, q)))) fail(code, SM.lang, "statement text");
      const story = [T.title(cs), T.intro(cs), ...T.ending(cs), ...cs.people.map((_, p) => T.role(cs, p)), ...T.secrets(cs), T.found(cs), T.after(cs),
        ...cs.people.flatMap((_, p) => [T.outfit(cs, p), ...["LEADS", "LINKS", "DOINGS", "GOSSIP", "NERVES", "SECRETS", "CARRY"].concat(v === 3 ? "ODD" : []).map((k) => T.line(cs, k, p))])].join(" ");
      if (/undefined|[{|]|NaN/.test(story)) fail(code, SM.lang, "story text", story);
    }
    const known = new Array(cs.n).fill(-1);
    for (let k = 0; k < cs.n; k++) {
      const h = M.hint(cs, known);
      if (!h || h.cell !== cs.sol[h.person]) { fail(code, "hint", k); break; }
      for (SM.lang of ["cs", "en"]) if (h.steps.some((s) => /undefined|[{|]/.test(T.because(cs, s)))) fail(code, SM.lang, "hint text");
      hs.push(h.steps.length);
      known[h.person] = h.cell;
    }
  }
  ms.sort((a, b) => a - b); hs.sort((a, b) => a - b);
  console.log(L.name.padEnd(16), "median", ms[N >> 1].toFixed(0) + "ms", "max", ms[N - 1].toFixed(0) + "ms", "max tries", Math.max(...att), "statements", Math.min(...cl) + "-" + Math.max(...cl), "hint steps med/max", hs[hs.length >> 1] + "/" + hs[hs.length - 1]);
}
console.log(JSON.stringify(kinds));
if (process.argv[4]) {
  const it = M.generate(process.argv[4]); let r; do r = it.next(); while (!r.done); const cs = r.value;
  SM.lang = process.argv[6] || "en";
  console.log("\n" + T.title(cs) + "\n" + T.intro(cs));
  for (let y = 0; y < cs.n; y++) console.log(cs.roomOf.slice(y * cs.n, y * cs.n + cs.n).map((R, x) => { const i = y * cs.n + x, p = cs.sol.indexOf(i); return (R + (p >= 0 ? cs.people[p].first[0] : ".") + (cs.obj[i] || "").slice(0, 5)).padEnd(8); }).join(""));
  cs.people.forEach((p, i) => console.log(p.first, "(" + (i === cs.victim ? "VICTIM" : T.role(cs, i)) + ")", p.traits.join(), "::", cs.clues.filter((q) => q.p === i).map((q) => T.clue(cs, q)).join(" ")));
  console.log(cs.clues.filter((q) => q.p < 0).map((q) => T.clue(cs, q)).join(" "));
  M.hint(cs, new Array(cs.n).fill(-1)).steps.forEach((s) => console.log(" -", T.because(cs, s)));
  console.log(T.ending(cs).join("\n"));
}
console.log(bad ? bad + " FAILED" : "all ok");
process.exitCode = bad ? 1 : 0;
