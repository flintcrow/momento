/* Momento : entraînement à l'oral (grand oral, langues vivantes).
   Enregistrement au micro avec chrono, réécoute, questions de jury, retour de l'IA sur le texte de l'exposé, grille d'auto-évaluation. */
"use strict";
const TEXT_MODEL = "meta/llama-3.3-70b-instruct";
const ORAL = {
  go: { name: "Grand oral", talk: 5, desc: "5 min d'exposé debout et sans notes, puis 10 min d'échange avec le jury, puis 5 min sur ton projet d'orientation.",
    lang: "français", ask: "Ta question de grand oral", ph: "ex. Pourquoi les vaccins à ARN messager ont-ils été mis au point si vite ?",
    grid: [["Solidité des connaissances", 4], ["Construction de l'argumentation", 4], ["Prise de parole en continu (sans lire)", 4], ["Qualité orale : voix, débit, regard", 4], ["Qualité de l'interaction avec le jury", 4]],
    bank: ["Pourquoi avoir choisi cette question ?", "Quel est le lien entre ta question et tes spécialités ?", "Peux-tu définir précisément le terme principal de ta question ?", "Quel exemple concret appuie le mieux ta réponse ?", "Quelle objection pourrait-on te faire, et que répondrais-tu ?", "Qu'as-tu appris en préparant cette question ?", "Quelles sources as-tu utilisées, et pourquoi leur faire confiance ?", "Si tu devais résumer ta réponse en une phrase, que dirais-tu ?", "En quoi ce sujet est-il d'actualité ?", "Quel lien fais-tu entre ce sujet et ton projet d'orientation ?", "Qu'est-ce qui t'a le plus surpris dans tes recherches ?", "Quelle partie de ton exposé développerais-tu si tu avais plus de temps ?"] },
  anglais: { name: "Anglais", talk: 5, desc: "Expression orale en continu sur une notion du programme, puis échange avec l'examinateur. Vérifie les durées exactes sur ta convocation.",
    lang: "anglais", ask: "Ta notion ou ton document", ph: "ex. Art et pouvoir : street art and protest",
    grid: [["Contenu et pertinence", 4], ["Organisation du propos", 4], ["Correction de la langue", 4], ["Prononciation et fluidité", 4], ["Interaction", 4]],
    bank: ["Can you introduce yourself and the topic you have chosen?", "Why did you choose this document?", "How does it relate to the notion you studied?", "Can you give a concrete example?", "What is your personal opinion on this issue?", "Do you think the situation is different in France?", "What did you learn from this topic?", "Can you explain this key word in your own words?"] },
  espagnol: { name: "Espagnol", talk: 5, desc: "Expression orale en continu sur une notion du programme, puis échange avec l'examinateur. Vérifie les durées exactes sur ta convocation.",
    lang: "espagnol", ask: "Ta notion ou ton document", ph: "ex. Territoire et mémoire : la mémoire historique en Espagne",
    grid: [["Contenu et pertinence", 4], ["Organisation du propos", 4], ["Correction de la langue", 4], ["Prononciation et fluidité", 4], ["Interaction", 4]],
    bank: ["¿Puedes presentarte y presentar el tema que has elegido?", "¿Por qué elegiste este documento?", "¿Qué relación tiene con el eje que estudiaste?", "¿Puedes dar un ejemplo concreto?", "¿Cuál es tu opinión personal sobre este tema?", "¿Es diferente la situación en Francia?", "¿Qué aprendiste con este tema?"] }
};
const LANG_AXES = ["Identités et échanges", "Espace privé et espace public", "Art et pouvoir", "Citoyenneté et mondes virtuels", "Fictions et réalités", "Innovations scientifiques et responsabilité", "Diversité et inclusion", "Territoire et mémoire"];

let OR = null;      // séance en cours
let REC = null;     // enregistreur
function stopRec() { if (REC) { try { if (REC.mr.state !== "inactive") REC.mr.stop(); } catch (e) { } REC.stream.getTracks().forEach(t => t.stop()); clearInterval(REC.timer); } REC = null; }

async function startRec(maxSec, onTick, onDone) {
  stopRec();
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: false }); }
  catch (e) { onDone(null, "Micro indisponible. Autorise le micro pour Momento (Android te le demande), puis réessaie."); return; }
  const chunks = [];
  let mr;
  try { mr = new MediaRecorder(stream); } catch (e) { stream.getTracks().forEach(t => t.stop()); onDone(null, "L'enregistrement audio n'est pas pris en charge sur ce téléphone."); return; }
  mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const t0 = Date.now();
  mr.onstop = () => { const sec = (Date.now() - t0) / 1000; onDone(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || "audio/webm" })) : null, null, sec); };
  mr.start(1000);
  REC = { mr, stream, t0, timer: setInterval(() => { const s = (Date.now() - t0) / 1000; onTick(s); if (s >= maxSec + 60) stopRec(); }, 250) };
}
const clockStr = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + pad(s % 60); };

function oralKinds() { return ["go", "anglais"].concat(S.opts && S.opts.includes("espagnol") ? ["espagnol"] : []); }

EXTRA_ROUTES.oral = () => {
  stopRec();
  const hist = (S.orals || []).slice(-4).reverse();
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">S'entraîner à l'oral</b></div><div class="lbody">
    <p class="mut">Parle à voix haute avec le vrai chrono, réécoute-toi, réponds aux questions du jury, puis évalue-toi avec la grille officielle.</p>
    ${oralKinds().map(k => `<button class="list-item" data-k="${k}"><span class="sq ${k === "go" ? "red" : "blue"}">${IC.mic}</span><span class="grow"><b>${ORAL[k].name}</b><br><span class="small mut">${esc(ORAL[k].desc)}</span></span>${IC.right}</button>`).join("")}
    ${hist.length ? `<h2 class="sect">Mes derniers oraux</h2>${hist.map(h => `<div class="list-item"><span class="sq blue">${IC.mic}</span><span class="grow"><b>${esc(ORAL[h.k] ? ORAL[h.k].name : "Oral")}</b><br><span class="small mut">${frDate(h.date)} · ${esc((h.sujet || "").slice(0, 60))}</span></span><span class="minigrade ${h.note >= 10 ? "" : "low"}">${String(h.note).replace(".", ",")}</span></div>`).join("")}` : ""}
    <div class="card" style="margin-top:12px"><b>Astuce</b><div class="small mut">Entraîne-toi debout, sans lire tes notes, et regarde un point fixe comme si c'était le jury. Un exposé de 5 minutes, c'est environ 650 mots à l'oral.</div></div>
  </div></div>`;
  $("#bk").onclick = back;
  $$("[data-k]").forEach(b => b.onclick = () => { OR = { k: b.dataset.k, step: "setup", sujet: "", talk: ORAL[b.dataset.k].talk, audio: null, dur: 0, texte: "", ia: null, qs: [], qi: 0, ans: [] }; go("oral-s"); });
};

EXTRA_ROUTES["oral-s"] = () => {
  if (!OR) return swap("oral");
  const K = ORAL[OR.k];
  const shell = (inner, foot) => {
    app.innerHTML = `<div class="lesson"><div class="lhead"><button class="x" id="quit" aria-label="Quitter">${IC.close}</button><div class="pbar"><i style="width:${{ setup: 10, talk: 35, text: 55, jury: 75, grid: 92 }[OR.step] || 0}%"></i></div><span class="small mut">${esc(K.name)}</span></div>
      <div class="lbody" id="obody">${inner}</div><div class="lfoot">${foot || ""}</div></div>`;
    $("#quit").onclick = () => { stopRec(); OR = null; back(); };
  };
  const next = st => { stopRec(); OR.step = st; EXTRA_ROUTES["oral-s"](); };

  if (OR.step === "setup") {
    shell(`<h2>${esc(K.name)}</h2><p class="mut">${esc(K.desc)}</p>
      <label class="small"><b>${esc(K.ask)}</b><textarea class="field" id="suj" rows="3" placeholder="${esc(K.ph)}" style="margin-top:6px">${esc(OR.sujet)}</textarea></label>
      ${OR.k !== "go" ? `<div class="chipz" style="margin-top:10px">${LANG_AXES.map(a => `<button class="chipb" data-ax="${esc(a)}">${esc(a)}</button>`).join("")}</div>` : ""}
      <label class="small" style="display:block;margin-top:14px"><b>Durée de l'exposé (minutes)</b><input class="field" id="tk" type="number" min="1" max="15" value="${OR.talk}" style="margin-top:6px"></label>`,
      `<button class="btn" id="go" disabled>Commencer l'exposé</button>`);
    const ta = $("#suj"), b = $("#go");
    const upd = () => { b.disabled = ta.value.trim().length < 4; }; ta.oninput = upd; upd();
    $$("[data-ax]").forEach(x => x.onclick = () => { if (!ta.value.includes(x.dataset.ax)) ta.value = (x.dataset.ax + " : " + ta.value).trim(); upd(); ta.focus(); });
    b.onclick = () => { OR.sujet = ta.value.trim(); OR.talk = Math.max(1, Math.min(15, +$("#tk").value || K.talk)); next("talk"); };
    return;
  }

  if (OR.step === "talk") {
    const tot = OR.talk * 60;
    shell(`<div class="oral-sub">${esc(OR.sujet)}</div>
      <div class="o-ring"><svg viewBox="0 0 280 280" aria-hidden="true"><circle class="o-track" cx="140" cy="140" r="120"/><circle class="o-arc" id="oArc" cx="140" cy="140" r="120" stroke-dasharray="${RING_C}" stroke-dashoffset="${RING_C}"/></svg>
        <div class="o-time"><div class="o-clock" id="oClk">${clockStr(tot)}</div><div class="small mut" id="oSub">prêt</div></div></div>
      <p class="small mut center" id="oMsg">Appuie sur le micro et parle à voix haute, sans lire.</p>
      ${OR.audio ? `<audio controls src="${OR.audio}" class="o-audio"></audio><p class="small mut center">Durée : ${clockStr(OR.dur)}${OR.dur < tot * 0.8 ? " (un peu court : vise le temps complet)" : OR.dur > tot * 1.1 ? " (trop long : le jury t'arrêtera)" : " (bonne durée)"}</p>` : ""}`,
      `<div class="row"><button class="btn bad" id="rec" style="margin:0">${IC.mic} ${OR.audio ? "Recommencer" : "Enregistrer"}</button>${OR.audio ? `<button class="btn" id="nx" style="margin:0">Continuer</button>` : ""}</div>`);
    const rb = $("#rec");
    rb.onclick = () => {
      if (REC) { stopRec(); return; }
      rb.disabled = true;
      startRec(tot, s => {
        const c = $("#oClk"); if (!c) return;
        c.textContent = s <= tot ? clockStr(tot - s) : "+" + clockStr(s - tot);
        c.classList.toggle("over", s > tot);
        $("#oSub").textContent = s <= tot ? "restant" : "temps dépassé";
        $("#oArc").style.strokeDashoffset = (RING_C * (1 - Math.min(1, s / tot))).toFixed(1);
      }, (url, err, sec) => {
        if (err) { const m = $("#oMsg"); if (m) m.textContent = err; const r = $("#rec"); if (r) r.disabled = false; return; }
        OR.audio = url; OR.dur = sec || 0; EXTRA_ROUTES["oral-s"]();
      });
      setTimeout(() => { const r = $("#rec"); if (r && REC) { r.disabled = false; r.innerHTML = `${IC.stop} Arrêter`; $("#oMsg").textContent = "Enregistrement en cours…"; } }, 400);
    };
    const nx = $("#nx"); if (nx) nx.onclick = () => next("text");
    return;
  }

  if (OR.step === "text") {
    const key = !!(S.ia && S.ia.key);
    shell(`<h2>Le contenu de ton exposé</h2>
      <p class="mut">Pour que l'IA commente ton exposé, il lui faut le texte. Le plus simple : appuie sur le <b>micro du clavier</b> de ton téléphone et redis ton exposé, il s'écrit tout seul. Tu peux aussi le taper ou le coller.</p>
      <textarea class="field" id="txt" rows="9" placeholder="Ton exposé (au moins quelques phrases)">${esc(OR.texte)}</textarea>
      <div class="small mut" id="wc" style="margin-top:6px"></div>
      <div id="iaBox">${OR.ia ? iaOralHTML(OR.ia) : ""}</div>`,
      `${key ? `<button class="btn" id="ia">Avoir l'avis de l'IA</button>` : `<div class="small mut center" style="margin-bottom:8px">Ajoute ta clé NVIDIA (Réglages) pour l'avis de l'IA et des questions sur mesure.</div>`}<button class="btn ghost" id="skip">${OR.ia ? "Passer aux questions du jury" : key ? "Passer sans l'avis de l'IA" : "Passer aux questions du jury"}</button>`);
    const ta = $("#txt");
    const wc = () => { const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; $("#wc").textContent = n ? `${n} mots, soit environ ${clockStr(n / 130 * 60)} à l'oral.` : ""; };
    ta.oninput = () => { OR.texte = ta.value; wc(); }; wc();
    $("#skip").onclick = () => { OR.texte = ta.value; next("jury"); };
    const ib = $("#ia");
    if (ib) ib.onclick = async () => {
      OR.texte = ta.value.trim();
      if (OR.texte.split(/\s+/).length < 30) return toast("Écris au moins 30 mots");
      ib.disabled = true; ib.textContent = "L'IA lit ton exposé…";
      try {
        const out = parseJSON(await callIA(oralPrompt(), null, TEXT_MODEL));
        if (!out) throw new Error("Réponse de l'IA illisible, réessaie.");
        OR.ia = out;
        if (Array.isArray(out.questions_jury) && out.questions_jury.length) OR.qs = out.questions_jury.slice(0, 5).map(String);
        $("#iaBox").innerHTML = iaOralHTML(out);
        $("#iaBox").scrollIntoView({ block: "start", behavior: "smooth" });
        ib.textContent = "Avis reçu"; $("#skip").textContent = "Passer aux questions du jury";
      } catch (e) { ib.disabled = false; ib.textContent = "Avoir l'avis de l'IA"; toast(String(e.message || e).slice(0, 120)); }
    };
    return;
  }

  if (OR.step === "jury") {
    if (!OR.qs.length) OR.qs = shuffle(K.bank.slice()).slice(0, 4);
    const q = OR.qs[OR.qi];
    shell(`<div class="qtype"><span class="dot" style="background:var(--red)"></span>Question du jury ${OR.qi + 1} sur ${OR.qs.length}</div>
      <div class="prompt jury-q">${esc(q)}</div>
      <p class="small mut">Réponds à voix haute, en 1 à 2 minutes, comme devant le jury.</p>
      <div class="center"><div class="o-clock small-clock" id="jClk">0:00</div></div>
      ${OR.ans[OR.qi] ? `<audio controls src="${OR.ans[OR.qi]}" class="o-audio"></audio>` : ""}
      <p class="small mut center" id="jMsg"></p>`,
      `<div class="row"><button class="btn bad" id="rec" style="margin:0">${IC.mic} ${OR.ans[OR.qi] ? "Recommencer" : "Répondre"}</button><button class="btn ${OR.ans[OR.qi] ? "" : "ghost"}" id="nx" style="margin:0">${OR.qi + 1 < OR.qs.length ? "Question suivante" : "M'évaluer"}</button></div>`);
    const rb = $("#rec");
    rb.onclick = () => {
      if (REC) { stopRec(); return; }
      startRec(120, s => { const c = $("#jClk"); if (c) { c.textContent = clockStr(s); c.classList.toggle("over", s > 120); } },
        (url, err) => { if (err) { $("#jMsg").textContent = err; return; } OR.ans[OR.qi] = url; EXTRA_ROUTES["oral-s"](); });
      setTimeout(() => { if (REC) { $("#rec").innerHTML = `${IC.stop} Arrêter`; } }, 300);
    };
    $("#nx").onclick = () => { stopRec(); if (OR.qi + 1 < OR.qs.length) { OR.qi++; EXTRA_ROUTES["oral-s"](); } else next("grid"); };
    return;
  }

  if (OR.step === "grid") {
    shell(`<h2>Évalue ton oral</h2><p class="mut">Réécoute-toi et sois exigeant : note chaque critère de la grille du jury.</p>
      ${OR.audio ? `<audio controls src="${OR.audio}" class="o-audio"></audio>` : ""}
      ${K.grid.map(([t, w], i) => `<div class="crit"><div class="row"><span class="grow">${esc(t)}</span><span class="small mut">/${w}</span></div><div class="seg" data-c="${i}">${Array.from({ length: w + 1 }, (_, v) => `<button data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}
      <div id="gRes"></div>`, `<button class="btn" id="gOk" disabled>Calculer ma note</button>`);
    const val = {};
    $$(".seg[data-c]").forEach(sg => $$("button", sg).forEach(b => b.onclick = () => { val[sg.dataset.c] = +b.dataset.v; $$("button", sg).forEach(x => x.classList.toggle("on", x === b)); $("#gOk").disabled = Object.keys(val).length < K.grid.length; }));
    $("#gOk").onclick = () => {
      const note = Object.values(val).reduce((a, b) => a + b, 0);
      S.orals = S.orals || []; S.orals.push({ k: OR.k, sujet: OR.sujet.slice(0, 100), note, ia: OR.ia && OR.ia.note != null ? OR.ia.note : null, date: today() });
      if (S.orals.length > 40) S.orals.shift();
      addXP(15); save(); sound("win");
      if (window.MI) MI.endSession("oral", OR.k);
      const weak = K.grid.filter((_, i) => val[i] <= 2).map(([t]) => t);
      $("#gRes").innerHTML = `<div class="card copyres">${redGrade(note + "/20", note >= 10, true)}<p class="appr">${note >= 14 ? "Très bon oral. Garde ce niveau en t'entraînant chaque semaine." : note >= 10 ? "Oral solide. Travaille maintenant tes points faibles." : "Pas encore la moyenne : refais l'exercice demain, sur le même sujet."}</p></div>
        ${weak.length ? `<div class="card"><b class="koc">À travailler en priorité</b><ul class="pts">${weak.map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>` : ""}`;
      $(".lfoot").innerHTML = `<button class="btn" id="fin">Terminer</button>`;
      $("#fin").onclick = () => { OR = null; back(); };
      $("#gRes").scrollIntoView({ block: "start", behavior: "smooth" });
    };
  }
};

function oralPrompt() {
  const K = ORAL[OR.k];
  return `Tu es membre du jury de l'épreuve orale « ${K.name} » du baccalauréat général français. Voici le texte de l'exposé d'un élève de terminale (transcrit depuis l'oral).
Sujet : « ${OR.sujet} ».
Exposé :
"""
${OR.texte.slice(0, 6000)}
"""
Évalue le fond (connaissances, argumentation, structure, réponse au sujet)${K.lang !== "français" ? `, et la langue (${K.lang})` : ""}. Ne juge pas la voix, que tu n'entends pas.
Réponds UNIQUEMENT avec un objet JSON valide :
{"note": <note indicative sur 20 pour le contenu>, "appreciation": "<2 phrases, en français>", "points_forts": ["..."], "a_ameliorer": ["..."], "questions_jury": ["<4 questions que le jury poserait, en ${K.lang}>"]}`;
}
function iaOralHTML(o) {
  const L = a => (a || []).filter(Boolean).map(x => `<li>${esc(x)}</li>`).join("");
  return `<div class="card copyres" style="margin-top:14px">${o.note != null && !isNaN(+o.note) ? redGrade(String(Math.round(+o.note * 2) / 2).replace(".", ",") + "/20", +o.note >= 10) : ""}${o.appreciation ? `<p class="appr">${esc(o.appreciation)}</p>` : ""}<div class="small mut">Avis de l'IA sur le contenu seulement (pas sur ta voix). Indicatif.</div></div>
    ${o.points_forts && o.points_forts.length ? `<div class="card"><b class="okc">Points forts</b><ul class="pts">${L(o.points_forts)}</ul></div>` : ""}
    ${o.a_ameliorer && o.a_ameliorer.length ? `<div class="card"><b class="koc">À améliorer</b><ul class="pts">${L(o.a_ameliorer)}</ul></div>` : ""}`;
}
