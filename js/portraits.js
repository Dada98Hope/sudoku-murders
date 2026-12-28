/* Draws a little face from a suspect's traits, so glasses, hats, beards and red hair are visible. */
(function (root) {
  const SM = (root.SM = root.SM || {});
  const SKIN = ["#f6d7bd", "#e9b993", "#cf9468", "#a86f47", "#7d4d31", "#573421"];
  const HAIR = ["#231a17", "#5b3a22", "#a8743c", "#e8c66a", "#c5431c", "#b9b9b5"];
  const SHIRT = ["#1c5486", "#17694a", "#8c2f39", "#e2a823", "#5d3f7a", "#2b2b31", "#d9704a", "#3b8c93"];
  const BACK = ["#d7e5dc", "#f1ddb8", "#d3def0", "#f2cfc8", "#e2d5ec", "#cfe7e8", "#e9e6b8", "#dcd8cf"];
  const HAT = ["#2b2b31", "#8c2f39", "#1c5486"];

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
    if (k.hat === 3) hat = `<rect x="19" y="0" width="26" height="18" rx="2" fill="${hc}"/><rect x="11" y="16" width="42" height="5" rx="2.500" fill="${hc}"/><rect x="19" y="12" width="26" height="4" fill="#e2a823"/>`;
    const glasses = k.glasses ? `<g fill="#ffffff66" stroke="#14201b" stroke-width="1.800"><circle cx="25" cy="32" r="5.500"/><circle cx="39" cy="32" r="5.500"/><path d="M30.500 32H33.500M19.500 31L16 30M44.500 31L48 30"/></g>` : "";
    const ears = f && k.extra === 1 ? `<circle cx="16.500" cy="40" r="1.800" fill="#e2a823"/><circle cx="47.500" cy="40" r="1.800" fill="#e2a823"/>` : "";
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${BACK[k.shirt]}"/>${back}` +
      `<path d="M8 66Q9 53 32 52T56 66Z" fill="${SHIRT[k.shirt]}"/><rect x="26" y="44" width="12" height="12" rx="5" fill="${skin}"/>` +
      `<ellipse cx="32" cy="32" rx="15.500" ry="17.500" fill="${skin}"/>${beard}` +
      `<g fill="#14201b"><circle cx="25.500" cy="32" r="2"/><circle cx="38.500" cy="32" r="2"/></g>` +
      `<path d="M22 ${27 - k.brow}Q25 ${25 - k.brow} 29 ${27 - k.brow * 0.5}M35 ${27 - k.brow * 0.5}Q39 ${25 - k.brow} 42 ${27 - k.brow}" stroke="#14201b" stroke-width="1.500" fill="none"/>` +
      `<path d="${mouth}" stroke="${mouthInk}" stroke-width="2" fill="none" stroke-linecap="round"/>${front}${glasses}${ears}${hat}</svg>`;
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
