/* Turns the engine's facts into words, in English and Czech: statements, hint explanations, the story. */
(function (root) {
  const SM = (root.SM = root.SM || {});
  const D = () => SM.murderData, C = () => SM.murderCs;
  const cs_ = () => SM.lang === "cs";
  const NUM = ["no", "one", "two", "three", "four", "five", "six"];
  const DIR = { N: "north", S: "south", W: "west", E: "east" };
  const list = (a, w) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " " + (w || SM.L("and")) + " " + a[a.length - 1]);
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const col = (c) => String.fromCharCode(65 + c);
  const cell = (cs, i) => col(i % cs.n) + (((i / cs.n) | 0) + 1);
  const lines = (k, d) => (d === "N" || d === "S" ? "row" : "column") + (k === 1 ? "" : "s");
  const gen = (g, s) => { const p = s.split("|"); return p[g === "f" && p.length > 1 ? 1 : 0]; };

  /* ---------- names of things ---------- */
  const themeCs = (t) => C().THEMES[t.id];
  const roomCs = (cs, R) => { const t = D().THEMES.find((x) => x.id === cs.theme.id); return themeCs(t).rooms[t.rooms.findIndex((r) => r.name === cs.rooms[R].name)].split("|"); };
  const themeName = (t) => (cs_() ? themeCs(t).name : t.name);
  const roomName = (cs, R) => (cs_() ? roomCs(cs, R)[0] : cs.rooms[R].name);
  /* "in the Library" / "v knihovně" */
  const inRoom = (cs, R) => (cs_() ? roomCs(cs, R)[1] : "in the " + cs.rooms[R].name);
  const objName = (k) => (cs_() ? C().OBJECTS[k].split("|")[0] : D().OBJECTS[k][1]);
  const nextToWindow = (cs) => (cs_() ? "hned u " + themeCs(cs.theme).window[1] : "next to " + cs.theme.window);
  const role = (cs, p) => { const P = cs.people[p]; return cs_() ? gen(P.g, themeCs(cs.theme).jobs[cs.theme.jobs.indexOf(P.role)]) : P.role; };

  /* ---------- statements: everyone but the victim speaks for themselves ---------- */
  function clueEn(cs, q) {
    const me = q.p === cs.victim ? "The body was" : "I was", o = q.obj && D().OBJECTS[q.obj], other = q.q >= 0 ? cs.people[q.q].first : "";
    switch (q.t) {
      case "room": return `${me} ${inRoom(cs, q.room)}.`;
      case "roomOr": return `${me} in either the ${cs.rooms[q.room].name} or the ${cs.rooms[q.room2].name}.`;
      case "on": return q.p === cs.victim ? "The body was found " + o[2].replace(/^(sitting|standing|lying|riding) ?/, (m, v) => (v === "riding" ? "on " : "")) + "." : `${me} ${o[2]}.`;
      case "beside": return `${me} beside ${o[1]}.`;
      case "row": return `${me} in row ${q.k + 1}.`;
      case "col": return `${me} in column ${col(q.k)}.`;
      case "window": return `${me} ${nextToWindow(cs)}.`;
      case "corner": return `${me} in a corner of a room.`;
      case "floor": return `${me} on bare floor, on nothing at all.`;
      case "rowObj": return `${me} in the same row as ${o[1]}.`;
      case "colObj": return `${me} in the same column as ${o[1]}.`;
      case "dir": return `I was somewhere further ${DIR[q.d]} than ${other}.`;
      case "off": return `I was exactly ${NUM[q.k]} ${lines(q.k, q.d)} ${DIR[q.d]} of ${other}.`;
      case "sameRoom": return `I was in the same room as ${other}.`;
      case "diag": return `I was diagonally next to ${other}.`;
      case "count": return q.p === cs.victim ? "The victim was alone with the murderer." : q.k === 0 ? "I was alone in the room." : `There ${q.k === 1 ? "was" : "were"} exactly ${NUM[q.k]} other ${q.k === 1 ? "person" : "people"} in the room with me.`;
      case "withAttr": return `I was in a room with ${SM.murder.TRAITS[q.attr]}.`;
      case "roomCount": return q.k === 0 ? `Nobody was ${inRoom(cs, q.room)}.` : `Exactly ${NUM[q.k]} people were ${inRoom(cs, q.room)}.`;
    }
    return "";
  }

  const FURTHER = { N: "severněji", S: "jižněji", W: "západněji", E: "východněji" };
  const HOW_MANY = ["", "jeden", "dva", "tři", "čtyři", "pět", "šest", "sedm", "osm"];
  const WITH = { woman: "nějakou ženou", man: "nějakým mužem", glasses: "někým, kdo měl brýle", hat: "někým, kdo měl klobouk nebo čepici", beard: "někým, kdo měl vousy", red: "někým, kdo měl zrzavé vlasy" };
  const SAT = { s: "seděl|seděla", l: "ležel|ležela", t: "stál|stála" };
  function clueCs(cs, q) {
    const body = q.p === cs.victim, g = q.p >= 0 ? cs.people[q.p].g : "m";
    const me = body ? "Tělo bylo" : gen(g, "Byl jsem|Byla jsem"), other = q.q >= 0 ? cs.people[q.q].first : "";
    const o = q.obj ? C().OBJECTS[q.obj].split("|") : [];
    const people = (k, more) => (k === 1 ? `byl přesně jeden ${more ? "další " : ""}člověk` : k < 5 ? `byli přesně ${HOW_MANY[k]} ${more ? "další " : ""}lidé` : `bylo přesně ${HOW_MANY[k]} ${more ? "dalších " : ""}lidí`);
    switch (q.t) {
      case "room": return `${me} ${inRoom(cs, q.room)}.`;
      case "roomOr": return `${me} buď ${inRoom(cs, q.room)}, nebo ${inRoom(cs, q.room2)}.`;
      case "on": return body ? `Tělo se našlo ${o[2]}.` : `${cap(gen(g, SAT[o[3]]))} jsem ${o[2]}.`;
      case "beside": return `${me} vedle ${o[1]}.`;
      case "row": return `${me} v řádku ${q.k + 1}.`;
      case "col": return `${me} ve sloupci ${col(q.k)}.`;
      case "window": return `${me} ${nextToWindow(cs)}.`;
      case "corner": return `${me} v rohu místnosti.`;
      case "floor": return `${me} na holé podlaze, kde nic nebylo.`;
      case "rowObj": return `${me} ve stejném řádku jako ${o[0]}.`;
      case "colObj": return `${me} ve stejném sloupci jako ${o[0]}.`;
      case "dir": return `${me} někde ${FURTHER[q.d]} než ${other}.`;
      case "off": return `${me} přesně o ${HOW_MANY[q.k]} ${"NS".includes(q.d) ? (q.k === 1 ? "řádek" : "řádky") : q.k === 1 ? "sloupec" : "sloupce"} ${FURTHER[q.d]} než ${other}.`;
      case "sameRoom": return `${me} ve stejné místnosti jako ${other}.`;
      case "diag": return `Hned vedle mě, ale šikmo, ${gen(cs.people[q.q].g, "byl|byla")} ${other}.`;
      case "count": return body ? "Oběť byla s vrahem o samotě." : q.k === 0 ? gen(g, "Byl jsem v místnosti sám.|Byla jsem v místnosti sama.") : `V místnosti se mnou ${people(q.k, true)}.`;
      case "withAttr": return `${me} v místnosti s ${WITH[q.attr]}.`;
      case "roomCount": return q.k === 0 ? `${cap(inRoom(cs, q.room))} nikdo nebyl.` : `${cap(inRoom(cs, q.room))} ${people(q.k)}.`;
    }
    return "";
  }
  const clue = (cs, q) => (cs_() ? clueCs : clueEn)(cs, q);

  /* ---------- hint explanations ---------- */
  function stepFacts(cs, s) {
    const w = s.why, left = [], ls = [];
    s.after.forEach((m, r) => { for (let c = 0; c < cs.n; c++) if (m & (1 << c)) left.push(cell(cs, r * cs.n + c)); });
    if (w.k === "group") for (let i = 0; i < cs.n; i++) if (w.lines & (1 << i)) ls.push(w.isRow ? i + 1 : col(i));
    return { w, left, ls, who: cs.people[s.p].first, g: cs.people[s.p].g, nm: (i) => cs.people[i].first };
  }
  function becauseEn(cs, s) {
    const { w, left, ls, who, nm } = stepFacts(cs, s);
    const tail = left.length === 1 ? ` Only ${left[0]} is left for ${who}.` : left.length <= 4 ? ` That leaves ${who} with ${list(left, "or")}.` : "";
    let t = "";
    if (w.k === "clue") t = (w.q.p === cs.victim ? `The evidence says: “${clue(cs, w.q)}”` : `${nm(w.q.p)} said: “${clue(cs, w.q)}”`) + (w.q.p !== s.p ? ` That limits ${who} too.` : "");
    else if (w.k === "taken") t = `${nm(w.by)} is at ${cell(cs, w.cell)}, so that row and column are closed to ${who}.`;
    else if (w.k === "onlyLine") t = `Somebody has to be in ${w.row !== undefined ? "row " + (w.row + 1) : "column " + col(w.col)}, and only ${who} still can be.`;
    else if (w.k === "group") t = ls.length > 1
      ? `${list(w.who.map(nm))} must fill ${w.isRow ? "rows" : "columns"} ${list(ls)} between them, so ${who} can't be there.`
      : `Wherever ${nm(w.who[0])} is, it is in ${w.isRow ? "row" : "column"} ${ls[0]}, so ${who} can't be there.`;
    else if (w.k === "crowd") t = `Some squares would leave ${nm(w.who)} with nowhere to go, so ${who} can't be on them.`;
    else if (w.k === "whatIf") t = `Suppose ${who} were at ${cell(cs, w.cell)}. Follow it through and ${w.stuck >= 0 ? nm(w.stuck) + " has nowhere left to be" : "the head count breaks"}, so ${cell(cs, w.cell)} is out.`;
    else if (w.k === "company") {
      const by = w.q.rule ? "The rule says" : w.q.p < 0 ? "The detective's notes say" : nm(w.q.p) + " said";
      t = `${by}: “${clue(cs, w.q)}” `;
      if (w.w === "no") t += `That can't work ${list(w.Rs.map((R) => inRoom(cs, R)), "or")}, so ${who} wasn't there.`;
      else if (w.w === "full" && w.q.t === "roomCount" && !w.q.k) t += `So ${who} wasn't there either.`;
      else if (w.w === "full") t += `Everyone who can be ${inRoom(cs, w.R)} is already accounted for, so ${who} was somewhere else.`;
      else t += `Only ${who} can still make that true, so ${who} was ${inRoom(cs, w.R)}.`;
    }
    return t + tail;
  }
  function becauseCs(cs, s) {
    const { w, left, ls, who, g, nm } = stepFacts(cs, s);
    const was = gen(g, "byl|byla"), wasnt = gen(g, "nebyl|nebyla");
    const tail = left.length === 1 ? ` ${who}: zbývá jen ${left[0]}.` : left.length <= 4 ? ` ${who}: zbývá ${list(left, "nebo")}.` : "";
    let t = "";
    if (w.k === "clue") t = (w.q.p === cs.victim ? `Podle stop: „${clue(cs, w.q)}“` : `${nm(w.q.p)} říká: „${clue(cs, w.q)}“`) + (w.q.p !== s.p ? ` To omezuje i to, kde ${was} ${who}.` : "");
    else if (w.k === "taken") t = `${nm(w.by)} je na ${cell(cs, w.cell)}, takže ${who} nemůže být ve stejném řádku ani sloupci.`;
    else if (w.k === "onlyLine") t = `${w.row !== undefined ? "V řádku " + (w.row + 1) : "Ve sloupci " + col(w.col)} někdo být musí a může to být už jen ${who}.`;
    else if (w.k === "group") t = ls.length > 1
      ? `${list(w.who.map(nm))} společně obsadí ${w.isRow ? "řádky" : "sloupce"} ${list(ls)}, takže ${who} tam být nemůže.`
      : `Ať je ${nm(w.who[0])} kdekoli, vždycky je to ${w.isRow ? "v řádku" : "ve sloupci"} ${ls[0]}, takže ${who} tam být nemůže.`;
    else if (w.k === "crowd") t = `Z některých polí by ${who} ${gen(g, "zablokoval|zablokovala")} všechna místa, kde ještě může být ${nm(w.who)}. Ta pole odpadají.`;
    else if (w.k === "whatIf") t = `Co kdyby ${was} ${who} na ${cell(cs, w.cell)}? Když to domyslíš do konce, ${w.stuck >= 0 ? nm(w.stuck) + " už nemá kde být" : "nevyjde počet lidí v místnostech"}. Takže ${cell(cs, w.cell)} odpadá.`;
    else if (w.k === "company") {
      const by = w.q.rule ? "Pravidlo zní" : w.q.p < 0 ? "V poznámkách detektiva stojí" : nm(w.q.p) + " říká";
      t = `${by}: „${clue(cs, w.q)}“ `;
      if (w.w === "no") t += `To nejde splnit ${list(w.Rs.map((R) => inRoom(cs, R)), "ani")}, takže tam ${who} ${wasnt}.`;
      else if (w.w === "full" && w.q.t === "roomCount" && !w.q.k) t += `Takže ani ${who} tam ${wasnt}.`;
      else if (w.w === "full") t += `${cap(inRoom(cs, w.R))} už jsou všichni, kdo tam být mohou, takže ${who} ${was} jinde.`;
      else t += `Splnit to může už jen ${who}, takže ${was} ${inRoom(cs, w.R)}.`;
    }
    return t + tail;
  }
  const because = (cs, s) => (cs_() ? becauseCs : becauseEn)(cs, s);

  /* ---------- the story ---------- */
  function fill(cs, t) {
    const K = cs.people[cs.killer], V = cs.people[cs.victim];
    const pro = (p) => (p.g === "f" ? { he: "she", his: "her", him: "her" } : { he: "he", his: "his", him: "him" });
    const k = pro(K), v = pro(V);
    return t.replace(/\{([kv]):([^}]*)\}/g, (_, w, x) => gen((w === "k" ? K : V).g, x))
      .replace(/\{K\}/g, K.first).replace(/\{V\}/g, V.first).replace(/\{I\}/g, K.first[0])
      .replace(/\{k(he|his|him)\}/g, (_, x) => k[x]).replace(/\{v(he|his|him)\}/g, (_, x) => v[x])
      .replace(/(^|[.!?] )(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
  }

  /* Picks the story as positions in the lists; the words are looked up later in either language. */
  function story(rng, cs) {
    const d = D(), t = cs.theme, at = (a) => rng.int(a.length);
    return { place: at(t.place), name: rng.pick(d.NAMES.places), title: at(d.TITLES), adj: at(d.TITLE_ADJ), noun: at(d.TITLE_NOUN),
      victimRole: at(t.victims), time: at(d.TIMES), weapon: at(t.weapons), motive: at(d.MOTIVES), tell: at(d.TELLS), exit: at(d.EXITS) };
  }
  const placeName = (cs) => (cs_() ? themeCs(cs.theme) : cs.theme).place[cs.story.place].replace("{S}", cs.story.name);
  function title(cs) {
    const s = cs.story, place = placeName(cs);
    if (cs_()) {
      const [noun, g] = C().TITLE_NOUN[s.noun].split("|"), adj = C().TITLE_ADJ[s.adj].split("|")[g];
      return C().TITLES[s.title].replace("{P}", place).replace("{A}", adj).replace("{a}", adj.toLowerCase()).replace("{N}", noun);
    }
    return D().TITLES[s.title].replace("The {P}", "The " + place.replace(/^the /, "")).replace("{P}", place).replace("{A}", D().TITLE_ADJ[s.adj]).replace("{N}", D().TITLE_NOUN[s.noun]);
  }
  const full = (p) => (p.first + " " + p.last).trim();
  const intro = (cs) => {
    const V = cs.people[cs.victim], s = cs.story, d = D();
    if (!cs_()) return `${full(V)}, ${cs.theme.victims[s.victimRole]}, was found dead at ${placeName(cs)} ${d.TIMES[s.time]}. The weapon was ${cs.theme.weapons[s.weapon]}. It gets worse: ${cs.theme.scene}. One of the ${cs.n - 1} people below did it.`;
    const t = themeCs(cs.theme), left = cs.n - 1;
    return `${full(V)}, ${gen(V.g, t.victims[s.victimRole])}. ${gen(V.g, "Nalezen mrtvý|Nalezena mrtvá")} ${C().TIMES[s.time]}. Místo činu: ${placeName(cs)}. Vražedná zbraň: ${t.weapons[s.weapon]}. A aby toho nebylo málo, ${t.scene}. Vraždil někdo ze ${left === 4 ? "čtyř" : left} lidí níže.`.replace(/ze (5|8) lidí/, "z $1 lidí");
  };
  const ending = (cs) => {
    const s = cs.story, K = cs.people[cs.killer], V = cs.people[cs.victim], src = cs_() ? C() : D();
    const first = cs_()
      ? `${full(K)}, ${role(cs, cs.killer)}, ${gen(K.g, "byl|byla")} s obětí o samotě ${inRoom(cs, cs.scene)}. Vražedná zbraň: ${themeCs(cs.theme).weapons[s.weapon]}.`
      : `${full(K)}, the ${K.role}, was alone with ${V.first} ${inRoom(cs, cs.scene)}, holding ${cs.theme.weapons[s.weapon]}.`;
    return [first, fill(cs, src.MOTIVES[s.motive]), fill(cs, src.TELLS[s.tell]), fill(cs, src.EXITS[s.exit])];
  };

  SM.murderText = { clue, because, story, title, intro, ending, cell, inRoom, roomName, objName, nextToWindow, themeName, role, full, gen };
})(typeof globalThis !== "undefined" ? globalThis : window);
