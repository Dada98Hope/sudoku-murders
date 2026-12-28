/* Home page on a phone: offer to put the game on the home screen. */
(function () {
  const { $, L } = SM, box = $("#install");
  const app = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let ask = null;
  function show() {
    box.hidden = app || !location.protocol.startsWith("http") || !(ask || ios);
    if (box.hidden) return;
    $("#installhow").textContent = ask ? L("It opens full screen and works without internet.") : L("Tap the Share button, then “Add to Home Screen”. It opens full screen and works without internet.");
    $("#installgo").hidden = !ask;
  }
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); ask = e; show(); });
  addEventListener("appinstalled", () => (box.hidden = true));
  $("#installgo").onclick = async () => { ask.prompt(); await ask.userChoice; ask = null; show(); };
  SM.showInstall = show;
  show();
})();
