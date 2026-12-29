/* Draws a little face from a suspect's traits, so glasses, hats, beards and red hair are visible. */
(function (root) {
  const SM = (root.SM = root.SM || {});
  const SKIN = ["#f6d7bd", "#e9b993", "#cf9468", "#a86f47", "#7d4d31", "#573421"];
  const HAIR = ["#231a17", "#5b3a22", "#a8743c", "#e8c66a", "#c5431c", "#b9b9b5", "#3a62b8", "#cf5f9c", "#3d2b22"];
  const SHIRT = ["#1c5486", "#17694a", "#8c2f39", "#e2a823", "#5d3f7a", "#2b2b31", "#d9704a", "#3b8c93", "#d97fa6", "#efe3c8", "#7a5335", "#8b9198"];
  const BACK = ["#d7e5dc", "#f1ddb8", "#d3def0", "#f2cfc8", "#e2d5ec", "#cfe7e8", "#e9e6b8", "#dcd8cf"];
  const HAT = ["#2b2b31", "#8c2f39", "#1c5486"];
  const TINT = ["#c8351f", "#e2a823", "#1c5486", "#f4f1e6", "#17694a"];

  /* what is printed or sewn on the garment, in the order of GARMENTS in murder-people.js */
  function garment(k, c) {
    const s = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none"/>`, dark = "#14201b55", light = k.shirt === 9 ? "#a8432f" : "#ffffffcc";
    const dots = (xs) => xs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="${light}"/>`).join("");
    return [
      () => s("M22 54Q32 60 42 54", 2, dark),
      () => s("M13 57.500H51M11 62H53", 2.200, light),
      () => dots([[16, 58], [22, 61], [22, 55.500], [42, 55.500], [42, 61], [48, 58], [13, 62.500], [51, 62.500], [32, 61]]),
      () => s("M12 59H52M18 55V64M25 54V64M39 54V64M46 55V64", 1.200, light) + s("M11 62.500H53", 1.200, dark),
      () => `<path d="M25 52L32 64L39 52Z" fill="#fbfcf9"/>` + s("M25 52L20 57L31 65M39 52L44 57L33 65", 1.500, dark),
      () => `<rect x="23.500" y="47.500" width="17" height="8" rx="3" fill="${c}" stroke="${dark}" stroke-width="1"/>`,
      () => `<path d="M8 66Q9 53 22 52.500L21 66ZM56 66Q55 53 42 52.500L43 66Z" fill="#f4f1e6"/>` + dots([[32, 58], [32, 62]]),
      () => `<path d="M20 53L32 58L44 53L46 58L32 62L18 58Z" fill="${c}" stroke="${dark}" stroke-width="1.200"/>` + s("M32 60V66", 1.200, dark),
      () => `<path d="M27 52L32 66L37 52Z" fill="#f4f1e6"/>` + s("M27 52L31 66M37 52L33 66", 1.500, dark),
      () => `<path d="M9 58Q11 53 19 53L20 57ZM55 58Q53 53 45 53L44 57Z" fill="#e2a823"/>` + [[28, 58], [36, 58], [28, 62.500], [36, 62.500]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.400" fill="#e2a823"/>`).join(""),
    ][k.garment]();
  }
  function neckwear(k) {
    let c = TINT[k.tint];
    if (c === SHIRT[k.shirt]) c = TINT[(k.tint + 1) % 5];
    const line = `stroke="#14201b" stroke-width=".8" stroke-linejoin="round"`;
    if (k.neck === 1) return `<path d="M32 55L23.500 50.500V59.500ZM32 55L40.500 50.500V59.500Z" fill="${c}" ${line}/><circle cx="32" cy="55" r="2" fill="${c}" ${line}/>`;
    if (k.neck === 2) return `<path d="M20 48Q32 56 44 48L45 54Q32 62 19 54Z" fill="${c}" ${line}/><path d="M37 55L44 54L45 66H37Z" fill="${c}" ${line}/>`;
    if (k.neck === 3) return [[23, 53], [25.500, 56], [29, 58], [32, 58.700], [35, 58], [38.500, 56], [41, 53]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.900" fill="${k.tint === 1 ? "#e2a823" : "#fbfcf9"}" stroke="#14201b" stroke-width=".6"/>`).join("");
    if (k.neck === 4) return `<path d="M30 52H34L35 55L36 66H28L29 55Z" fill="${c}" ${line}/>`;
    return "";
  }
  /* in the order of HATS in murder-people.js; the first three are the ones from version 1 */
  function moreHats(k) {
    const c = HAT[k.tint % 3], p = (d, f) => `<path d="${d}" fill="${f}"/>`;
    return [
      () => p("M3 17Q9 25 32 21T61 17Q58 14 48 18H16Q6 14 3 17Z", "#8a5a2f") + p("M18 19Q17 2 26 3Q32 7 38 3Q47 2 46 19Q32 22 18 19Z", "#a06a38") + p("M18 15Q32 19 46 15V18.500Q32 22 18 18.500Z", "#3d2414"),
      () => p("M15 20Q15 4 32 4T49 20Z", c) + `<rect x="13.500" y="16" width="37" height="6" rx="3" fill="#f4f1e6"/><circle cx="32" cy="4" r="4" fill="#f4f1e6"/>`,
      () => p("M17 18Q16 2 32 2T47 18Z", "#2b2b31") + p("M10 17Q32 23 54 17Q53 23 32 23T10 17Z", "#2b2b31") + p("M17 14Q32 18 47 14V17Q32 20 17 17Z", "#8b9198"),
      () => p("M4 20Q32 10 60 20Q32 27 4 20Z", "#e6c778") + p("M18 18Q19 4 32 4T46 18Q32 22 18 18Z", "#efd592") + p("M18 15Q32 19 46 15V18Q32 22 18 18Z", "#c8351f"),
      () => p("M14 19Q13 8 32 7T51 17Q42 14 36 17T14 19Z", "#77726a") + p("M12 19Q22 14 38 17Q30 22 12 21Z", "#5b564f"),
      () => `<g fill="#fbfcf9" stroke="#b9c2bb" stroke-width="1"><path d="M19 12Q9 8 17 2Q22 -3 28 1Q33 -3 39 1Q47 -2 49 5Q52 11 45 12V20H19Z"/></g>`,
      () => p("M14 16Q14 5 32 5T50 16Z", "#fbfcf9") + `<rect x="15" y="14" width="34" height="6" rx="2" fill="#1c3a63"/><circle cx="32" cy="17" r="2" fill="#e2a823"/>`,
      () => p("M20 18L33 -3L45 18Q32 22 20 18Z", "#e2a823") + `<path d="M24.500 11L42 13M22 16L45 17" stroke="#c8351f" stroke-width="2.200"/>` + `<circle cx="33" cy="1" r="3" fill="#1c5486"/>`,
      () => p("M15 20Q14 5 32 5T49 20Q32 13 15 20Z", "#8a6b45") + p("M9 21Q18 12 30 16Q20 22 9 21ZM55 21Q46 12 34 16Q44 22 55 21Z", "#6d5233") + `<path d="M24 7V15M32 5V14M40 7V15M18 12Q32 6 46 12" stroke="#5b4329" stroke-width="1"/>`,
    ][k.hat - 4]();
  }

  SM.portrait = function (p) {
    const k = p.look, skin = SKIN[k.skin], hair = HAIR[k.hair], f = p.g === "f";
    const path = (d, c) => `<path d="${d}" fill="${c}"/>`;
    let back = "", front = "";
    if (f) {
      if (k.style === 0) back = path("M12 30Q12 8 32 8T52 30V54H12Z", hair);
      if (k.style === 1) back = path("M13 30Q12 9 32 9T51 30V42Q46 46 42 42H22Q18 46 13 42Z", hair);
      if (k.style === 2) back = `<circle cx="32" cy="8" r="7.5" fill="${hair}"/>` + path("M15 30Q14 10 32 10T49 30Z", hair);
      if (k.style === 3) back = [[16, 20], [14, 30], [16, 40], [48, 20], [50, 30], [48, 40], [24, 12], [40, 12], [32, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${hair}"/>`).join("");
      if (k.style === 4) back = path("M15 28Q14 9 32 9T49 28Z", hair) + path("M46 14Q62 20 55 46Q50 36 47 28Z", hair);
      if (k.style === 6) back = path("M15 34Q13 9 32 9T49 34Z", hair);
      if (k.style === 7) back = `<circle cx="32" cy="23" r="21" fill="${hair}"/>`;
      if (k.style === 8) back = path("M13 28Q12 8 32 8T51 28Q56 36 51 42T53 56H43V30H21V56H11Q15 48 12 42T13 28Z", hair);
      if (k.style === 5) back = path("M14 30Q12 9 32 9T50 30L49 36H15Z", hair) + `<path d="M14 34L11 54M50 34L53 54" stroke="${hair}" stroke-width="7" stroke-linecap="round"/>`;
      front = k.style % 2 ? path("M17 27Q18 13 32 13T47 27Q38 24 34 18Q28 26 17 27Z", hair) : path("M17 28Q17 13 32 13T47 28Q46 21 32 20T17 28Z", hair);
    } else {
      front = [
        path("M16 28Q14 10 32 10T48 28Q46 20 38 19T20 21Q17 23 16 28Z", hair),
        path("M16 30Q15 20 18 21V30ZM48 30Q49 20 46 21V30Z", hair),
        path("M16 27Q12 8 34 7Q52 8 48 27Q46 18 36 17Q24 21 16 27Z", hair),
        [[20, 17], [27, 12], [35, 11], [43, 15], [47, 22], [17, 23]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${hair}"/>`).join(""),
        path("M16 30Q14 11 32 11T48 30L46 21H18Z", hair),
        path("M16 28Q15 11 32 11T48 28Q45 18 30 15Q26 24 16 28Z", hair),
        "",
        path("M15 40Q12 9 32 9T49 40Q52 30 46 21Q38 23 33 15Q28 23 18 21Q12 30 15 40Z", hair),
        `<path d="M15 27Q9 17 17 13Q18 4 27 7Q33 0 39 6Q48 4 48 13Q55 18 49 27Q46 19 32 19T15 27Z" fill="${hair}"/>`,
      ][k.style];
    }
    let beard = "";
    if (k.beard === 1) beard = path("M16.5 33Q17 53 32 53T47.5 33Q45 39 39 38.500Q32 36 25 38.500Q19 39 16.500 33Z", hair);
    if (k.beard === 2) beard = path("M25 39Q32 35.500 39 39L38 48Q32 54 26 48Z", hair);
    if (k.beard === 3) beard = path("M16.500 34Q18 60 32 61T47.500 34Q44 39 39 38.500Q32 36 25 38.500Q20 39 16.500 34Z", hair);
    const mouthInk = k.beard ? "#f7e4d8" : "#7a2f2a";
    const mouth = ["M28 43Q32 46 36 43", "M28 43.500H36", "M28 44Q33 43 36 42", "M28 42.500Q32 47 36 42.500"][k.mouth];
    let hat = "";
    const hc = HAT[k.hat - 1];
    if (k.hat === 1) hat = path("M8 21Q32 14 56 21Q32 27 8 21Z", hc) + path("M18 20Q18 3 32 6Q46 3 46 20Q32 16 18 20Z", hc);
    if (k.hat === 2) hat = path("M14 21Q12 6 34 5Q54 8 49 20Q32 14 14 21Z", hc) + `<circle cx="34" cy="5" r="2.500" fill="${hc}"/>`;
    if (k.hat > 3) hat = moreHats(k);
    if (k.hat === 3) hat = `<rect x="19" y="0" width="26" height="18" rx="2" fill="${hc}"/><rect x="11" y="16" width="42" height="5" rx="2.500" fill="${hc}"/><rect x="19" y="12" width="26" height="4" fill="#e2a823"/>`;
    const glasses = k.glasses ? `<g fill="#ffffff66" stroke="#14201b" stroke-width="1.800"><circle cx="25" cy="32" r="5.500"/><circle cx="39" cy="32" r="5.500"/><path d="M30.500 32H33.500M19.500 31L16 30M44.500 31L48 30"/></g>` : "";
    const v2 = k.v === 2, rim = `stroke="#14201b" stroke-width="1.800"`, arms = `<path d="M30.500 32H33.500M19 31L16 30M45 31L48 30" ${rim}/>`;
    const specs = !v2 || !k.glasses || k.glasses === 1 ? glasses : k.glasses === 2 ? `<g fill="#ffffff66" ${rim}><rect x="19.500" y="27.500" width="11" height="8.500" rx="1.500"/><rect x="33.500" y="27.500" width="11" height="8.500" rx="1.500"/>${arms}</g>`
      : `<g ${rim}><path d="M19 28H30.500Q30.500 37 25 37T19 28ZM33.500 28H45Q45 37 39 37T33.500 28Z" fill="#3a2a4dcc"/>${arms}</g>`;
    /* age lines, freckles, blush, a mole */
    let marks = "";
    if (k.old) marks += `<path d="M20.500 36.500Q23 38.500 26 37.500M38 37.500Q41 38.500 43.500 36.500${k.old > 1 ? "M25 22.500Q32 21 39 22.500M22.500 41Q23 44 25 45.500M41.500 41Q41 44 39 45.500" : ""}" stroke="#14201b55" stroke-width="1" fill="none"/>`;
    if (v2 && k.extra === 2) marks += [[21, 38], [23.500, 39.500], [26, 38], [38, 38], [40.500, 39.500], [43, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="#8a4a2a99"/>`).join("");
    if (v2 && k.extra === 3) marks += `<circle cx="22.500" cy="38.500" r="3" fill="#e0604a40"/><circle cx="41.500" cy="38.500" r="3" fill="#e0604a40"/>`;
    if (v2 && f) marks += `<path d="M22.800 30.500L21 29M41.200 30.500L43 29" stroke="#14201b" stroke-width="1.300" stroke-linecap="round"/>`;
    const nose = v2 ? `<path d="${["M32 33V37.500H34", "M31 37.500Q32.500 39 34 37.500", "M32.500 33L30.500 38H33.500", "M30.500 37Q32 38.500 33.500 37"][k.face]}" stroke="#14201b66" stroke-width="1.300" fill="none" stroke-linecap="round"/>` : "";
    const rx = v2 ? [15.5, 14.5, 16.2, 15][k.face] : 15.5;
    const ears = f && k.extra === 1 ? `<circle cx="16.500" cy="40" r="1.800" fill="#e2a823"/><circle cx="47.500" cy="40" r="1.800" fill="#e2a823"/>` : "";
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${BACK[k.shirt % 8]}"/>${back}` +
      `<path d="M8 66Q9 53 32 52T56 66Z" fill="${SHIRT[k.shirt]}"/>${v2 && ![4, 5, 7, 8].includes(k.garment) ? garment(k, SHIRT[k.shirt]) : ""}<rect x="26" y="44" width="12" height="12" rx="5" fill="${skin}"/>` +
      `${v2 && [4, 5, 7, 8].includes(k.garment) ? garment(k, SHIRT[k.shirt]) : ""}<ellipse cx="32" cy="32" rx="${rx}" ry="17.500" fill="${skin}"/>${beard}${v2 ? neckwear(k) : ""}${marks}${nose}` +
      `<g fill="#14201b"><circle cx="25.500" cy="32" r="2"/><circle cx="38.500" cy="32" r="2"/></g>` +
      `<path d="M22 ${27 - k.brow}Q25 ${25 - k.brow} 29 ${27 - k.brow * 0.5}M35 ${27 - k.brow * 0.5}Q39 ${25 - k.brow} 42 ${27 - k.brow}" stroke="#14201b" stroke-width="1.500" fill="none"/>` +
      `<path d="${mouth}" stroke="${mouthInk}" stroke-width="2" fill="none" stroke-linecap="round"/>${front}${specs}${ears}${hat}</svg>`;
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
