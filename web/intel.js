/* Momento Intelligence : maîtrise par chapitre, diagnostic, lacunes, programme quotidien adaptatif,
   révisions espacées par chapitre, tableau de bord « Mon objectif bac » et estimation en fourchette.
   Tout part des réponses réelles de l'élève (leçons, révisions, évaluations, exercices, bacs blancs, diagnostic) :
   lire un cours ou regarder une vidéo ne fait jamais monter la maîtrise. */
"use strict";
window.MI = (function () {
  const INT = [1, 3, 7, 14, 30, 60];                 // intervalles de révision d'un chapitre (jours)
  const W = [1, 1.5, 2, 3, 4];                       // poids des 5 dernières réponses (de la plus ancienne à la plus récente)
  const LEVELS = [[95, "Très bien maîtrisé", "l5"], [80, "Maîtrisé", "l4"], [60, "En progression", "l3"], [40, "Fragile", "l2"], [0, "Non maîtrisé", "l1"]];
  const T = () => dayNum(today());
  const uk = (c, u) => c + ":" + u;
  const r1 = x => Math.round(x * 10) / 10;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const fr = x => String(r1(x)).replace(".", ",");
  let sess = [];          // réponses de la séance en cours
  let cache = null;       // analyse recalculée seulement quand les données changent

  /* ---------------------------------------------------------------- données et reprise de l'existant */
  function init() {
    S.qh = S.qh || {};    // historique par question : "0110" (dernières réponses, 1 = juste)
    S.rev = S.rev || {};  // révisions espacées par chapitre : { i, due, last }
    if (!S.mi) {
      S.mi = { v: 1, min: null, target: 10, act: {}, diag: {}, diagDay: {}, evl: {}, peak: {}, hist: [], plan: null, bonus: {} };
      const t = T();
      Object.keys(S.seen || {}).forEach(id => { if (!S.qh[id] && getQ(id)) S.qh[id] = S.mistakes[id] ? "0" : "1"; });
      Object.keys(S.levels || {}).forEach(k => { if (S.levels[k] > 0 && !S.rev[k]) S.rev[k] = { i: Math.min(2, S.levels[k] - 1), due: t, last: t }; });
      Object.entries(S.evals || {}).forEach(([k, v]) => { S.mi.evl[k] = v; });
      save();
    }
    ["act", "diag", "diagDay", "evl", "peak", "bonus"].forEach(k => { S.mi[k] = S.mi[k] || {}; });
    S.mi.hist = S.mi.hist || [];
  }

  /* ---------------------------------------------------------------- enregistrement des résultats */
  function onAnswer(c, id, ok) {
    const h = ((S.qh[id] || "") + (ok ? "1" : "0")).slice(-6);
    S.qh[id] = h;
    sess.push({ id, c, ok });
    cache = null;
  }
  const unitOf = id => { const p = id.split(":"); return uk(p[0], +p[1]); };
  function schedule(key, acc, mast) {
    const t = T(), r = S.rev[key] || { i: 0, due: t, last: t };
    if (acc >= 0.85) r.i = Math.min(INT.length - 1, r.i + (r.last === t ? 0 : 1));
    else if (acc < 0.6) r.i = Math.max(0, r.i - 2);
    let d = INT[r.i];
    if (mast < 40) d = Math.min(d, 2);
    else if (mast < 60) d = Math.min(d, 4);
    r.due = t + d; r.last = t; S.rev[key] = r;
  }
  function endSession(kind, c, u, note) {
    const t = T(), act = S.mi.act;
    const by = {};
    sess.forEach(a => { const k = unitOf(a.id); (by[k] = by[k] || []).push(a.ok); });
    cache = null;
    const single = ["lesson", "unit", "eval", "exercise"].includes(kind);
    Object.entries(by).forEach(([k, a]) => {
      if (a.length >= (single ? 1 : 3)) { const [cc, uu] = k.split(":"); schedule(k, a.filter(Boolean).length / a.length, chapter(cc, +uu).m); }
    });
    if (kind === "lesson") act["learn:" + uk(c, u)] = t;
    if (kind === "unit") act["review:" + uk(c, u)] = t;
    if (kind === "mistakes") act.mistakes = t;
    if (kind === "repeat" || kind === "mix") act.practice = t;
    if (kind === "eval") { act["eval:" + uk(c, u)] = t; if (note != null) S.mi.evl[uk(c, u)] = note; }
    if (kind === "exam" || kind === "copy" || kind === "oral") act["exam:" + c] = t;
    if (kind === "exercise") act["exercise:" + uk(c, u)] = t;
    sess = [];
    cache = null;
    Object.keys(by).forEach(k => { const [cc, uu] = k.split(":"); const m = chapter(cc, +uu).m; if (m > (S.mi.peak[k] || 0)) S.mi.peak[k] = m; });
    refreshPlan();
    snapshot();
    save();
  }

  /* ---------------------------------------------------------------- maîtrise d'un chapitre */
  function qScore(h) { const b = h.slice(-5); let s = 0, w = 0; for (let i = 0; i < b.length; i++) { const wi = W[W.length - b.length + i]; s += (b[i] === "1" ? 1 : 0) * wi; w += wi; } return w ? s / w : 0; }
  function stepIds(c, u) { const p = uk(c, u) + ":x"; return Object.keys(S.qh).filter(id => id.startsWith(p)); }
  function chapter(c, u) {
    const key = uk(c, u), unit = C[c].units[u];
    const ids = unit.q.map((_, i) => qid(c, u, i)).filter(id => S.qh[id]).concat(stepIds(c, u));
    const M = ids.length, target = Math.min(unit.q.length, 8);
    let sum = 0, rep = 0;
    ids.forEach(id => { const h = S.qh[id]; sum += qScore(h); if ((h.match(/0/g) || []).length >= 2 && h.slice(-1) === "0") rep++; });
    let base = M ? sum / Math.max(M, target) : 0;
    const ev = S.mi.evl[key];
    if (ev != null && M) base = 0.8 * base + 0.2 * ev / 20;
    const dg = S.mi.diag[key];
    if (dg != null && M < target) base = Math.max(base, 0.6 * dg);
    const r = S.rev[key];
    let F = 1, overdue = 0;
    if (r) { overdue = T() - r.due; if (overdue > 0) F = Math.max(0.5, Math.pow(0.5, overdue / (INT[r.i] * 2 + 4))); }
    // la maîtrise doit tenir dans le temps : « Maîtrisé » exige une révision réussie un autre jour, « Très bien » deux
    const cap = !r ? 79 : r.i < 1 ? 79 : r.i < 2 ? 94 : 100;
    const m = Math.round(clamp(100 * base * F, 0, cap));
    const peak = S.mi.peak[key] || 0;
    return { c, u, key, m, n: M + (dg != null ? 1 : 0), rep, overdue, due: r ? r.due : null, last: r ? r.last : null,
      forgotten: F < 0.9 && peak >= 60 && m < peak - 10, peak };
  }
  function level(ch) {
    if (!ch.n) return { t: "Non évalué", cls: "l0" };
    const L = LEVELS.find(([min]) => ch.m >= min); return { t: L[1], cls: L[2] };
  }
  function pill(c, u) { const ch = A().ch[uk(c, u)]; if (!ch) return ""; const L = level(ch); return `<span class="mpill ${L.cls}">${ch.n ? ch.m + " % · " : ""}${L.t}</span>`; }

  /* ---------------------------------------------------------------- analyse globale (mise en cache) */
  function A() {
    if (cache) return cache;
    const ch = {}, sub = {};
    const courses = userCourses();
    const totW = courses.reduce((a, c) => a + COEF[c], 0);
    let maxImp = 0;
    courses.forEach(c => {
      const list = C[c].units.map((_, u) => { const x = chapter(c, u); ch[x.key] = x; return x; });
      const n = list.reduce((a, x) => a + x.n, 0);
      const ms = list.reduce((a, x) => a + x.m, 0) / list.length / 100;
      sub[c] = { c, list, n, m: ms, evaluated: list.filter(x => x.n).length };
      list.forEach(x => { x.imp = COEF[c] / C[c].units.length; maxImp = Math.max(maxImp, x.imp); });
    });
    Object.values(ch).forEach(x => { x.impN = x.imp / maxImp; });
    // estimation par matière
    courses.forEach(c => { sub[c].est = estimateSub(c, sub[c]); });
    const withEst = courses.filter(c => sub[c].est);
    const wEst = withEst.reduce((a, c) => a + COEF[c], 0);
    let glob = null;
    if (withEst.length) {
      const f = k => r1(withEst.reduce((a, c) => a + sub[c].est[k] * COEF[c], 0) / wEst);
      glob = { mid: f("mid"), lo: f("lo"), hi: f("hi"), cover: Math.round(100 * wEst / totW) };
    }
    const allCh = Object.values(ch);
    const mGlob = Math.round(courses.reduce((a, c) => a + sub[c].m * COEF[c], 0) / totW * 100);
    cache = { ch, sub, glob, totW, mGlob, allCh, courses };
    return cache;
  }
  function estimateSub(c, s) {
    const exams = S.exams.filter(e => e.c === c).map(e => ({ note: e.note, date: e.date }));
    (S.orals || []).forEach(o => { if (o.k === c) exams.push({ note: o.note, date: o.date }); });
    exams.sort((a, b) => (a.date < b.date ? -1 : 1));
    const ex = exams.slice(-4);
    if (s.n < 5 && !ex.length) return null;
    const mastNote = 3 + 15 * s.m;
    let mid = mastNote;
    if (ex.length) {
      const ws = [1, 1.5, 2, 3].slice(-ex.length);
      const e = ex.reduce((a, x, i) => a + x.note * ws[i], 0) / ws.reduce((a, b) => a + b, 0);
      mid = s.n >= 5 ? 0.55 * e + 0.45 * mastNote : e;
    }
    let h = 1 + 3 / Math.sqrt(1 + s.n / 15) + (ex.length ? 0 : 0.8) - (ex.length >= 2 ? 0.4 : 0);
    h = clamp(h, 1, 4);
    return { mid: r1(clamp(mid, 0, 20)), lo: r1(clamp(mid - h, 0, 20)), hi: r1(clamp(mid + h, 0, 20)), n: s.n, ex: ex.length };
  }
  const estimate = c => { const s = A().sub[c]; return s ? s.est : null; };

  /* ---------------------------------------------------------------- lacunes et priorités */
  function gaps() {
    const a = A(), t = T();
    const proven = x => x.n >= 3 || (x.n && S.mi.diag[x.key] != null);     // assez de réponses, ou diagnostic
    const weak = a.allCh.filter(x => proven(x) && x.m < 40).sort((p, q) => prio(q) - prio(p));
    const fragile = a.allCh.filter(x => proven(x) && x.m >= 40 && x.m < 60).sort((p, q) => prio(q) - prio(p));
    const forgotten = a.allCh.filter(x => x.forgotten);
    const repeatIds = Object.keys(S.qh).filter(id => { const h = S.qh[id]; return (h.match(/0/g) || []).length >= 2 && h.slice(-1) === "0" && getQ(id) && a.ch[unitOf(id)]; });
    const due = a.allCh.filter(x => x.due != null && x.due <= t).sort((p, q) => prio(q) - prio(p));
    const subjects = a.courses.filter(c => a.sub[c].evaluated).map(c => ({ c, m: a.sub[c].m, loss: lossOf(c) })).sort((p, q) => q.loss - p.loss);
    return { weak, fragile, forgotten, repeatIds, due, subjects };
  }
  function prio(x) { return x.impN * (1 - x.m / 100) * (1 + 0.5 * (x.overdue > 0) + 0.3 * Math.min(3, x.rep) + (x.forgotten ? 0.4 : 0)); }
  function lossOf(c) {
    const a = A(), e = a.sub[c].est; if (!e) return 0;
    return Math.max(0, (S.mi.target - e.mid) * COEF[c] / a.totW);
  }

  /* ---------------------------------------------------------------- programme du jour */
  const DUR = { diag: 8, mistakes: 6, review: 6, remedy: 7, learn: 15, lesson: 6, exercise: 8, eval: 7, exam: 20, repeat: 6 };
  function itemDone(it) {
    const a = S.mi.act, t = T();
    if (it.type === "diag") return S.mi.diagDay[it.c] != null;
    if (it.type === "mistakes") return a.mistakes === t;
    if (it.type === "repeat") return a.practice === t;
    if (it.type === "review" || it.type === "remedy") return a["review:" + uk(it.c, it.u)] === t;
    if (it.type === "learn" || it.type === "lesson") return a["learn:" + uk(it.c, it.u)] === t;
    if (it.type === "exercise") return a["exercise:" + uk(it.c, it.u)] === t;
    if (it.type === "eval") return a["eval:" + uk(it.c, it.u)] === t;
    if (it.type === "exam") return a["exam:" + it.c] === t;
    return false;
  }
  function candidates() {
    const a = A(), g = gaps(), t = T(), out = [];
    const add = (it, p) => { it.p = p; it.min = it.min || DUR[it.type]; out.push(it); };
    // 1. diagnostic des matières jamais évaluées
    a.courses.forEach(c => { if (S.mi.diagDay[c] == null && a.sub[c].n === 0 && c !== "go") add({ type: "diag", c, title: "Diagnostic de " + C[c].name.toLowerCase(), why: "Pour connaître ton niveau de départ" }, 100 + COEF[c] / 4); });
    // 2. erreurs à revoir aujourd'hui (questions)
    const dm = dueMistakes().length;
    if (dm >= 3) add({ type: "mistakes", n: dm, title: `Revoir ${dm} erreur${dm > 1 ? "s" : ""}`, why: "Révision espacée : c'est le bon moment pour les fixer", min: Math.min(10, 2 + Math.ceil(dm / 2)) }, 90 + Math.min(dm, 20) / 2);
    // 3. erreurs répétitives
    if (g.repeatIds.length >= 2) add({ type: "repeat", n: g.repeatIds.length, title: "Erreurs répétitives", why: `${g.repeatIds.length} question${g.repeatIds.length > 1 ? "s" : ""} ratée${g.repeatIds.length > 1 ? "s" : ""} plusieurs fois` }, 82);
    // 4. chapitres à réviser (échéance atteinte) et notions oubliées
    g.due.forEach(x => add({ type: "review", c: x.c, u: x.u, title: "Réviser : " + C[x.c].units[x.u].t, why: `${x.forgotten ? "Notion en train de s'oublier" : "Révision prévue"} · maîtrise ${x.m} %` }, 60 + 30 * prio(x)));
    // 5. lacunes : exercice pas à pas si disponible, sinon entraînement ciblé
    g.weak.concat(g.fragile).forEach(x => {
      const hasX = (C[x.c].units[x.u].x || []).length;
      if (hasX) add({ type: "exercise", c: x.c, u: x.u, k: 0, title: "Exercice : " + C[x.c].units[x.u].x[0].t, why: `Lacune en ${C[x.c].short || C[x.c].name} · maîtrise ${x.m} %` }, 55 + 30 * prio(x));
      add({ type: "remedy", c: x.c, u: x.u, title: "Combler une lacune : " + C[x.c].units[x.u].t, why: `${level(x).t} · ${x.m} % · coef. ${COEF[x.c]}` }, 52 + 30 * prio(x));
    });
    // 6. nouveaux chapitres selon le planning annuel
    const { weeks } = planWeeks();
    const sched = new Set(); weeks.forEach(w => { if (w.from <= t) w.items.forEach(it => sched.add(uk(it.c, it.u))); });
    const maxCoef = Math.max(...a.courses.map(c => COEF[c]));
    a.courses.forEach(c => {
      const nx = nextLessonOf(c); if (!nx) return;
      const sw = COEF[c] / maxCoef, rot = (dayNum(today()) + c.length) % 4;   // poids de la matière + légère rotation pour varier
      const key = uk(c, nx.u), late = sched.has(key), x = a.ch[key];
      const vid = (window.VIDEOS || {})[key];
      if (nx.l === 0) add({ type: "learn", c, u: nx.u, title: "Apprendre : " + C[c].units[nx.u].t, why: (late ? "Prévu dans ton planning" : "Prochain chapitre") + (vid ? " · cours, vidéo et leçon" : " · cours et leçon"), min: vid ? 15 : 11 }, (late ? 50 : 30) + 20 * sw + rot);
      else add({ type: "lesson", c, u: nx.u, l: nx.l, title: `Leçon ${nx.l + 1} : ${C[c].units[nx.u].t}`, why: late ? "Chapitre à terminer selon ton planning" : "Continue ce chapitre" }, (late ? 54 : 34) + 20 * sw + rot);
    });
    // 7. évaluation notée pour confirmer un chapitre en progression
    a.allCh.filter(x => x.m >= 60 && x.m < 80 && x.n >= 5 && !(S.mi.act["eval:" + x.key] > t - 14)).forEach(x => add({ type: "eval", c: x.c, u: x.u, title: "Évaluation : " + C[x.c].units[x.u].t, why: `Confirme ta progression (${x.m} %)` }, 34 + 20 * x.impN));
    // 8. bac blanc express quand une matière est assez avancée
    a.courses.forEach(c => {
      const s = a.sub[c], last = S.exams.filter(e => e.c === c).map(e => dayNum(e.date)).sort().pop();
      if (s.list.filter(x => x.m >= 40).length >= Math.ceil(s.list.length / 2) && (!last || t - last >= 14)) add({ type: "exam", c, title: "Bac blanc express : " + C[c].name.toLowerCase(), why: "Pour mesurer ton niveau sur tout le programme", min: 20 }, 30 + COEF[c] / 2);
    });
    return out.sort((p, q) => q.p - p.p);
  }
  const itemKey = it => it.type + ":" + (it.c || "") + ":" + (it.u != null ? it.u : "");
  function refreshPlan(force) {
    if (!S.mi.min) return;
    const t = T(), day = today();
    let P = S.mi.plan;
    const budget = S.mi.min + (S.mi.bonus[day] || 0);
    if (!P || P.day !== day || force) P = { day, min: S.mi.min, items: P && P.day === day ? P.items.filter(itemDone) : [] };
    const keep = P.items.filter(itemDone);
    const used = keep.reduce((a, it) => a + it.min, 0);
    let left = budget - used;
    const items = keep.slice(), taken = new Set(keep.map(itemKey)), perSub = {};
    keep.forEach(it => { if (it.c) perSub[it.c] = (perSub[it.c] || 0) + 1; });
    const unitsTaken = new Set(keep.filter(it => it.u != null).map(it => uk(it.c, it.u)));
    for (const it of candidates()) {
      if (left <= 0) break;
      const k = itemKey(it);
      if (taken.has(k) || itemDone(it)) continue;
      if (it.u != null && unitsTaken.has(uk(it.c, it.u))) continue;
      if (it.c && (perSub[it.c] || 0) >= 2) continue;
      if (it.type === "exam" && budget < 45) continue;
      if (it.type === "diag" && items.filter(x => x.type === "diag").length >= (budget > 45 ? 3 : 2)) continue;
      if (it.min > left + 3 && items.length > keep.length) continue;
      items.push(it); taken.add(k); left -= it.min;
      if (it.c) perSub[it.c] = (perSub[it.c] || 0) + 1;
      if (it.u != null) unitsTaken.add(uk(it.c, it.u));
    }
    P.items = items; P.min = S.mi.min; P.day = day;
    S.mi.plan = P;
  }
  function plan() { if (!S.mi.plan || S.mi.plan.day !== today()) { refreshPlan(true); save(); } return S.mi.plan; }

  function startItem(it) {
    if (it.type === "diag") return startDiag(it.c);
    if (it.type === "mistakes") return startPractice("mistakes");
    if (it.type === "repeat") return startPracticeIds(gaps().repeatIds.slice(0, 10), "repeat");
    if (it.type === "review" || it.type === "remedy") return startUnitPractice(it.c, it.u);
    if (it.type === "exercise") return go(`exo/${it.c}/${it.u}/${it.k || 0}`);
    if (it.type === "eval") return startExam(it.c, it.u);
    if (it.type === "exam") return startExam(it.c);
    if (it.type === "lesson") return startLesson(it.c, it.u, it.l);
    if (it.type === "learn") {
      const v = (window.VIDEOS || {})[uk(it.c, it.u)];
      return modal(`<h2>${esc(C[it.c].units[it.u].t)}</h2><p class="mut">Nouveau chapitre en ${esc(C[it.c].name.toLowerCase())}. Suis ces étapes dans l'ordre :</p>
        <ol class="learn-steps"><li><b>Lis le cours</b> et la fiche de révision (5 min).</li>${v ? `<li><b>Regarde la vidéo</b> pour bien comprendre (${esc(v[3] || "quelques minutes")}).</li>` : ""}<li><b>Fais la leçon</b> : c'est elle qui fait monter ta maîtrise.</li></ol>
        <button class="btn" id="lc">Ouvrir le cours</button><button class="btn ghost" id="ll">Passer directement à la leçon</button>`, box => {
        $("#lc", box).onclick = () => { closeModal(); go(`fiche/${it.c}/${it.u}`); };
        $("#ll", box).onclick = () => { closeModal(); startLesson(it.c, it.u, 0); };
      });
    }
  }
  function startUnitPractice(c, u) {
    tickHearts();
    const ids = poolForUnit(c, u);
    const sc = id => S.qh[id] ? qScore(S.qh[id]) : -0.5;           // jamais vues d'abord, puis les plus ratées
    const pick = shuffle(ids).sort((a, b) => sc(a) - sc(b)).slice(0, Math.min(8, ids.length));
    L = { mode: "practice", kind: "unit", c, u, queue: buildItems(shuffle(pick)), total: pick.length, okFirst: 0, answered: 0, combo: 0, t0: Date.now(), wrongIds: new Set() };
    go("lesson");
  }
  function startPracticeIds(ids, kind) {
    if (!ids.length) return toast("Rien à retravailler pour l'instant");
    L = { mode: "practice", kind, queue: buildItems(shuffle(ids)), total: ids.length, okFirst: 0, answered: 0, combo: 0, t0: Date.now(), wrongIds: new Set() };
    go("lesson");
  }

  /* ---------------------------------------------------------------- diagnostic */
  function startDiag(c) {
    const units = C[c].units, per = units.length <= 6 ? 2 : 1, ids = [];
    const pref = { n: 0, m: 0, t: 1, v: 2, p: 9 };
    units.forEach((un, u) => {
      const pool = shuffle(un.q.map((q, i) => ({ id: qid(c, u, i), t: q[0] }))).sort((a, b) => pref[a.t] - pref[b.t]);
      pool.slice(0, per).forEach(x => ids.push(x.id));
    });
    sess = [];
    E = { c, items: buildItems(ids.slice(0, 16)), i: 0, res: [], t0: Date.now(), diag: true };
    go("exam");
  }
  function finishDiag() {
    clearInterval(E.timer);
    const c = E.c, t = T(), by = {};
    E.res.forEach(r => { const k = unitOf(r.id); (by[k] = by[k] || []).push(r.ok ? 1 : 0); });
    Object.entries(by).forEach(([k, a]) => {
      const f = a.reduce((x, y) => x + y, 0) / a.length;
      S.mi.diag[k] = f;
      if (!S.rev[k]) S.rev[k] = { i: 0, due: t + (f >= 1 ? 3 : 1), last: t };
    });
    S.mi.diagDay[c] = today();
    sess = []; cache = null;
    addXP(10); E = null;
    refreshPlan(); snapshot(); save(); sound("win");
    swap("bilan/" + c);
  }

  /* ---------------------------------------------------------------- historique de l'estimation */
  function snapshot() {
    const g = A().glob; if (!g) return;
    const d = today(), H = S.mi.hist, e = { d, mid: g.mid, lo: g.lo, hi: g.hi, m: A().mGlob };
    if (H.length && H[H.length - 1].d === d) H[H.length - 1] = e; else H.push(e);
    if (H.length > 180) H.splice(0, H.length - 180);
  }

  /* ---------------------------------------------------------------- affichage : carte « programme du jour » */
  const ICON = { diag: "target", mistakes: "repeat", repeat: "repeat", review: "repeat", remedy: "bolt", learn: "book", lesson: "pen", exercise: "pen", eval: "star", exam: "sheet" };
  const TONE = { diag: "blue", mistakes: "red", repeat: "red", review: "yellow", remedy: "red", learn: "blue", lesson: "blue", exercise: "blue", eval: "yellow", exam: "yellow" };
  const TIMES = [[15, "15 min"], [30, "30 min"], [45, "45 min"], [60, "1 h"], [120, "2 h"]];
  const fmtMin = m => m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + pad(m % 60) : "") : m + " min";
  function timeChips(id) {
    const cur = S.mi.min, custom = cur && !TIMES.some(([v]) => v === cur);
    return `<div class="tchips" id="${id}">${TIMES.map(([v, l]) => `<button data-min="${v}" class="${cur === v ? "on" : ""}">${l}</button>`).join("")}<button data-min="x" class="${custom ? "on" : ""}">${custom ? fmtMin(cur) : "Autre"}</button></div>`;
  }
  function bindTimes(root, after) {
    $$("[data-min]", root).forEach(b => b.onclick = () => {
      const set = v => { S.mi.min = v; refreshPlan(true); save(); after ? after() : render(); };
      if (b.dataset.min !== "x") return set(+b.dataset.min);
      modal(`<h2>Temps de travail par jour</h2><label class="small">En minutes (5 à 300)<input class="field" id="cm" type="number" min="5" max="300" value="${S.mi.min || 40}" style="margin-top:8px"></label><button class="btn" id="cmOk">Valider</button>`, box => {
        $("#cmOk", box).onclick = () => { const v = clamp(Math.round(+$("#cm", box).value || 0), 5, 300); closeModal(); set(v); };
      });
    });
  }
  function itemsHTML(items, max) {
    return items.slice(0, max || 99).map((it, i) => { const d = itemDone(it); return `<button class="pg-item ${d ? "done" : ""}" data-pg="${i}"><span class="sq ${TONE[it.type]}">${IC[ICON[it.type]]}</span>
      <span class="grow"><b>${esc(it.title)}</b><span class="small mut">${esc(it.why)} · ${it.min} min</span></span><span class="pg-ck">${d ? IC.check : IC.right}</span></button>`; }).join("");
  }
  function progressOf(P) { const tot = P.items.reduce((a, it) => a + it.min, 0), done = P.items.filter(itemDone).reduce((a, it) => a + it.min, 0); return { tot, done }; }
  function homeCard() {
    if (!S.mi.min) return `<div class="card prog"><b>Combien de temps veux-tu réviser par jour ?</b><div class="small mut" style="margin:4px 0 10px">Momento te préparera chaque jour un programme sur mesure : cours, vidéos, exercices et révisions, selon tes résultats.</div>${timeChips("tcHome")}</div>`;
    const P = plan(), { tot, done } = progressOf(P), all = P.items.length && P.items.every(itemDone);
    const todo = P.items.map((it, i) => ({ it, i })).filter(x => !itemDone(x.it));
    const show = (todo.length ? todo : P.items.map((it, i) => ({ it, i }))).slice(0, 3);
    return `<div class="card prog"><div class="row"><b class="grow">Ton programme du jour</b><span class="small mut strong">${done} / ${tot} min</span></div>
      <div class="hl-track"><i style="width:${tot ? Math.min(100, 100 * done / tot) : 0}%"></i></div>
      ${all ? `<div class="small mut" style="margin:6px 0">Programme terminé : bravo. Tu peux t'arrêter là, ou continuer avec 15 minutes de plus.</div>` : ""}
      <div class="pg-list">${show.map(({ it, i }) => itemsHTML([it]).replace('data-pg="0"', `data-pg="${i}"`)).join("")}</div>
      <div class="row pg-foot">${all ? `<button class="link" id="pgMore">+15 min</button>` : ""}<button class="link" id="pgAll">${P.items.length > show.length ? `Voir les ${P.items.length} activités` : "Mon programme"}</button><span class="grow"></span><button class="link" id="pgObj">Mon objectif bac</button></div></div>`;
  }
  function bindItems(root) { const P = S.mi.plan; $$("[data-pg]", root).forEach(b => b.onclick = () => { const it = P && P.items[+b.dataset.pg]; if (it) startItem(it); }); }
  function bindHome(main) {
    const tc = $("#tcHome", main); if (tc) bindTimes(tc);
    bindItems(main);
    const a = $("#pgAll", main); if (a) a.onclick = () => swap("plan");
    const o = $("#pgObj", main); if (o) o.onclick = () => go("objectif");
    const m = $("#pgMore", main); if (m) m.onclick = () => { S.mi.bonus[today()] = (S.mi.bonus[today()] || 0) + 15; refreshPlan(); save(); render(); };
  }

  /* ---------------------------------------------------------------- onglet Planning : programme complet */
  function planSection() {
    const g = gaps(), t = T();
    const next = A().allCh.filter(x => x.due != null).sort((p, q) => p.due - q.due).slice(0, 6);
    let h = `<h1 class="ptitle">Planning</h1><div class="card prog"><div class="row"><b class="grow">Programme du jour</b><button class="link small" id="pgObj2">Mon objectif bac</button></div>
      <div class="small mut" style="margin:2px 0 8px">Temps de travail par jour</div>${timeChips("tcPlan")}`;
    if (S.mi.min) {
      const P = plan(), { tot, done } = progressOf(P);
      h += `<div class="hl-track" style="margin-top:12px"><i style="width:${tot ? Math.min(100, 100 * done / tot) : 0}%"></i></div><div class="small mut">${done} min faites sur ${tot} min prévues. Le programme se met à jour après chaque séance, selon tes résultats.</div>
        <div class="pg-list">${itemsHTML(P.items)}</div>`;
    }
    h += `</div>`;
    if (next.length) h += `<div class="card"><b>Prochaines révisions de chapitres</b><div class="small mut" style="margin-bottom:6px">Calculées d'après ta maîtrise : plus un chapitre est solide, plus la révision suivante est espacée.</div>
      ${next.map(x => `<button class="pl" data-f="${x.c}/${x.u}">${mono(x.c, 24)}<span class="plt">${esc(C[x.c].units[x.u].t)}<br>${pill(x.c, x.u)}</span><span class="st ${x.due <= t ? "low" : ""}">${x.due <= t ? "aujourd'hui" : x.due === t + 1 ? "demain" : "dans " + (x.due - t) + " j"}</span></button>`).join("")}</div>`;
    return h + `<h2 class="sect">Planning annuel</h2>`;
  }
  function bindPlan(main) {
    const tc = $("#tcPlan", main); if (tc) bindTimes(tc);
    bindItems(main);
    const o = $("#pgObj2", main); if (o) o.onclick = () => go("objectif");
  }

  /* ---------------------------------------------------------------- profil : résumé (le détail est dans « Mon objectif bac ») */
  function profileCard() {
    const a = A(), g = a.glob;
    return `<button class="card tap bulletin" id="objCard" style="width:100%;text-align:left"><div class="row"><b class="grow">Mon objectif bac</b>${g ? redGrade(fr(g.mid), g.mid >= 10) : ""}</div>
      <div class="small mut" style="margin:4px 0 8px">${g ? `Moyenne estimée entre ${fr(g.lo)} et ${fr(g.hi)}, objectif ${S.mi.target}/20. Maîtrise globale : ${a.mGlob} %.` : "Fais le diagnostic ou quelques leçons pour obtenir une estimation."}</div>
      <div class="mbar"><i style="width:${a.mGlob}%"></i></div><div class="small strong" style="margin-top:8px;color:var(--ink)">Voir mon tableau de bord ›</div></button>`;
  }

  /* ---------------------------------------------------------------- écrans */
  function header(title) { return `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">${title}</b></div><div class="lbody">`; }
  const counts = list => { const r = { l0: 0, l1: 0, l2: 0, l3: 0, l4: 0, l5: 0 }; list.forEach(x => r[level(x).cls]++); return r; };

  function chartHTML() {
    const H = S.mi.hist.slice(-60);
    if (H.length < 2) return `<div class="small mut">La courbe apparaîtra après quelques jours d'entraînement.</div>`;
    const lo = Math.max(0, Math.floor(Math.min(...H.map(e => e.lo), 10, S.mi.target) - 1)), hi = Math.min(20, Math.ceil(Math.max(...H.map(e => e.hi), 10, S.mi.target) + 1));
    const w = 320, h = 120, n = H.length, X = i => 10 + i * (w - 20) / (n - 1), Y = v => h - 10 - (v - lo) / (hi - lo) * (h - 20);
    const band = H.map((e, i) => `${X(i)},${Y(e.hi)}`).join(" ") + " " + H.map((e, i) => `${X(n - 1 - i)},${Y(H[n - 1 - i].lo)}`).join(" ");
    const line = H.map((e, i) => `${X(i)},${Y(e.mid)}`).join(" ");
    return `<svg viewBox="0 0 ${w} ${h}" class="estchart" role="img" aria-label="Évolution de la moyenne estimée">
      <line x1="10" x2="${w - 10}" y1="${Y(10)}" y2="${Y(10)}" class="ten"/><text x="${w - 10}" y="${Y(10) - 4}" text-anchor="end" class="lab">10/20</text>
      <line x1="10" x2="${w - 10}" y1="${Y(S.mi.target)}" y2="${Y(S.mi.target)}" class="tgt"/>
      <polygon points="${band}" class="band"/><polyline points="${line}" class="mid"/>
      <circle cx="${X(n - 1)}" cy="${Y(H[n - 1].mid)}" r="4" class="dot"/></svg>
      <div class="row small mut"><span class="grow">${frDate(H[0].d)}</span><span>${frDate(H[n - 1].d)}</span></div>`;
  }

  EXTRA_ROUTES.objectif = () => {
    snapshot(); save();
    const a = A(), g = a.glob, G = gaps(), t = T();
    const cn = counts(a.allCh);
    const mastered = a.allCh.filter(x => x.m >= 80);
    const toReview = G.weak.concat(G.fragile, G.forgotten.filter(x => x.m >= 60));
    const exams = S.exams.slice().reverse().slice(0, 8);
    const next = a.allCh.filter(x => x.due != null).sort((p, q) => p.due - q.due).slice(0, 5);
    const pen = G.subjects.filter(s => s.loss > 0.05).slice(0, 3);
    app.innerHTML = header("Mon objectif bac") + `
      <div class="card obj-top"><div class="row"><div class="grow"><div class="small mut">Moyenne estimée si le bac avait lieu aujourd'hui</div>
        <div class="obj-range">${g ? `${fr(g.lo)} – ${fr(g.hi)}<span>/20</span>` : "–"}</div>
        <div class="small mut">${g ? `Valeur centrale ${fr(g.mid)}/20 · estimation sur ${g.cover} % des coefficients` : "Fais le diagnostic pour obtenir une première estimation."}</div></div>${g ? redGrade(fr(g.mid), g.mid >= 10, true) : ""}</div>
        <div class="small" style="margin-top:10px"><b>Mon objectif</b></div><div class="tchips" id="tgt">${[10, 12, 14, 16].map(v => `<button data-t="${v}" class="${S.mi.target === v ? "on" : ""}">${v}/20</button>`).join("")}</div>
        ${g ? `<div class="small" style="margin-top:8px">${g.mid >= S.mi.target ? `Tu es dans ton objectif. Consolide pour que la fourchette basse le dépasse aussi.` : `Il te manque environ <b>${fr(S.mi.target - g.mid)} point${S.mi.target - g.mid >= 2 ? "s" : ""}</b> de moyenne.`}</div>` : ""}
        <div class="small mut disclaimer">Estimation indicative, calculée d'après tes réponses et tes bacs blancs. Ce n'est pas une garantie : le jour J dépend aussi de l'écrit, de l'oral et du sujet.</div></div>
      <div class="card"><b>Évolution</b>${chartHTML()}</div>
      <div class="card"><div class="row"><b class="grow">Progression globale</b><span class="strong">${a.mGlob} %</span></div><div class="mbar"><i style="width:${a.mGlob}%"></i></div>
        <div class="lvl-grid">${[["l5", "Très bien maîtrisés"], ["l4", "Maîtrisés"], ["l3", "En progression"], ["l2", "Fragiles"], ["l1", "Non maîtrisés"], ["l0", "Non évalués"]].map(([k, l]) => `<div><span class="mpill ${k}">${cn[k]}</span><span class="small">${l}</span></div>`).join("")}</div></div>
      ${pen.length ? `<div class="card late"><b>Ce qui pénalise ta moyenne</b>${pen.map(s => `<div class="pl">${mono(s.c, 24)}<span class="plt">${esc(C[s.c].name)} <span class="small mut">coef. ${COEF[s.c]}, estimée ${fr(a.sub[s.c].est.mid)}/20</span></span><span class="st low">−${fr(s.loss)}</span></div>`).join("")}<div class="small mut">Points de moyenne perdus par rapport à ton objectif de ${S.mi.target}/20.</div></div>` : ""}
      <h2 class="sect">Par matière</h2>
      ${a.courses.map(c => { const s = a.sub[c], e = s.est; return `<button class="card tap subj-row" data-s="${c}"><div class="row">${mono(c, 32)}<div class="grow"><b>${esc(C[c].name)}</b><div class="small mut">coef. ${COEF[c]} · ${s.list.filter(x => x.m >= 80).length}/${s.list.length} chapitres maîtrisés</div></div>
        <span class="st note ${!e ? "" : e.mid >= 10 ? "done" : "low"}">${e ? `${fr(e.lo)}–${fr(e.hi)}` : "–"}</span></div><div class="mbar"><i style="width:${Math.round(s.m * 100)}%;background:${C[c].color}"></i></div></button>`; }).join("")}
      <h2 class="sect">Chapitres à revoir</h2>
      ${toReview.length ? toReview.slice(0, 8).map(x => `<button class="pl" data-f="${x.c}/${x.u}">${mono(x.c, 24)}<span class="plt">${esc(C[x.c].units[x.u].t)}<br>${pill(x.c, x.u)}${x.forgotten ? ` <span class="small mut">en train de s'oublier</span>` : ""}${x.rep ? ` <span class="small mut">${x.rep} erreur${x.rep > 1 ? "s" : ""} répétée${x.rep > 1 ? "s" : ""}</span>` : ""}</span>${IC.right}</button>`).join("") : `<p class="small mut">Aucun chapitre faible détecté pour l'instant.</p>`}
      ${G.repeatIds.length ? `<button class="btn ghost" id="rep">Retravailler mes ${G.repeatIds.length} erreurs répétitives</button>` : ""}
      <h2 class="sect">Chapitres maîtrisés (${mastered.length})</h2>
      ${mastered.length ? `<div class="chipz">${mastered.map(x => `<span>${esc(C[x.c].short || C[x.c].name)} · ${esc(C[x.c].units[x.u].t)}</span>`).join("")}</div>` : `<p class="small mut">Un chapitre est maîtrisé à partir de 80 % : réponds juste à la plupart de ses questions, sur la durée.</p>`}
      <h2 class="sect">Prochaines révisions</h2>
      ${next.length ? next.map(x => `<button class="pl" data-f="${x.c}/${x.u}">${mono(x.c, 24)}<span class="plt">${esc(C[x.c].units[x.u].t)}</span><span class="st ${x.due <= t ? "low" : ""}">${x.due <= t ? "aujourd'hui" : x.due === t + 1 ? "demain" : "dans " + (x.due - t) + " j"}</span></button>`).join("") : `<p class="small mut">Les révisions se programment après tes premières leçons.</p>`}
      <h2 class="sect">Historique des bacs blancs</h2>
      ${exams.length ? exams.map(e => `<div class="list-item">${mono(e.c, 32)}<span class="grow"><b>${esc(C[e.c] ? C[e.c].name : e.c)}</b><br><span class="small mut">${frDate(e.date)}</span></span><span class="minigrade ${e.note >= 10 ? "" : "low"}">${fr(e.note)}</span></div>`).join("") : `<p class="small mut">Pas encore de bac blanc. Ils apparaîtront ici et compteront dans ton estimation.</p>`}
      <button class="btn ghost" id="toDiag">Diagnostic et bilan de niveau</button>
    </div></div>`;
    $("#bk").onclick = back;
    $$("[data-t]").forEach(b => b.onclick = () => { S.mi.target = +b.dataset.t; save(); EXTRA_ROUTES.objectif(); });
    $$("[data-f]").forEach(b => b.onclick = () => go("fiche/" + b.dataset.f));
    $$("[data-s]").forEach(b => b.onclick = () => go("bilan/" + b.dataset.s));
    const r = $("#rep"); if (r) r.onclick = () => startPracticeIds(G.repeatIds.slice(0, 12), "repeat");
    $("#toDiag").onclick = () => go("diag");
  };

  EXTRA_ROUTES.diag = () => {
    const a = A();
    app.innerHTML = header("Diagnostic de niveau") + `
      <p class="mut">Pour chaque matière, 1 ou 2 questions par chapitre, sans aide et sans cœurs (environ 8 minutes). Momento en déduit ton niveau de départ, tes points forts et tes lacunes, puis adapte ton programme.</p>
      ${a.courses.map(c => { const d = S.mi.diagDay[c]; return `<button class="list-item" data-d="${c}">${mono(c, 40)}<span class="grow"><b>${esc(C[c].name)}</b><br><span class="small mut">${d ? "Fait le " + frDate(d) + " · refaire" : C[c].units.length + " chapitres"}</span></span>${d ? `<span class="pct">${Math.round(a.sub[c].m * 100)} %</span>` : IC.right}</button>`; }).join("")}
      <button class="btn ghost" id="bil">Voir mon bilan complet</button></div></div>`;
    $("#bk").onclick = back;
    $$("[data-d]").forEach(b => b.onclick = () => startDiag(b.dataset.d));
    $("#bil").onclick = () => go("bilan");
  };

  EXTRA_ROUTES.bilan = (c) => {
    const a = A();
    const subs = c && a.sub[c] ? [c] : a.courses;
    const block = id => {
      const s = a.sub[id], e = s.est, list = s.list;
      const strong = list.filter(x => x.n && x.m >= 60), weak = list.filter(x => x.n && x.m < 40), mid = list.filter(x => x.n && x.m >= 40 && x.m < 60), none = list.filter(x => !x.n);
      const txt = !s.evaluated ? "Pas encore évalué : lance le diagnostic de cette matière."
        : weak.length === 0 && mid.length === 0 ? "Bases solides sur tout ce qui a été évalué. Avance dans le programme et confirme avec un bac blanc."
        : `${strong.length ? "Point fort" + (strong.length > 1 ? "s" : "") + " : " + strong.slice(0, 3).map(x => C[id].units[x.u].t).join(", ") + ". " : ""}Priorité : ${weak.concat(mid).sort((p, q) => prio(q) - prio(p)).slice(0, 3).map(x => C[id].units[x.u].t).join(", ")}.`;
      return `<div class="card"><div class="row">${mono(id, 36)}<div class="grow"><b>${esc(C[id].name)}</b><div class="small mut">coef. ${COEF[id]} · maîtrise ${Math.round(s.m * 100)} %${e ? ` · estimée ${fr(e.lo)}–${fr(e.hi)}/20` : ""}</div></div></div>
        <p class="small" style="margin:10px 0">${esc(txt)}</p>
        ${list.map(x => `<button class="pl" data-f="${id}/${x.u}"><span class="plt">${esc(C[id].units[x.u].t)}</span>${pill(id, x.u)}</button>`).join("")}
        ${none.length && s.evaluated ? `<div class="small mut" style="margin-top:6px">${none.length} chapitre${none.length > 1 ? "s" : ""} pas encore évalué${none.length > 1 ? "s" : ""}.</div>` : ""}</div>`;
    };
    const nextDiag = a.courses.find(x => S.mi.diagDay[x] == null);
    const g = a.glob;
    app.innerHTML = header(subs.length === 1 ? "Bilan : " + esc(C[subs[0]].name.toLowerCase()) : "Mon bilan de niveau") + `
      ${subs.length > 1 ? `<div class="card obj-top"><b>Vue d'ensemble</b><div class="small" style="margin-top:6px">${g ? `Moyenne estimée aujourd'hui entre <b>${fr(g.lo)}</b> et <b>${fr(g.hi)}</b> sur 20, maîtrise globale ${a.mGlob} %.` : "Pas encore assez de résultats pour estimer ta moyenne."}</div>
        ${gaps().subjects.length ? `<div class="small" style="margin-top:6px">Matière à travailler en priorité : <b>${esc(C[gaps().subjects[0].c].name)}</b>.</div>` : ""}</div>` : ""}
      ${subs.map(block).join("")}
      ${nextDiag ? `<button class="btn" id="nd">Diagnostic suivant : ${esc(C[nextDiag].name.toLowerCase())}</button>` : ""}
      <button class="btn ${nextDiag ? "ghost" : ""}" id="pg">Voir mon programme du jour</button></div></div>`;
    $("#bk").onclick = () => { if (location.hash.startsWith("#bilan/") && history.length < 3) swap("home"); else back(); };
    $$("[data-f]").forEach(b => b.onclick = () => go("fiche/" + b.dataset.f));
    const nd = $("#nd"); if (nd) nd.onclick = () => startDiag(nextDiag);
    $("#pg").onclick = () => { if (!S.mi.min) { S.mi.min = 30; refreshPlan(true); save(); } swap("plan"); };
  };

  init();
  return { onAnswer, endSession, chapter, level, pill, estimate, glob: () => A().glob, gaps, plan, refreshPlan, startItem, startDiag, finishDiag,
    startUnitPractice, startPracticeIds, homeCard, bindHome, planSection, bindPlan, profileCard, snapshot, A, invalidate: () => { cache = null; } };
})();
window.startUnitPractice = MI.startUnitPractice;
window.startPracticeIds = MI.startPracticeIds;
render();
