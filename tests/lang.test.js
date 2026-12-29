// node tests/lang.test.js   Every English text needs a Czech one, and the Czech lists must match the English.
const fs = require("fs"), path = require("path"), read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
["core", "looks", "lang-cs", "i18n", "murder-data", "murder-cs", "murder-more", "murder-people", "murder-places", "murder-stories", "murder-engine", "murder-text", "sudoku-engine", "news"].forEach((f) => require("../js/" + f + ".js"));
const SM = globalThis.SM, D = SM.murderData, C = SM.murderCs, need = new Set();
let bad = 0;
const fail = (...a) => { bad++; console.log("BAD", ...a); };
if (SM.VERSION !== require("../package.json").version) fail("js/news.js and package.json have different versions");
for (const f of ["index.html", "sudoku.html", "murder.html"]) {
  const s = read(f);
  for (const m of s.matchAll(/<(\w+)[^>]*? data-t>([\s\S]*?)<\/\1>/g)) need.add(m[2].replace(/\s+/g, " ").trim());
  for (const m of s.matchAll(/data-t-[a-z-]+ [a-z-]+="([^"]*)"/g)) need.add(m[1]);
  need.add(s.match(/<title>(.*?)<\/title>/)[1].replace("&amp;", "&"));
  for (const m of s.matchAll(/, "([^"]+: \{n\})"\]/g)) need.add(m[1]);
}
for (const f of fs.readdirSync(path.join(__dirname, "../js")).filter((f) => f !== "i18n.js")) {
  const s = read("js/" + f);
  for (const m of s.matchAll(/\bL\((?:[^"()]*\? )?"((?:[^"\\]|\\.)*)"(?: : "([^"]*)")?/g)) { need.add(m[1]); if (m[2]) need.add(m[2]); }
}
SM.LOOKS.forEach((k) => need.add(k.name));
Object.values(SM.LOOK_GROUPS).forEach((x) => need.add(x));
SM.sudoku.LEVELS.forEach((l) => need.add(l.name).add(l.needs));
SM.murder.LEVELS.forEach((l) => need.add(l.name).add(l.note));
["Last empty square", "Hidden single", "Naked single", "Pointing digits", "Claiming digits", "Naked pair", "Naked triple", "Hidden pair", "Hidden triple", "X-Wing", "Swordfish", "XY-Wing", "XYZ-Wing", "Colouring", "Forcing chain",
  "woman", "man", "glasses", "hat", "beard", "red hair", "blond hair", "grey hair", "bow tie", "scarf", "necklace", "tie", "round glasses", "square glasses", "tinted glasses", "Today's puzzle", "Today's case"].forEach((x) => need.add(x));
for (const k of need) if (SM.CS[k] === undefined) fail("no Czech for:", k);
for (const k in SM.CS) {
  if (!need.has(k)) fail("Czech text nobody uses:", k);
  const known = new Set((k.match(/\{\w+\}/g) || []).concat(k.includes("{u}") ? "{U}" : [], k.includes("{c}") ? "{C}" : [], k.includes("nowhere near") ? "{was}" : []));
  for (const v of SM.CS[k].match(/\{\w+\}/g) || []) if (!known.has(v)) fail("unknown slot", v, "in", k);
}
for (const k in D.OBJECTS) { const n = (C.OBJECTS[k] || "").split("|").length; if (n !== (D.OBJECTS[k][2] ? 4 : 2)) fail("object", k); }
for (const t of D.THEMES) {
  const c = C.THEMES[t.id];
  if (!c) { fail("theme", t.id); continue; }
  for (const k of ["rooms", "jobs", "weapons", "victims", "place"]) if (c[k].length !== t[k].length) fail(t.id, k, c[k].length, "instead of", t[k].length);
  for (const r of c.rooms) if (r.split("|").length !== 2 || r.split("|")[0].length > 15) fail(t.id, "room", r);
  if (new Set(c.rooms.map((r) => r.split("|")[0])).size !== c.rooms.length || new Set(c.rooms.map((r) => r.split("|")[1])).size !== c.rooms.length) fail(t.id, "two rooms share a name");
}
/* every list that exists in English, with the same length, no repeats, and the same people in each line */
let lines = 0;
for (const k in D) {
  if (!Array.isArray(D[k]) || k === "THEMES") continue;
  lines += D[k].length;
  if (!C[k] || C[k].length !== D[k].length) { fail(k, C[k] && C[k].length, "instead of", D[k].length); continue; }
  if (new Set(D[k]).size !== D[k].length || new Set(C[k]).size !== C[k].length) fail(k, "has the same line twice");
  D[k].forEach((en, i) => {
    if (!en || !C[k][i]) return fail(k, i, "is empty");
    for (const s of [en, C[k][i]]) {
      const rest = s.replace(/\{[KVIOSPANa]\}/g, "").replace(/\{[kv](he|his|him)\}/g, "").replace(/\{[kvmsop]:[^{}|]*\|[^{}|]*\}/g, "");
      if (/[{}]/.test(rest)) fail(k, "bad slot in:", s);
      if (k === "MOTIVES" && !(s.includes("{K}") && s.includes("{V}")) && !/obě|spolu|jeden|They|V\}|K\}/i.test(s)) fail(k, "names nobody:", s);
    }
  });
}
for (const k in D.NAMES) if (new Set(D.NAMES[k]).size !== D.NAMES[k].length) fail("NAMES", k, "has a repeat");
/* version 1 codes must open exactly the case they always did */
const crypto = require("crypto"), T = SM.murderText;
const OLD = { "1A-GOLD1": "d12b811427992835", "2F-GOLD2": "8528c5b1f491c0ae", "3K-GOLD3": "2279c6bc6a3068db", "4T-GOLD4": "cfda43ae73cf6e24", "5B-AHOJ": "1bbfcf878fd96645", "1Q-GOLD5": "cbcf605f6efabd27", "2M-GOLD6": "2cc24cfe01d2752a", "3C-GOLD7": "30e8ad9bc2582211" };
for (const code in OLD) {
  const it = SM.murder.generate(code); let r; do r = it.next(); while (!r.done); const s = r.value;
  const now = crypto.createHash("sha1").update(JSON.stringify([s.sol, s.people, s.clues, s.story, s.obj, T.title(s), T.intro(s), T.ending(s)])).digest("hex").slice(0, 16);
  if (now !== OLD[code] || s.code !== code) fail("old code opens a different case:", code);
}
/* the same for version 2 (1.2 to 1.5), down to the last answer */
const OLD2 = {"1AA-GOLD0":"8a6de2606c5c02e1","4AD-GOLD3":"1409c285af454a6c","2AG-GOLD6":"919181ab0eeaec70","5AJ-GOLD9":"58a08fbfb1da7cfb","3AM-GOLD12":"5f183e1a9937f3ee","1AP-GOLD15":"f8e33bd7be900e00","4AS-GOLD18":"1306ce9dd16ce98c","2AV-GOLD21":"d185f6ee5afb48d6","5AY-GOLD24":"957fe0d9064ae9a8","3BB-GOLD27":"d89e8fa77b063e1a","1BE-GOLD30":"92d8f28f032fdef1","4BH-GOLD33":"4087f19637c2a61d","2BK-GOLD36":"2e768f9e9cf4fdb7","5BN-GOLD39":"bbe5bcf61ccf9f44"};
for (const code in OLD2) {
  const it = SM.murder.generate(code), words = []; let r; do r = it.next(); while (!r.done); const s = r.value;
  for (SM.lang of ["en", "cs"]) { words.push(T.title(s), T.intro(s), T.ending(s), T.secrets(s)); s.people.forEach((_, p) => ["LEADS", "LINKS", "DOINGS", "GOSSIP", "NERVES", "CARRY"].forEach((k) => words.push(T.line(s, k, p)))); }
  SM.lang = "en";
  if (crypto.createHash("sha1").update(JSON.stringify([s.sol, s.people, s.clues, s.story, s.obj, words])).digest("hex").slice(0, 16) !== OLD2[code]) fail("version 2 code opens a different case:", code);
}
for (const [a, b] of [["3EFK7QX2", "3EF-K7QX2"], ["3HG-K7QX2", "3HG-K7QX2"], ["3HH-K7QX2", null], ["3DZ-K7QX2", null], ["3AFK7QX2", "3AF-K7QX2"], ["3FK7QX2", "3F-K7QX2"], ["3bp-k7qx2", "3BP-K7QX2"], ["3BQ-K7QX2", null], ["3Z-K7QX2", null], ["7A-K7QX2", null]]) {
  const p = SM.murder.parseCode(a), got = p && SM.murder.makeCode(p.level, p.theme, p.seed, p.v);
  if (got !== b) fail("code", a, "reads as", got);
}
console.log("texts     " + need.size + " interface texts, " + D.THEMES.length + " themes, " + lines + " story lines" + (bad ? ", " + bad + " FAILED" : ""));
process.exitCode = bad ? 1 : 0;
