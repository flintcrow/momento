/* Momento : vérifie au démarrage s'il existe une nouvelle version de l'app ou des cours (site GitHub Pages du projet). */
(function () {
  const V = window.APP_V; if (!V || !V.base) return; // version de développement : pas de vérification
  const KEY = "momento_content";
  async function check(manual) {
    if (navigator.onLine === false) { if (manual) toast("Pas de connexion internet"); return; }
    let j, newContent = false;
    try { j = await (await fetch(V.base + "version.json?t=" + Date.now(), { cache: "no-store" })).json(); } catch (e) { if (manual) toast("Impossible de joindre le serveur, réessaie plus tard"); return; }
    // 1. nouveaux cours : téléchargés maintenant, appliqués au prochain lancement
    const cur = Math.max(V.cv, window.CONTENT_REMOTE || 0, (() => { try { return JSON.parse(localStorage.getItem(KEY)).cv || 0; } catch (e) { return 0; } })());
    if (j.api === V.api && j.cv > cur) {
      try {
        const data = await (await fetch(V.base + "data/content.json?v=" + j.cv, { cache: "no-store" })).json();
        if (validContent(data)) {
          const keep = {}; CONTENT_KEYS.forEach(k => { if (data[k] !== undefined) keep[k] = data[k]; });
          localStorage.setItem(KEY, JSON.stringify({ api: j.api, cv: j.cv, data: keep }));
          newContent = true;
        }
      } catch (e) { /* on réessaiera au prochain lancement */ }
    }
    // 2. nouvelle version de l'app : on propose de l'installer (une fois par jour au plus)
    // une nouvelle version est proposée une fois par jour et par version (ou à chaque vérification manuelle)
    const askKey = j.code + ":" + today();
    if (j.code > V.code && j.apk && (manual || S.updAsked !== askKey) && !S.examMode && S.onboarded) {
      S.updAsked = askKey; save();
      modal(`<div class="center">${mascot("cheer", 90)}<h2>Nouvelle version : ${esc(j.name || "")}</h2>
        <p class="mut">${esc(j.notes || "Des améliorations t'attendent.")}</p>
        <p class="small mut">Télécharge-la puis installe-la par-dessus : ta progression est gardée.</p></div>
        <a class="btn" id="updGo" href="${esc(j.apk)}" target="_blank" rel="noopener">Télécharger la mise à jour</a>
        <button class="btn ghost" id="updLater">Plus tard</button>`, box => {
        $("#updLater", box).onclick = closeModal;
        $("#updGo", box).addEventListener("click", () => setTimeout(closeModal, 300));
      });
    } else if (newContent && !S.examMode) toast("Nouveaux cours téléchargés : ils seront là au prochain lancement");
    else if (manual) toast(`Tu as la dernière version (${V.name})`);
  }
  window.checkUpdate = () => check(true);
  setTimeout(() => check(false), 2500);
})();
