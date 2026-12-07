/* Momento — bacs blancs officiels, mode examen (chrono + épinglage), photo de copie et correction par IA (NVIDIA) */
"use strict";
window.EXTRA_ROUTES = {};
const A_BY_ID = Object.fromEntries((window.ANNALES || []).map(a => [a.id, a]));
const MIN_LOCK = 90; // minutes avant de pouvoir quitter le mode examen
const fmtDur = m => (m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + pad(m % 60) : "") : m + " min");
const fmtClock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ":" + pad(m) : m) + ":" + pad(s % 60); };
const examDur = c => (window.EXAM_DUR || {})[c] || 120;

/* ------------------------------------------------------------ Réviser : nouvelles sections */
function extraReview(main) {
  const mine = (window.ANNALES || []).filter(a => userCourses().includes(a.c));
  const copies = (S.copies || []).slice(-3).reverse();
  const html = `
  <button class="card tap row hero-exam" id="photoCard"><span class="sq red">${IC.camera}</span><div class="grow"><b>Corriger ma copie en photo</b><div class="small mut">Prends ta copie en photo : l'IA te donne une note sur 20 et des conseils.</div></div>${IC.right}</button>
  ${userCourses().some(id => C[id].units.some(u => u.x && u.x.length)) ? `<button class="card tap row hero-exam ink" id="exoCard"><span class="sq blue">${IC.pen}</span><div class="grow"><b>Exercices corrigés pas à pas</b><div class="small mut">Des problèmes de maths et de physique découpés en étapes, avec la correction de chaque calcul.</div></div>${IC.right}</button>` : ""}
  <button class="card tap row hero-exam ink" id="oralCard"><span class="sq blue">${IC.mic}</span><div class="grow"><b>S'entraîner à l'oral</b><div class="small mut">Grand oral et langues : chrono, enregistrement, questions du jury et grille d'évaluation.</div></div>${IC.right}</button>
  <h2 class="sect">Bacs blancs officiels</h2>
  <p class="mut small">De vrais sujets du bac et des sujets d'entraînement au même format. Lance le mode examen : chrono à la durée de l'épreuve et téléphone épinglé sur l'app.</p>
  ${mine.length ? mine.map(a => `<button class="list-item" data-an="${a.id}">${mono(a.c, 40)}<span class="grow"><b>${esc(C[a.c].short || C[a.c].name)} : ${esc(a.titre)}</b><br><span class="small mut">${a.type === "officiel" ? "Sujet officiel" : "Entraînement"} · ${fmtDur(examDur(a.c))}</span></span>${IC.right}</button>`).join("") : `<p class="small mut">Pas encore de sujet pour tes matières : utilise les annales en ligne ci-dessous.</p>`}
  <div class="srcs">${(window.ANNALES_HUB || []).map(([t, s2, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}<span>${esc(s2)}</span></a>`).join("")}</div>
  ${copies.length ? `<h2 class="sect">Mes dernières copies</h2>${copies.map(cp => `<div class="list-item">${mono(cp.c, 36)}<span class="grow"><b>${esc(cp.titre)}</b><br><span class="small mut">${frDate(cp.date)} · ${cp.mode === "ia" ? "corrigée par l'IA" : "auto-correction"}</span></span><span class="minigrade ${cp.note >= 10 ? "" : "low"}">${String(cp.note).replace(".", ",")}</span></div>`).join("")}` : ""}`;
  const t = $(".ptitle", main);
  t.insertAdjacentHTML("afterend", html);
  $("#photoCard", main).onclick = () => go("corriger");
  const xc = $("#exoCard", main); if (xc) xc.onclick = () => go("exos");
  $("#oralCard", main).onclick = () => go("oral");
  $$("[data-an]", main).forEach(b => b.onclick = () => go("annale/" + b.dataset.an));
}

/* ------------------------------------------------------------ fiche d'un sujet */
EXTRA_ROUTES.annale = (id) => {
  const a = A_BY_ID[id]; if (!a) return swap("review");
  const dur = examDur(a.c);
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button>${mono(a.c, 30)}<b class="grow">${esc(C[a.c].name)}</b></div>
  <div class="lbody paper">
    <div class="tag" style="${tints(C[a.c].color)}">${a.type === "officiel" ? "Sujet officiel du bac" : "Sujet d'entraînement au format du bac"}</div>
    <h1 class="ftitle" style="margin-top:8px">${esc(a.titre)}</h1>
    ${a.sujets ? `<div class="sujets">${a.sujets.map((x, i) => `<div class="sujet"><span>Sujet ${i + 1}</span>${esc(x)}</div>`).join("")}</div>` : ""}
    <p>${esc(a.consigne)}</p>
    ${a.pdf ? `<a class="btn ghost" href="${esc(a.pdf)}" target="_blank" rel="noopener">${IC.sheet} Ouvrir le sujet officiel</a>` : ""}
    ${a.corrige ? `<a class="btn ghost" href="${esc(a.corrige)}" target="_blank" rel="noopener" style="margin-top:12px">Voir un corrigé (non officiel)</a>` : ""}
    ${!a.pdf && !a.sujets ? `<div class="srcs" style="margin-top:12px">${(window.ANNALES_HUB || []).map(([t, s2, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}<span>${esc(s2)}</span></a>`).join("")}</div>` : ""}
    <div class="card" style="margin-top:16px"><b>Mode examen</b>
      <p class="small mut">Chrono de ${fmtDur(dur)} (durée de l'épreuve). Android te demandera d'épingler l'app : plus d'accès aux autres apps ni aux notifications. Impossible de quitter avant ${MIN_LOCK} min.</p>
      <label class="small">Durée (minutes) <input class="field" id="dur" type="number" min="10" max="300" value="${dur}" style="margin-top:6px"></label>
      <p class="small mut">${a.pdf ? "Ouvre ou imprime le sujet <b>avant</b> de lancer le mode examen : une fois l'app épinglée, le navigateur ne s'ouvre plus." : ""} Prépare des feuilles et un stylo.</p>
    </div>
    <button class="btn bad" id="startExam">Passer en mode examen</button>
    <button class="btn ghost" id="already">J'ai déjà composé : corriger ma copie</button>
  </div></div>`;
  $("#bk").onclick = back;
  $("#already").onclick = () => go("corriger/" + a.id);
  $("#startExam").onclick = () => modal(`<h2>Lancer le mode examen ?</h2>
    <p class="mut">Le chrono démarre tout de suite. Tu ne pourras pas quitter l'épreuve avant ${MIN_LOCK} minutes. Accepte l'épinglage de l'app quand Android le propose.</p>
    <button class="btn bad" id="go2">C'est parti</button><button class="btn ghost" id="no">Pas maintenant</button>`, box => {
    $("#no", box).onclick = closeModal;
    $("#go2", box).onclick = () => {
      const d = Math.max(10, Math.min(300, +$("#dur").value || dur));
      S.examMode = { aid: a.id, c: a.c, titre: C[a.c].short + " : " + a.titre, start: Date.now(), dur: d };
      save(); closeModal(); swap("examen");
    };
  });
};

/* ------------------------------------------------------------ écran du mode examen : fond noir, chrono dans un anneau bleu */
let examTimer = null;
const RING_R = 120, RING_C = 2 * Math.PI * RING_R;
EXTRA_ROUTES.examen = () => {
  const X = S.examMode; if (!X) return swap("review");
  document.title = "BQ:LOCK";
  app.innerHTML = `<div class="exam-mode" role="timer" aria-live="off">
    <div class="em-label">${IC.lock} Mode examen</div>
    <div class="em-ring">
      <svg viewBox="0 0 280 280" aria-hidden="true"><circle class="em-track" cx="140" cy="140" r="${RING_R}"/><circle class="em-arc" id="emArc" cx="140" cy="140" r="${RING_R}" stroke-dasharray="${RING_C}" stroke-dashoffset="0"/></svg>
      <div class="em-time"><div class="em-clock" id="emClock">--:--</div><div class="em-sub" id="emSub"></div></div>
    </div>
    <button class="em-end" id="emEnd" disabled>Terminer</button></div>`;
  const tick = () => {
    const el = (Date.now() - X.start) / 1000, tot = X.dur * 60, left = tot - el, minOk = Math.min(MIN_LOCK, X.dur) * 60;
    const c = $("#emClock"); if (!c) return clearInterval(examTimer);
    c.textContent = left > 0 ? fmtClock(left) : "0:00";
    $("#emSub").textContent = left > 0 ? "sur " + fmtDur(X.dur) : "Temps écoulé";
    $("#emArc").style.strokeDashoffset = (RING_C * Math.min(1, Math.max(0, el / tot))).toFixed(1);
    const b = $("#emEnd");
    if (el >= minOk || left <= 0) { b.disabled = false; b.textContent = "Terminer l'épreuve"; }
    else b.textContent = `Sortie possible dans ${fmtClock(minOk - el)}`;
  };
  clearInterval(examTimer); tick(); examTimer = setInterval(tick, 1000);
  $("#emEnd").onclick = () => modal(`<h2>Terminer l'épreuve ?</h2><p class="mut">L'app sera désépinglée. Tu pourras ensuite photographier ta copie pour la faire corriger.</p>
    <button class="btn" id="fin">Terminer et corriger</button><button class="btn ghost" id="cont">Continuer à composer</button>`, box => {
    $("#cont", box).onclick = closeModal;
    $("#fin", box).onclick = () => {
      const id = S.examMode.aid; S.examMode = null; save(); clearInterval(examTimer); closeModal();
      document.title = "Momento"; addXP(20); save(); swap("corriger/" + id);
    };
  });
};

/* ------------------------------------------------------------ correction de copie */
let PH = []; // photos (data URL JPEG)
const CRITERIA = {
  dissertation: [["Introduction et problématique", 3], ["Plan clair et progression", 4], ["Arguments et raisonnement", 5], ["Exemples et références précis", 4], ["Conclusion qui répond", 2], ["Expression et orthographe", 2]],
  exercice: null
};
EXTRA_ROUTES.corriger = (aid) => {
  const a = A_BY_ID[aid];
  const sel = a ? a.c : (S.current && userCourses().includes(S.current) ? S.current : userCourses()[0]);
  const hasKey = !!(S.ia && S.ia.key);
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">Corriger ma copie</b></div>
  <div class="lbody">
    <div class="card"><b>Matière</b><select class="field" id="cSel" style="margin-top:8px">${userCourses().map(id => `<option value="${id}" ${id === sel ? "selected" : ""}>${esc(C[id].name)}</option>`).join("")}</select>
      <b style="display:block;margin-top:12px">Sujet</b><textarea class="field" id="cSuj" rows="2" placeholder="Recopie l'intitulé du sujet (ou photographie aussi le sujet)">${a && a.sujets && a.sujets.length === 1 ? esc(a.sujets[0]) : ""}</textarea>
      ${a && a.sujets && a.sujets.length > 1 ? `<div class="small mut" style="margin-top:6px">Indique le sujet choisi : ${a.sujets.map((x, i) => `<button class="link small pickS" data-s="${esc(x)}">sujet ${i + 1}</button>`).join(" · ")}</div>` : ""}
    </div>
    <div class="card"><b>Photos de la copie</b><div class="small mut">Une photo par page, bien à plat, avec une bonne lumière. Ajoute aussi le sujet s'il n'est pas recopié.</div>
      <div class="ph-grid" id="phGrid"></div>
      <div class="row" style="margin-top:10px"><button class="btn" id="camBtn" style="margin:0">${IC.camera} Prendre une photo</button></div>
      <label class="btn ghost" style="margin-top:12px">${IC.sheet} Choisir des images<input type="file" id="fileIn" accept="image/*" multiple hidden></label>
    </div>
    ${hasKey ? `<button class="btn bad" id="iaBtn">Corriger avec l'IA</button>` : `<div class="card late"><b>Correction par IA non configurée</b><div class="small mut">Ajoute ta clé NVIDIA gratuite dans Réglages pour recevoir une note automatique. En attendant, utilise l'auto-correction guidée.</div><button class="link" id="toSet">Configurer l'IA</button></div>`}
    <button class="btn ghost" id="gridBtn">Auto-correction guidée (sans IA)</button>
    <div id="result"></div>
  </div></div>`;
  PH = PH || [];
  const drawPh = () => { $("#phGrid").innerHTML = PH.map((u, i) => `<div class="ph"><img src="${u}" alt="Page ${i + 1}"><button data-rm="${i}" aria-label="Retirer">${IC.close}</button><span>${i + 1}</span></div>`).join("") || `<div class="small mut" style="padding:10px 0;grid-column:1/-1">Aucune photo pour l'instant.</div>`;
    $$("[data-rm]").forEach(b => b.onclick = () => { PH.splice(+b.dataset.rm, 1); drawPh(); }); };
  drawPh();
  $("#bk").onclick = () => { PH = []; back(); };
  $$(".pickS").forEach(b => b.onclick = () => { $("#cSuj").value = b.dataset.s; });
  $("#camBtn").onclick = () => openCamera(u => { PH.push(u); drawPh(); });
  $("#fileIn").onchange = async e => { for (const f of e.target.files) PH.push(await shrink(await readFile(f), 1600, .82)); drawPh(); e.target.value = ""; };
  const t = $("#toSet"); if (t) t.onclick = () => go("settings");
  const ib = $("#iaBtn"); if (ib) ib.onclick = () => gradeIA($("#cSel").value, $("#cSuj").value.trim(), aid);
  $("#gridBtn").onclick = () => gradeGrid($("#cSel").value, $("#cSuj").value.trim(), aid);
};

function readFile(f) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); }); }
function loadImg(u) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; }); }
async function shrink(u, max, q) {
  const im = await loadImg(u); const k = Math.min(1, max / Math.max(im.width, im.height));
  const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
  c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", q);
}
/* assemble toutes les pages en une seule image verticale (certains modèles n'acceptent qu'une image) */
async function stitch(urls, W = 1000, maxH = 4200, q = .72) {
  const ims = await Promise.all(urls.map(loadImg));
  let hs = ims.map(i => i.height * W / i.width), H = hs.reduce((a, b) => a + b, 0), k = Math.min(1, maxH / H);
  const c = document.createElement("canvas"); c.width = Math.round(W * k); c.height = Math.round(H * k);
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  let y = 0; ims.forEach((im, i) => { const h = hs[i] * k; g.drawImage(im, 0, y, c.width, h); y += h; });
  return c.toDataURL("image/jpeg", q);
}

/* appareil photo intégré (getUserMedia) */
function openCamera(onShot) {
  modal(`<h2>Photo de la copie</h2><div class="cam"><video id="camV" autoplay playsinline muted></video></div>
    <div class="small mut" id="camMsg">Cadre une page entière, bien éclairée.</div>
    <button class="btn" id="shot">Prendre la photo</button><button class="btn ghost" id="camClose">Terminé</button>`, async box => {
    let stream = null;
    const stop = () => { if (stream) stream.getTracks().forEach(t => t.stop()); };
    $("#camClose", box).onclick = () => { stop(); closeModal(); };
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
      $("#camV", box).srcObject = stream;
    } catch (e) {
      $("#camMsg", box).innerHTML = "Caméra indisponible. Autorise l'accès à la caméra pour Momento (Android te le demande), puis réessaie. Tu peux aussi utiliser « Choisir des images ».";
      $("#shot", box).disabled = true; return;
    }
    $("#shot", box).onclick = async () => {
      const v = $("#camV", box); if (!v.videoWidth) return;
      const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext("2d").drawImage(v, 0, 0);
      onShot(await shrink(c.toDataURL("image/jpeg", .9), 1600, .82));
      sound("ok"); $("#camMsg", box).textContent = "Photo ajoutée. Prends la page suivante ou appuie sur Terminé.";
    };
  });
}

/* correction par IA (API NVIDIA compatible OpenAI) */
function iaPrompt(cid, sujet) {
  return `Tu es un correcteur expérimenté du baccalauréat général français, en ${C[cid].name} (classe de terminale${COEF[cid] ? ", coefficient " + COEF[cid] : ""}).
L'image contient la copie manuscrite d'un élève${sujet ? "" : " (et éventuellement le sujet)"}.${sujet ? `\nSujet traité : « ${sujet} ».` : ""}
Corrige la copie avec les exigences officielles de l'épreuve et le barème habituel du bac. Sois juste, ni trop sévère ni trop indulgent.
Si la copie est illisible ou absente, mets "note": null.
Réponds UNIQUEMENT avec un objet JSON valide, sans texte autour, de la forme :
{"note": <nombre sur 20, au demi-point>, "appreciation": "<2 ou 3 phrases>", "points_forts": ["..."], "a_ameliorer": ["..."], "conseil": "<le conseil le plus utile pour gagner des points>"}`;
}
async function callIA(prompt, image, model) {
  const r = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: { "Authorization": "Bearer " + S.ia.key.trim(), "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({ model: model || (S.ia.model || "").trim() || "meta/llama-3.2-90b-vision-instruct", max_tokens: 1200, temperature: 0.2, stream: false,
      messages: [{ role: "user", content: image ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: image } }] : prompt }] })
  });
  const txt = await r.text();
  if (!r.ok) throw new Error(`Erreur ${r.status} : ${txt.slice(0, 220)}`);
  const j = JSON.parse(txt);
  return ((j.choices || [])[0] || {}).message ? j.choices[0].message.content : "";
}
function parseJSON(t) { const m = String(t).match(/\{[\s\S]*\}/); if (!m) return null; try { return JSON.parse(m[0]); } catch (e) { return null; } }
async function gradeIA(cid, sujet, aid) {
  if (!PH.length) return toast("Ajoute au moins une photo de ta copie");
  const res = $("#result");
  res.innerHTML = `<div class="card center"><div class="spinner"></div><b>Correction en cours…</b><div class="small mut">L'IA lit ta copie (de 10 à 60 secondes).</div></div>`;
  res.scrollIntoView({ block: "center" });
  try {
    // l'API NVIDIA limite les images intégrées (~180 Ko) : on réduit jusqu'à passer sous la limite
    let img = "", W = 1100, q = .7;
    for (let k = 0; k < 8; k++) { img = await stitch(PH, W, W * 4.2, q); if (img.length < 175000) break; W = Math.round(W * .85); q = Math.max(.45, q - .05); }
    const out = parseJSON(await callIA(iaPrompt(cid, sujet), img));
    if (!out) throw new Error("Réponse de l'IA illisible. Réessaie, ou change de modèle dans les réglages.");
    if (out.note == null || isNaN(+out.note)) throw new Error("L'IA n'a pas pu lire la copie. Reprends des photos plus nettes, bien à plat.");
    const note = Math.max(0, Math.min(20, Math.round(+out.note * 2) / 2));
    saveCopy(cid, sujet, aid, note, "ia");
    res.innerHTML = resultHTML(note, out, true);
  } catch (e) {
    res.innerHTML = `<div class="card late"><b>La correction n'a pas abouti</b><div class="small">${esc(e.message || e)}</div><div class="small mut" style="margin-top:6px">Vérifie ta connexion et ta clé NVIDIA dans les réglages.</div></div>`;
  }
}
function resultHTML(note, o, ia) {
  const L = a => (a || []).filter(Boolean).map(x => `<li>${esc(x)}</li>`).join("");
  return `<div class="card copyres">${redGrade(String(note).replace(".", ",") + "/20", note >= 10, true)}
    ${o.appreciation ? `<p class="appr">${esc(o.appreciation)}</p>` : ""}</div>
    ${o.points_forts && o.points_forts.length ? `<div class="card"><b class="okc">Points forts</b><ul class="pts">${L(o.points_forts)}</ul></div>` : ""}
    ${o.a_ameliorer && o.a_ameliorer.length ? `<div class="card"><b class="koc">À améliorer</b><ul class="pts">${L(o.a_ameliorer)}</ul></div>` : ""}
    ${o.conseil ? `<div class="fiche"><div class="key">${esc(o.conseil)}</div></div>` : ""}
    ${ia ? `<p class="small mut">Note indicative donnée par une IA : elle peut se tromper. Compare toujours avec un corrigé.</p>` : `<p class="small mut">Note d'auto-correction : sois exigeant avec toi-même, le correcteur le sera.</p>`}`;
}
function saveCopy(cid, sujet, aid, note, mode) {
  S.copies = S.copies || [];
  const a = A_BY_ID[aid];
  S.copies.push({ c: cid, titre: (a ? a.titre : (sujet || "Copie")).slice(0, 80), note, mode, date: today() });
  if (S.copies.length > 50) S.copies.shift();
  S.exams.push({ c: cid, note, date: today() });
  addXP(15); checkBadges(); save(); sound("win");
  if (window.MI) MI.endSession("copy", cid);
}
/* auto-correction guidée, hors ligne */
function gradeGrid(cid, sujet, aid) {
  const kind = (window.EXAM_KIND || {})[cid] || "exercice";
  const res = $("#result");
  if (kind === "dissertation") {
    const cr = CRITERIA.dissertation;
    res.innerHTML = `<div class="card"><b>Évalue ta copie honnêtement</b><div class="small mut">Compare-la avec un corrigé ou la fiche de cours, puis note chaque critère.</div>
      ${cr.map(([t, w], i) => `<div class="crit"><div class="row"><span class="grow">${t}</span><span class="small mut">/${w}</span></div><div class="seg" data-c="${i}">${Array.from({ length: w + 1 }, (_, v) => `<button data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}
      <button class="btn" id="gOk">Calculer ma note</button></div>`;
    const val = {};
    $$(".seg[data-c]", res).forEach(sg => $$("button", sg).forEach(b => b.onclick = () => { val[sg.dataset.c] = +b.dataset.v; $$("button", sg).forEach(x => x.classList.toggle("on", x === b)); }));
    $("#gOk").onclick = () => {
      if (Object.keys(val).length < cr.length) return toast("Note tous les critères");
      const note = Math.round(Object.values(val).reduce((x, y) => x + y, 0) * 2) / 2;
      saveCopy(cid, sujet, aid, note, "grille");
      res.innerHTML = resultHTML(note, { appreciation: note >= 10 ? "Copie solide. Vise maintenant les critères les plus faibles." : "Pas encore la moyenne : retravaille la méthode et les exemples." });
    };
  } else {
    res.innerHTML = `<div class="card"><b>Compte tes points avec le barème du corrigé</b><div class="small mut">Ouvre le corrigé officiel ou celui d'un site d'annales, puis additionne les points obtenus.</div>
      <div class="row" style="margin-top:10px"><input class="field" id="pts" type="number" min="0" step="0.25" placeholder="Points obtenus"><span>/</span><input class="field" id="tot" type="number" min="1" value="20"></div>
      <button class="btn" id="gOk" style="margin-top:12px">Calculer ma note</button></div>`;
    $("#gOk").onclick = () => {
      const p = +$("#pts").value, t = +$("#tot").value || 20;
      if (!(p >= 0) || p > t) return toast("Vérifie tes points");
      const note = Math.round(p / t * 40) / 2;
      saveCopy(cid, sujet, aid, note, "grille");
      res.innerHTML = resultHTML(note, {});
    };
  }
  res.scrollIntoView({ block: "start" });
}

/* ------------------------------------------------------------ réglages IA + guide */
function iaSettingsHTML() {
  return `<div class="card"><b>Correction des copies par IA</b>
    <div class="optnote">Gratuit avec une clé NVIDIA (build.nvidia.com). La clé reste sur ce téléphone et n'est envoyée qu'à NVIDIA.</div>
    <input class="field" id="iaKey" type="password" placeholder="Clé API (nvapi-…)" value="${esc((S.ia || {}).key || "")}" autocomplete="off">
    <input class="field" id="iaModel" placeholder="Modèle" value="${esc((S.ia || {}).model || "meta/llama-3.2-90b-vision-instruct")}" style="margin-top:8px">
    <div class="row" style="margin-top:10px"><button class="btn ghost" id="iaTest" style="margin:0">Tester</button><button class="btn ghost" id="iaGuide" style="margin:0">Guide</button></div>
    <div class="small" id="iaRes" style="margin-top:8px"></div></div>
    <div class="card"><b>Rappel quotidien</b><div class="small mut">Si tu n'as pas révisé depuis environ 22 h, Momento t'envoie une notification. Autorise les notifications quand Android le demande (tu peux les couper dans les réglages Android).</div></div>`;
}
function bindIASettings() {
  const k = $("#iaKey"), m = $("#iaModel"); if (!k) return;
  const sv = () => { S.ia = { key: k.value.trim(), model: m.value.trim() || "meta/llama-3.2-90b-vision-instruct" }; save(); };
  k.onchange = sv; m.onchange = sv;
  $("#iaGuide").onclick = () => go("guide-ia");
  $("#iaTest").onclick = async () => {
    sv(); const r = $("#iaRes");
    if (!S.ia.key) { r.textContent = "Colle d'abord ta clé."; return; }
    r.textContent = "Test en cours…";
    try { const t = await callIA("Réponds seulement : OK", null); r.innerHTML = `<span style="color:var(--green)">Connexion réussie.</span> <span class="mut">(${esc(String(t).slice(0, 40))})</span>`; }
    catch (e) { r.innerHTML = `<span style="color:var(--red)">${esc(e.message || e)}</span>`; }
  };
}
const GUIDE_IA = [
  "La correction des copies utilise un modèle d'IA capable de lire des images, hébergé gratuitement par NVIDIA. Il te faut une **clé d'API** personnelle (gratuite, avec un quota de crédits).",
  "# Obtenir ta clé",
  "- Va sur **build.nvidia.com** et crée un compte gratuit (NVIDIA Developer Program), puis confirme ton adresse e-mail.",
  "- Clique sur ton profil, puis sur **API Keys**, puis sur **Generate API Key**.",
  "- Copie la clé (elle commence par `nvapi-`). Ne la partage avec personne.",
  "# La mettre dans Momento",
  "- Ouvre **Profil**, puis **Réglages**, rubrique « Correction des copies par IA ».",
  "- Colle la clé, laisse le modèle par défaut (`meta/llama-3.2-90b-vision-instruct`) et appuie sur **Tester**.",
  "- Si le test échoue, choisis un autre modèle « vision » proposé sur build.nvidia.com et colle son identifiant.",
  "# Bien photographier sa copie",
  "- Une photo par page, à plat, sans ombre, en lumière du jour.",
  "- Écris lisiblement : l'IA lit l'écriture manuscrite, mais une écriture illisible donnera une mauvaise note.",
  "! La note de l'IA est indicative : elle peut se tromper. Compare-la toujours avec un corrigé et la grille d'auto-correction."
];
EXTRA_ROUTES["guide-ia"] = () => {
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">Activer la correction par IA</b></div><div class="lbody fiche paper">${ficheHTML(GUIDE_IA)}
    <a class="btn ghost" href="https://build.nvidia.com/" target="_blank" rel="noopener">Ouvrir build.nvidia.com</a></div></div>`;
  $("#bk").onclick = back;
};

/* ------------------------------------------------------------ présentation de l'app (premier démarrage) */
const TOUR = [
  ["Ton parcours", "Chaque matière est un chemin d'unités. Termine une leçon pour débloquer la suivante. Change de matière avec le menu en haut à gauche."],
  ["Des leçons de 5 minutes", "QCM, vrai/faux, textes à trous, paires à relier. Une erreur coûte un cœur, et la question revient plus tard pour que tu la retiennes."],
  ["Cours et fiches", "Touche le livre d'une unité : cours complet, fiche de révision, vidéo et évaluation notée. En rouge les notions, en vert les exemples."],
  ["Réviser et bacs blancs", "Tes erreurs à retravailler, les vrais sujets du bac et des sujets d'entraînement au même format."],
  ["Mode examen", "Chrono à la durée de l'épreuve, téléphone épinglé sur l'app. Tu ne peux en sortir qu'après 1 h 30, comme le jour J."],
  ["Ta copie corrigée en photo", "Photographie ta copie : l'IA te donne une note sur 20 et des conseils. Sans connexion, une grille d'auto-correction te guide."],
  ["Ton planning jusqu'au bac", "Toutes les unités sont réparties semaine par semaine jusqu'à la date de ta première épreuve."],
  ["Ta moyenne estimée", "Suis ta série, tes badges et ta moyenne estimée par matière. Réglages : mode sombre, correction IA, rappels."]
];
EXTRA_ROUTES.tour = () => {
  const first = !S.toured, n = TOUR.length;
  app.innerHTML = `<div class="tour">
    <div class="tour-top"><span class="small mut" id="tourN">1 / ${n}</span><button class="link" id="tourSkip">${first ? "Passer" : "Fermer"}</button></div>
    <div class="tour-track" id="tourT" tabindex="0" aria-label="Présentation de l'application, fais défiler vers la gauche">
      ${TOUR.map(([t, d], i) => `<section class="tour-slide" aria-label="${i + 1} sur ${n}">
        <div class="tour-phone"><img src="tour/${i + 1}.jpg" alt="Capture d'écran : ${esc(t)}" ${i > 1 ? 'loading="lazy"' : ""}></div>
        <h2>${esc(t)}</h2><p>${esc(d)}</p></section>`).join("")}
    </div>
    <div class="dots" id="tourD">${TOUR.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
    <div class="tour-foot"><button class="btn" id="tourNext">Suivant</button></div></div>`;
  const T = $("#tourT"), dots = $$("#tourD i"), next = $("#tourNext");
  const idx = () => Math.round(T.scrollLeft / T.clientWidth);
  const upd = () => { const i = idx(); dots.forEach((d, k) => d.classList.toggle("on", k === i)); $("#tourN").textContent = `${i + 1} / ${n}`; next.textContent = i === n - 1 ? (first ? "Commencer" : "Terminer") : "Suivant"; };
  T.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true });
  const finish = () => { const was = first; S.toured = true; save(); if (was) swap("home"); else back(); };
  next.onclick = () => { const i = idx(); if (i >= n - 1) return finish(); T.scrollTo({ left: (i + 1) * T.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  $("#tourSkip").onclick = finish;
  T.addEventListener("keydown", e => { if (e.key === "ArrowRight") next.click(); if (e.key === "ArrowLeft") T.scrollBy({ left: -T.clientWidth }); });
};

/* l'écran de démarrage a été rendu avant le chargement de ce fichier : on le refait */
render();
