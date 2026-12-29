// node tests/fresh.test.js   Plays through a long run of cases and measures what comes back too soon; also checks every look is readable.
["core", "looks", "lang-cs", "i18n", "murder-data", "murder-cs", "murder-more", "murder-people", "murder-places", "murder-stories", "murder-engine", "murder-text", "murder-fresh"].forEach((f) => require("../js/" + f + ".js"));
const SM = globalThis.SM, D = SM.murderData, mem = {}, r = SM.rng("fresh test"), gap = {}, last = {}, repeats = {};
let bad = 0, slow = 0;
const fail = (...a) => { bad++; console.log("BAD", ...a); };
const seed = () => Array.from({ length: 5 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[r.int(31)]).join(""), RUN = 2 * D.THEMES.length, themes = [];
for (let i = 0; i < RUN; i++) {
  const t0 = performance.now(), code = SM.murderFresh(1 + (i % 6), -1, mem, seed); slow = Math.max(slow, performance.now() - t0);
  const v = SM.murder.preview(code), s = v.story;
  themes.push(v.theme.id);
  for (const k of ["motive", "tell", "exit", "found", "time", "name"]) {
    const id = k + s[k];
    if (last[id] !== undefined) { gap[k] = Math.min(gap[k] || 1e9, i - last[id]); repeats[k] = (repeats[k] || 0) + 1; }
    last[id] = i;
  }
}
const all = D.THEMES.length;
for (let i = 0; i + all <= RUN; i += all) if (new Set(themes.slice(i, i + all)).size !== all) fail("a place came back before all had been used");
if (themes.some((t, i) => i && t === themes[i - 1])) fail("same place twice in a row");
for (const [k, min] of [["motive", 40], ["tell", 20], ["exit", 14], ["found", 14]]) if (gap[k] < min) fail(k, "came back after only", gap[k], "cases");
/* contrast of the text colours of each look */
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
for (const k of SM.LOOKS) for (const [a, b] of [["ink", "page"], ["ink", "card"], ["ink", "bar"], ["soft", "page"], ["soft", "card"], ["accent", "card"], ["on", "accent"]])
  if (ratio(k[a], k[b]) < 4.5) fail("look", k.id, a, "on", b, ratio(k[a], k[b]).toFixed(2));
console.log("fresh     " + RUN + " cases in a row; soonest repeat: " + Object.keys(gap).map((k) => k + " " + gap[k]).join(", ") + "; " + SM.LOOKS.length + " looks; slowest pick " + slow.toFixed(0) + "ms" + (bad ? ", " + bad + " FAILED" : ""));
process.exitCode = bad ? 1 : 0;
