// node tests/sudoku.test.js [puzzles per level] [level, or 0 for all] [first seed]
require("../js/core.js");
["lang-cs", "i18n", "sudoku-engine"].forEach((f) => require("../js/" + f + ".js"));
const S = globalThis.SM.sudoku;
const N = +process.argv[2] || 40;
let bad = 0;
for (const { id, name } of S.LEVELS.filter((x) => !+process.argv[3] || x.id === +process.argv[3])) {
  const ms = [], givens = [], att = [];
  for (let i = 0; i < N; i++) {
    const t = performance.now();
    const it = S.generate("t" + (i + (+process.argv[4] || 0)), id);
    let r; do r = it.next(); while (!r.done);
    const p = r.value;
    ms.push(performance.now() - t); givens.push(p.givens); att.push(p.attempt);
    const st = S.makeState(p.puzzle);
    while (st.left) {
      const s = S.nextStep(st, 7);
      for (globalThis.SM.lang of ["cs", "en"]) if (/undefined|\{/.test(s.text())) { bad++; console.log("BAD text", s.tech, s.text()); }
      S.applyStep(st, s);
    }
    const ok = S.countSolutions(p.puzzle, 2) === 1 && p.solution.join("") === Array.from(st.v).join("")
      && S.UNITS.every((u) => new Set(u.map((c) => p.solution[c])).size === 9)
      && p.puzzle.every((v, c) => !v || v === p.solution[c]) && S.grade(p.puzzle, 7) === id && (id === 1 || S.grade(p.puzzle, id - 1) === 0);
    if (!ok) { bad++; console.log("BAD", name, i); }
  }
  ms.sort((a, b) => a - b);
  console.log(name.padEnd(11), "median", ms[N >> 1].toFixed(0) + "ms", "max", ms[N - 1].toFixed(0) + "ms", "givens", Math.min(...givens) + "-" + Math.max(...givens), "max attempts", Math.max(...att));
}
console.log(bad ? bad + " FAILED" : "all ok");
process.exitCode = bad ? 1 : 0;
