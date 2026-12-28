/* Two languages. The English text is the key: SM.L("Hint") finds the Czech in lang-cs.js.
   {name} parts are filled from the second argument. A test fails if a Czech text is missing. */
(function (root) {
  const SM = (root.SM = root.SM || {});
  SM.lang = "en";
  SM.L = function (en, vars) {
    let s = SM.lang === "cs" && SM.CS[en] !== undefined ? SM.CS[en] : en;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] === undefined ? m : typeof vars[k] === "function" ? vars[k]() : vars[k]));
    return s;
  };
  /* Czech has three plural forms: 1, 2 to 4, and the rest */
  SM.plural = (n, forms) => { const f = forms.split("|"); return n + " " + (n === 1 ? f[0] : SM.lang === "cs" && n > 4 ? f[2] : f[1]); };

  if (typeof document === "undefined") return;
  const saved = SM.store.get("lang", null);
  SM.lang = saved === "cs" || saved === "en" ? saved : /^(cs|sk)/i.test(navigator.language) ? "cs" : "en";
  SM.onLang = null;
  const key = (s) => s.replace(/\s+/g, " ").trim();
  function apply() {
    document.documentElement.lang = SM.lang;
    if (!document.documentElement._t) document.documentElement._t = document.title;
    document.title = SM.L(document.documentElement._t);
    SM.$$("[data-t]").forEach((el) => {
      if (el._t === undefined) el._t = key(el.innerHTML);
      el.innerHTML = SM.L(el._t);
    });
    for (const a of ["placeholder", "aria-label"])
      SM.$$("[data-t-" + a + "]").forEach((el) => {
        if (!el["_" + a]) el["_" + a] = el.getAttribute(a);
        el.setAttribute(a, SM.L(el["_" + a]));
      });
    SM.$$("[data-lang]").forEach((b) => { b.textContent = SM.lang === "cs" ? "English" : "Česky"; b.lang = SM.lang === "cs" ? "en" : "cs"; });
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-lang]")) return;
    SM.lang = SM.lang === "cs" ? "en" : "cs";
    SM.store.set("lang", SM.lang);
    apply();
    if (SM.onLang) SM.onLang();
  });
  apply();
})(typeof globalThis !== "undefined" ? globalThis : window);
