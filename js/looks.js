/* Visual themes, shared by both games. The colours come from Poker Noir, except Night Sudoku, which has its own rules at the end of sudoku.css.
   id | name | group | d(ark) or l(ight) | page card line ink soft accent accent-ink bar */
(function (root) {
  const SM = (root.SM = root.SM || {});
  SM.LOOK_GROUPS = { s: "Simple", w: "Worlds", h: "Holidays" };
  SM.LOOKS = `night|Night Sudoku|s|d|000000 131313 62625F FFFFFF B9B9BE 8CC8FF 00182B 000000
noir|Noir|s|d|07080A 121418 2A2D35 F7F7F8 9EA3AE FFFFFF 07080A 23262D
black|Pure Black|s|d|000000 0B0B0D 2A2A2F F2F2F4 A6A6AF F2F2F4 000000 0B0B0D
graphite|Graphite|s|d|161719 1F2124 3A3D43 F1F2F4 AEB2BA FF9F43 1A0F04 282B30
navy|Midnight Blue|s|d|070B16 0F172A 293654 F0F4FC A3B1CC 8FB8FF 071022 142140
espresso|Espresso|s|d|110C09 1D1511 43332A F8F1E9 C1AE9E E8C9A0 1D120A 33241B
pine|Pine|s|d|080E0B 111B16 2E4237 EFF6F0 A5B9AB A8D5B0 07140B 182A21
paper|Morning Paper|s|l|EFEBE1 F9F6EE CFC8B8 1C1B19 5A564D 1C1B19 F9F6EE E2DCCC
light-pastel|Light Pastel|s|l|F6F2EB FFFFFF DED6CA 2C2E35 62656F 3F4756 FFFFFF D5E6DC
dark-pastel|Dark Pastel|s|d|16141F 201D2D 3E3854 F3EFFA B0A9C7 D7C4F8 181522 2B4249
contrast|High Contrast|s|d|000000 000000 FFFFFF FFFFFF E5E5E5 FFE600 000000 050505
casino|Casino|w|d|09110D 121D17 2B4235 F8F5EC A6B8AD E6C167 12100B 1D6E48
prague|Old Prague|w|d|101215 1B1D21 40434A F7F3EB B4B2AC FFC468 211503 2A4E45
velvet|Velvet Room|w|d|12060A 1E0B12 4A2230 FBF1EA CBA9A6 E2B26A 1A0A0A 7A1E33
retro|Retro CRT|w|d|08120E 0D1F18 1F6B45 E6FFEE 88E6B8 FFCC33 08120E 0E5C45
ocean|Ocean|w|d|030E17 08202F 1D475F EFFAFD 96BCCB 6FE3E1 032028 0F5673
neon|Neon City|w|d|0A0318 160830 442079 FAF0FF BFA3E6 FF4FD8 1A0024 33127A
cabin|Log Cabin|w|d|120B06 1F140C 4B3320 FBF1E3 C8AE92 FFB05C 1E0F04 4C5B35
winter|Winter|w|l|E6EEF6 FFFFFF C7D5E3 1B2B3D 53677C 1F5C99 FFFFFF C3DBEE
monaco|Monaco|w|l|F4EEE2 FFFDF8 DACDB2 14233F 5A6276 14284F FFF6E0 F0E3C6
sakura|Cherry Garden|w|l|FBF0F2 FFFBFC EBCFD7 3A2230 765867 A83A62 FFFFFF DCE8CF
space|Deep Space|w|d|04050F 0C1024 2A3462 F1F4FF A3AFD8 9DB4FF 070B22 2B2A6B
jungle|Jungle|w|d|04110B 0B1E14 234D35 F2FBEA A3C4A9 C3E86B 0E1A04 104B34
saloon|Wild West|w|d|170D07 26170E 583A25 FCEFDC D0AE8D F0A957 231004 692C20
royal|Royal Palace|w|d|0D0718 180F2A 41306A FBF6FF B9A9D6 ECC86E 1A1030 3D1C70
candy|Candy Shop|w|l|FFF1F7 FFFFFF F6C9DD 42204A 7B5682 7A3FB5 FFFFFF CDF1E8
aurora|Northern Lights|w|d|03101A 091D2A 21495B EFFCF8 9CC3C4 7CF5BE 03201A 155A66
halloween|Halloween|h|d|0E0713 1A0F23 472C5C FFF3E4 C4ACCF FF8A24 1C0B00 4A2468
christmas|Christmas|h|d|08120D 10201A 2F4D40 FBF6EA B4C7BB F2C14E 1B1204 155036
newyear|New Year's Eve|h|d|06060E 11112A 33335F FBF8EE B2B1D2 FFD76A 191204 20214E
lunar|Chinese New Year|h|d|170305 25080B 5E1D20 FFF6E4 E2B9A0 FFD066 2B0A04 8A1119
valentine|Valentine's Day|h|d|17060E 240B17 5B2540 FFF3F6 DEB1C1 FF9DB8 33061A 75193F
stpatrick|St Patrick's Day|h|d|05110A 0C2014 275239 F6FBEF B9D8BF FFC94D 1C1302 17643A
easter|Easter|h|l|F7F4E6 FFFFFF DCD6BC 2E2440 5E5470 6F45A6 FFFFFF D6ECC9
muertos|Day of the Dead|h|d|0F0718 1C0F2B 4C2F68 FFF5E8 CDB3DC FF9A2E 230F02 43205F`.split("\n").map((l) => {
    const [id, name, group, tone, c] = l.split("|"), [page, card, line, ink, soft, accent, on, bar] = c.split(" ").map((x) => "#" + x);
    return { id, name, group, dark: tone === "d", page, card, line, ink, soft, accent, on, bar };
  });
  if (typeof document === "undefined") return;

  const el = document.documentElement, meta = document.querySelector('meta[name="theme-color"]'), plain = meta.content, system = matchMedia("(prefers-color-scheme: dark)");
  const NAMES = ["page", "card", "line", "ink", "soft", "brand", "brand-text", "on-brand", "bar", "bar-ink", "tint", "hl", "wall"];
  function apply() {
    const want = SM.store.get("look", null), k = SM.LOOKS.find((x) => x.id === want);
    el.dataset.look = (k ? k.dark : want ? want === "dark" : system.matches) ? "dark" : "light";
    if (k) {
      el.dataset.skin = k.id;
      const mix = (a, n) => `color-mix(in srgb, ${a} ${n}%, ${k.card})`;
      const v = [k.page, k.card, k.line, k.ink, k.soft, k.accent, k.accent, k.on, k.bar, k.ink, mix(k.accent, 18), mix(k.accent, 36), k.ink];
      NAMES.forEach((n, i) => el.style.setProperty("--" + n, v[i]));
    } else {
      delete el.dataset.skin;
      NAMES.forEach((n) => el.style.removeProperty("--" + n));
    }
    meta.content = k ? k.bar : plain;
  }
  apply();
  system.addEventListener("change", apply);

  function open() {
    let d = document.getElementById("lookdlg");
    if (!d) { d = document.createElement("dialog"); d.id = "lookdlg"; document.body.appendChild(d); }
    const L = SM.L, now = SM.store.get("look", null) || "auto";
    const item = (id, name, a, b, c) => `<button data-look-id="${id}" aria-pressed="${id === now}"><i style="background:linear-gradient(120deg, ${a} 0 40%, ${b} 40% 72%, ${c} 72%)"></i>${name}</button>`;
    d.innerHTML = `<div class="dlg"><h2>${L("Choose a look")}</h2><div class="looks">${item("auto", L("Same as my device"), "#eef1ec", "#17694a", "#101714")}${item("light", L("Classic light"), "#eef1ec", "#17694a", "#1c5486")}${item("dark", L("Classic dark"), "#101714", "#1f7a57", "#2a699f")}</div>` +
      Object.keys(SM.LOOK_GROUPS).map((g) => `<h3>${L(SM.LOOK_GROUPS[g])}</h3><div class="looks">${SM.LOOKS.filter((k) => k.group === g).map((k) => item(k.id, L(k.name), k.page, k.bar, k.accent)).join("")}</div>`).join("") +
      `<div class="row"><button class="btn main" data-close>${L("Done")}</button></div></div>`;
    if (!d.open) d.showModal();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-look-id]");
    if (b) {
      SM.store.set("look", b.dataset.lookId === "auto" ? null : b.dataset.lookId);
      apply();
      if (SM.onLook) SM.onLook();
      SM.$$("[data-look-id]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    } else if (e.target.closest("[data-pick-look]")) open();
  });
})(typeof globalThis !== "undefined" ? globalThis : window);
