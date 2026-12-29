// node tests/run-all.js [puzzles per level]   Runs every level of both games side by side.
const { execFile } = require("child_process"), os = require("os"), path = require("path");
const N = +process.argv[2] || 40, jobs = [];
/* slow levels are cut into parts with different seeds, so no single job holds up the rest */
const add = (file, l, parts) => {
  for (let k = 0, from = 0; k < parts; k++) {
    const n = Math.ceil((N - from) / (parts - k));
    if (n > 0) jobs.push([file, n, l, from]);
    from += n;
  }
};
for (let l = 6; l >= 1; l--) add("murder.test.js", l, [1, 1, 1, 2, 4, 10][l - 1]);
for (let l = 7; l >= 1; l--) add("sudoku.test.js", l, [1, 1, 1, 3, 2, 2, 1][l - 1]);
jobs.push(["lang.test.js", "", "", ""], ["fresh.test.js", "", "", ""]);
let failed = 0;
const next = () => {
  const j = jobs.shift();
  if (!j) return;
  execFile(process.execPath, [path.join(__dirname, j[0]), String(j[1]), String(j[2])].concat(j[0][0] === "m" ? ["", String(j[3])] : [String(j[3])]), (err, out) => {
    if (err) failed++;
    console.log(j[0].split(".")[0].padEnd(7) + out.split("\n").filter((x) => x && x !== "all ok" && x[0] !== "{").join("\n") + (err ? "\n" + err.message : ""));
    next();
  });
};
for (let i = 0; i < Math.max(1, Math.min(10, os.cpus().length - 2)); i++) next();
process.on("exit", () => { console.log(failed ? failed + " JOBS FAILED" : "ALL OK"); process.exitCode = failed ? 1 : 0; });
