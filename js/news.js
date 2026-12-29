/* The version shown on the start page and what changed in each one, newest first.
   A test checks that the first entry matches package.json. */
(function (root) {
  const SM = (root.SM = root.SM || {}), L = (x) => SM.L(x);
  SM.NEWS = [
    ["1.6.0", () => [
      L("43 new settings for murders, 85 in all, and a box to search them."),
      L("Hundreds of new motives, clues, confessions, secrets and answers."),
      L("One more question for every suspect, and what happened after the arrest."),
      L("Murders have a score, and the best one is saved at every rank."),
    ]],
    ["1.5.0", () => [L("Sudoku remembers your best score at every difficulty.")]],
    ["1.4.0", () => [L("The version number and this list of news are on the start page.")]],
    ["1.3.0", () => [
      L("New look: Night Sudoku, black with light blue digits."),
      L("Sudoku has a score, a mistake counter and a pause button."),
      L("Lightning switch: pick a digit, then tap every square where it belongs."),
      L("Both games fit phones better: bigger digits, icon tools and a tidy menu."),
    ]],
    ["1.2.0", () => [
      L("22 new settings for murders, and suspects you can question."),
      L("New people, clothes and stories, and cases don't repeat so soon."),
      L("34 colour themes for both games."),
    ]],
    ["1.1.0", () => [L("The game can go on your home screen, with its own icon."), L("A new layout made for phones.")]],
    ["1.0.0", () => [L("Endless Sudoku in seven difficulties and endless murder cases, in English and Czech.")]],
  ];
  SM.VERSION = SM.NEWS[0][0];
  if (typeof document === "undefined") return;

  /* the dot appears only for someone who has played an older version */
  SM.showVersion = function () {
    const b = SM.$("#version"), seen = SM.store.get("seen", null);
    const played = ["stats:sudoku", "stats:murder", "sudoku:game", "murder:game"].some((k) => SM.store.get(k, null));
    b.textContent = SM.L("Version {v}: what's new", { v: SM.VERSION });
    b.classList.toggle("fresh", played && seen !== SM.VERSION);
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#version")) return;
    SM.$("#news").innerHTML = `<h2>${L("What's new")}</h2>` + SM.NEWS.map(([v, list]) => `<h3>${v}</h3><ul>${list().map((x) => `<li>${x}</li>`).join("")}</ul>`).join("") + `<div class="row"><button class="btn main" data-close>${L("Close")}</button></div>`;
    SM.$("#newsdlg").showModal();
    SM.store.set("seen", SM.VERSION);
    SM.showVersion();
  });
})(typeof globalThis !== "undefined" ? globalThis : window);
