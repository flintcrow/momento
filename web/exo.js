/* Momento : exercices corrigés pas à pas (maths, physique-chimie). Une étape à la fois, réponse tapée, indice, correction. */
"use strict";
let XO = null;
EXTRA_ROUTES.exo = (cid, u, k) => {
  u = +u; k = +k;
  const c = C[cid], unit = c && c.units[u], x = unit && (unit.x || [])[k];
  if (!x) return swap("home");
  if (!XO || XO.key !== `${cid}:${u}:${k}`) XO = { key: `${cid}:${u}:${k}`, i: 0, ok: 0, done: [], hint: false };
  const st = x.s[XO.i];
  const past = XO.done.map((d, j) => `<div class="xstep ${d ? "ok" : "ko"}"><div class="xq"><span class="xn">${j + 1}</span><span class="xqt">${fmt(x.s[j].q)}</span></div>
    <div class="xa">${d ? IC.check : IC.close} ${fmt(MathAns.pretty(Array.isArray(x.s[j].a) ? x.s[j].a[0] : x.s[j].a))}${x.s[j].o && x.s[j].o.u ? " " + esc(x.s[j].o.u) : ""}</div><div class="xc">${fmt(x.s[j].c)}</div></div>`).join("");
  const finished = XO.i >= x.s.length;
  app.innerHTML = `<div class="lesson"><div class="lhead"><button class="x" id="quit" aria-label="Fermer">${IC.close}</button><div class="pbar"><i style="width:${100 * XO.i / x.s.length}%"></i></div><span class="small mut">${Math.min(XO.i + 1, x.s.length)}/${x.s.length}</span></div>
    <div class="lbody paper" id="xbody">
      <div class="qtype"><span class="dot" style="background:${c.color}"></span>Exercice corrigé · ${esc(c.short || c.name)}</div>
      <h2 class="xt">${esc(x.t)}</h2>
      <div class="xenonce">${fmt(x.e)}</div>
      ${past}
      ${finished ? `<div class="card center xend">${mascot(XO.ok === x.s.length ? "cheer" : "happy", 80)}<h3>Exercice terminé</h3><p class="mut">${XO.ok} étape${XO.ok > 1 ? "s" : ""} réussie${XO.ok > 1 ? "s" : ""} sur ${x.s.length} du premier coup.</p></div>` : `<div class="xcur"><div class="xq"><span class="xn">${XO.i + 1}</span><span id="xslot"></span></div></div>`}
    </div>
    <div class="lfoot">${finished ? `<button class="btn" id="xfin">Terminer</button>` : `<div class="row"><button class="btn ghost" id="xhint" style="margin:0;flex:0 0 auto;width:auto;padding:0 18px" ${st.h ? "" : "disabled"}>Indice</button><button class="btn" id="check" style="margin:0" disabled>Vérifier</button></div>`}</div>
    <div class="sheet" id="sheet"></div></div>`;
  $("#quit").onclick = () => { XO = null; back(); };
  const body = $("#xbody");
  setTimeout(() => { body.scrollTop = body.scrollHeight; }, 30);
  if (finished) {
    if (!XO.saved) { XO.saved = true; S.exos = S.exos || {}; S.exos[XO.key] = Math.max(S.exos[XO.key] || 0, XO.ok); addXP(5 + 2 * XO.ok); save(); sound("win"); if (window.MI) MI.endSession("exercise", cid, u); }
    $("#xfin").onclick = () => { XO = null; back(); };
    return;
  }
  const slot = document.createElement("div");
  $("#xslot").replaceWith(slot);
  const item = { c: cid, q: ["n", st.q, st.a, st.c, st.o] };
  const w = mountQuestion(item, slot, ready => { $("#check").disabled = !ready; });
  $(".qtype", slot) && $(".qtype", slot).remove();
  if (XO.hint && st.h) slot.insertAdjacentHTML("beforeend", `<div class="xhintbox">${fmt(st.h)}</div>`);
  $("#xhint").onclick = () => { if (XO.hint) return; XO.hint = true; slot.insertAdjacentHTML("beforeend", `<div class="xhintbox">${fmt(st.h)}</div>`); $("#xhint").disabled = true; };
  if (XO.hint) $("#xhint").disabled = true;
  $("#check").onclick = () => {
    const ok = w.check();
    if (window.MI) MI.onAnswer(cid, `${cid}:${u}:x${k}:${XO.i}`, ok);
    sound(ok ? "ok" : "bad");
    const sh = $("#sheet");
    sh.className = "sheet show " + (ok ? "ok" : "bad");
    sh.innerHTML = `<h3><span class="mark">${ok ? IC.check : IC.close}</span>${ok ? pick(PRAISE) : "Pas tout à fait"}</h3>
      ${ok ? "" : `<div class="ans-l">Bonne réponse</div><div class="ans"><mark>${fmt(w.answer())}</mark></div>`}
      <div class="ex">${fmt(st.c)}</div>
      <button class="btn ${ok ? "ok" : "bad"}" id="cont">${XO.i + 1 < x.s.length ? "Étape suivante" : "Voir le bilan"}</button>`;
    $(".lfoot").style.visibility = "hidden";
    $("#cont").onclick = () => { XO.done.push(ok); if (ok) XO.ok++; XO.i++; XO.hint = false; EXTRA_ROUTES.exo(cid, u, k); };
  };
};

/* liste de tous les exercices (onglet Réviser) */
EXTRA_ROUTES.exos = () => {
  const list = userCourses().flatMap(cid => C[cid].units.flatMap((un, u) => (un.x || []).map((x, k) => ({ cid, u, k, x }))));
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">Exercices corrigés pas à pas</b></div><div class="lbody">
    <p class="mut">Des problèmes type bac, découpés en étapes : tu écris chaque résultat, puis tu vois la correction détaillée.</p>
    ${list.length ? list.map(({ cid, u, k, x }) => { const d = (S.exos || {})[`${cid}:${u}:${k}`]; return `<button class="list-item" data-x="${cid}/${u}/${k}">${mono(cid, 36)}<span class="grow"><b>${esc(x.t)}</b><br><span class="small mut">${esc(C[cid].units[u].t)} · ${x.s.length} étapes</span></span>${d != null ? `<span class="pct">${d}/${x.s.length}</span>` : IC.right}</button>`; }).join("") : `<p class="small mut">Pas encore d'exercice pour tes matières : ils arrivent en maths, physique-chimie, maths expertes et complémentaires.</p>`}
  </div></div>`;
  $("#bk").onclick = back;
  $$("[data-x]").forEach(b => b.onclick = () => go("exo/" + b.dataset.x));
};
