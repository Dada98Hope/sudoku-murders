/* Shared helpers: seeded randomness, saving, small DOM utilities.
   Plain scripts (no modules, no fetch) so everything runs from a double-clicked file. */
(function (root) {
  const SM = (root.SM = root.SM || {});

  /* ---------- seeded random ---------- */
  SM.rng = function (seed) {
    let h = 1779033703 ^ String(seed).length;
    for (const ch of String(seed)) {
      h = Math.imul(h ^ ch.charCodeAt(0), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    let a = h >>> 0;
    const next = () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = 0; i < 5; i++) next();
    const r = {
      next,
      int: (n) => Math.floor(next() * n),
      chance: (p) => next() < p,
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      shuffle(arr) {
        const out = arr.slice();
        for (let i = out.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [out[i], out[j]] = [out[j], out[i]];
        }
        return out;
      },
    };
    return r;
  };

  const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  SM.randomCode = function (len) {
    let s = "";
    for (let i = 0; i < len; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    return s;
  };

  /* Runs a generator function in slices so the page can keep animating. */
  SM.runSliced = function (iterator, done, fail) {
    let cancelled = false;
    (function tick() {
      if (cancelled) return;
      const until = Date.now() + 24;
      try {
        while (Date.now() < until) {
          const step = iterator.next();
          if (step.done) return done(step.value);
        }
      } catch (err) {
        return fail(err);
      }
      setTimeout(tick, 0);
    })();
    return () => (cancelled = true);
  };

  if (typeof document === "undefined") return;

  /* ---------- saving (quietly does nothing if the browser blocks it) ---------- */
  SM.store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem("sudoku-murders:" + key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem("sudoku-murders:" + key, JSON.stringify(value));
      } catch (e) {}
    },
    del(key) {
      try {
        localStorage.removeItem("sudoku-murders:" + key);
      } catch (e) {}
    },
  };

  SM.recordWin = function (game, level, seconds, id) {
    const all = SM.store.get("stats:" + game, {});
    const s = (all[level] = all[level] || { solved: 0, best: null, ids: [] });
    if (s.ids.includes(id)) return false;
    s.ids = s.ids.concat(id).slice(-200);
    const isBest = s.best === null || seconds < s.best;
    if (isBest) s.best = seconds;
    s.solved++;
    SM.store.set("stats:" + game, all);
    return isBest;
  };

  /* ---------- DOM ---------- */
  SM.$ = (sel, el) => (el || document).querySelector(sel);
  SM.$$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  SM.esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  SM.time = function (sec) {
    sec = Math.floor(sec);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = String(sec % 60).padStart(2, "0");
    return h ? h + ":" + String(m).padStart(2, "0") + ":" + s : m + ":" + s;
  };
  SM.today = function () {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };

  let toastTimer;
  SM.toast = function (msg) {
    let t = SM.$("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  };

  /* ---------- offline copy, when played from a website ---------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});

  /* ---------- light / dark ---------- */
  const applyLook = () => {
    const saved = SM.store.get("look", null);
    const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.look = dark ? "dark" : "light";
  };
  applyLook();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyLook);
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-toggle-look]")) {
      SM.store.set("look", document.documentElement.dataset.look === "dark" ? "light" : "dark");
      applyLook();
    }
    const closer = e.target.closest("[data-close]");
    if (closer) closer.closest("dialog").close();
    if (e.target.tagName === "DIALOG" && !e.target.hasAttribute("data-sticky")) e.target.close();
  });
})(typeof globalThis !== "undefined" ? globalThis : window);
