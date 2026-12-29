/* Picks the next case so that it doesn't feel like the last ones. Every setting comes up once before any returns,
   and out of a few dozen possible cases it takes the one that shares least with what was played recently. */
(function (root) {
  const SM = (root.SM = root.SM || {});
  /* how much a repeat of each thing is noticed */
  const COST = { motive: 9, tell: 7, exit: 6, scene: 6, found: 6, weapon: 6, victimRole: 5, title: 2, noun: 3, adj: 3, name: 4, time: 4, person: 1.5, job: 1 };
  const KEEP = { motive: 55, tell: 34, exit: 28, scene: 26, found: 28, weapon: 28, victimRole: 28, title: 8, noun: 26, adj: 26, name: 40, time: 24, person: 70, job: 40 };
  function things(code) {
    const { theme, people, story: s } = SM.murder.preview(code), out = [];
    for (const k in COST) {
      if (k === "person") people.forEach((p) => out.push([k, p.first]));
      else if (k === "job") people.forEach((p) => out.push([k, p.role]));
      else if (k === "scene") out.push([k, s.scene < 0 ? theme.id : s.scene]);
      else if (k === "weapon" || k === "victimRole") { const own = theme[k === "weapon" ? "weapons" : "victims"].length; out.push([k, s[k] < own ? theme.id + s[k] : "any" + (s[k] - own)]); }
      else out.push([k, s[k]]);
    }
    return out;
  }
  /* mem is a plain object that the caller stores; theme -1 means any */
  SM.murderFresh = function (level, theme, mem, seed) {
    const T = SM.murderData.THEMES;
    if (theme < 0) {
      if (!mem.bag || !mem.bag.length || mem.places !== T.length) {
        mem.places = T.length;
        mem.bag = SM.rng("bag" + seed()).shuffle(T.map((t) => t.id));
        if (mem.bag[mem.bag.length - 1] === mem.last) mem.bag.reverse();
      }
      theme = Math.max(0, T.findIndex((t) => t.id === mem.bag[mem.bag.length - 1]));
      mem.bag.pop();
    }
    mem.last = T[theme].id;
    mem.seen = mem.seen || {};
    let best = null;
    for (let i = 0; i < 250; i++) {
      const code = SM.murder.makeCode(level, theme, seed()), list = things(code);
      const cost = list.reduce((a, [k, x]) => { const at = (mem.seen[k] || []).indexOf(x); return at < 0 ? a : a + COST[k] * (1 + 3 * (1 - at / KEEP[k])); }, 0);
      if (!best || cost < best.cost) best = { code, list, cost };
      if (!cost) break;
    }
    for (const [k, x] of best.list) mem.seen[k] = [x].concat((mem.seen[k] || []).filter((y) => y !== x)).slice(0, KEEP[k]);
    return best.code;
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
