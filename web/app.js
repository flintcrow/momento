/* Momento — moteur de l'application (hors ligne, données dans localStorage) */
"use strict";

/* ------------------------------------------------------------------ utilitaires */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[\s(«])_(.+?)_(?=[\s.,;:!?)»]|$)/g, "$1<i>$2</i>");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const pad = n => String(n).padStart(2, "0");
const dayStr = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const today = () => dayStr(new Date());
const dayNum = s => { const [y, m, d] = s.split("-").map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const numDay = n => { const d = new Date(n * 864e5); return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()); };
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JOURS = ["D", "L", "M", "M", "J", "V", "S"];
const frDate = s => { const [y, m, d] = s.split("-").map(Number); return d + " " + MOIS[m - 1] + " " + y; };

/* ------------------------------------------------------------------ cours */
const COURSES = window.COURSES || [];
const C = Object.fromEntries(COURSES.map(c => [c.id, c]));
const SPECS = ["maths", "pc", "svt", "ses", "hggsp", "nsi", "hlp", "llcer", "si", "arts", "llca", "eppcs"].filter(id => C[id]);
const OPTS = ["espagnol", "mexp", "mcomp"].filter(id => C[id]);
const TRONC = ["philo", "hg", "es", "anglais", "emc", "go"].filter(id => C[id]);
const COEF = { philo: 8, maths: 16, pc: 16, svt: 16, ses: 16, hggsp: 16, nsi: 16, hlp: 16, llcer: 16, si: 16, arts: 16, llca: 16, eppcs: 16, go: 10, hg: 6, es: 6, anglais: 6, espagnol: 6, emc: 2, mexp: 2, mcomp: 2 };
const MONO = { philo: "Ph", maths: "Ma", pc: "Pc", svt: "Sv", ses: "Se", hggsp: "Gé", hg: "Hg", es: "Sc", anglais: "En", go: "Or", nsi: "Ns", hlp: "Hl", llcer: "Ll", si: "Si", arts: "Ap", llca: "La", eppcs: "Ep", espagnol: "Es", emc: "Em", mexp: "Mx", mcomp: "Mc" };
const mono = (id, size = 36) => `<span class="mono" style="background:${C[id].color};width:${size}px;height:${size}px;font-size:${Math.round(size * .47)}px">${MONO[id] || C[id].name.slice(0, 2)}</span>`;
function mix(hex, other, t) { const a = parseInt(hex.slice(1), 16), b = parseInt(other.slice(1), 16); const ch = (x, s) => (x >> s) & 255; const m = s => Math.round(ch(a, s) * t + ch(b, s) * (1 - t)); return "#" + ((1 << 24) + (m(16) << 16) + (m(8) << 8) + m(0)).toString(16).slice(1); }
const tints = hex => `--uc:${hex};--ul:${mix(hex, "#ffffff", .11)};--ub:${mix(hex, "#ffffff", .3)};--ud:${mix(hex, "#000000", .8)}`;
const svg = (body, vb = "0 0 24 24") => `<svg class="ic" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const IC = {
  flame: svg('<path d="M12 2.5c.6 3.2 4.8 5.6 4.8 10.4A4.8 4.8 0 0 1 12 21.5a5.6 5.6 0 0 1-5.6-5.6c0-2.6 1.4-4.2 2.6-5.4.2 1.6.9 2.8 2 3.3-.6-3.3.1-6.3 1-11.3Z" fill="currentColor"/>'),
  heart: svg('<path d="M12 20.5s-8-4.7-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.9-8 10.6-8 10.6Z" fill="currentColor"/>'),
  heartO: svg('<path d="M12 20.5s-8-4.7-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.9-8 10.6-8 10.6Z" fill="none" stroke="currentColor" stroke-width="2"/>'),
  gem: svg('<path d="M7 4h10l4 5-9 11L3 9Z" fill="currentColor"/><path d="M3 9h18M9 4l3 16 3-16" stroke="#fff" stroke-opacity=".45" stroke-width="1.3" fill="none"/>'),
  book: svg('<path d="M4 5.5C6.5 4.2 9.5 4.2 12 6c2.5-1.8 5.5-1.8 8-.5V19c-2.5-1.3-5.5-1.3-8 .5-2.5-1.8-5.5-1.8-8-.5Z M12 6v13.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  lock: svg('<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" stroke-width="2.2" fill="none"/>'),
  star: svg('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8Z" fill="currentColor"/>'),
  pen: svg('<path d="M4 20l1-4L16 5l3 3L8 19Z" fill="currentColor"/><path d="M14 7l3 3" stroke="#fff" stroke-width="1.4"/>'),
  crown: svg('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5Z" fill="currentColor"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
  back: svg('<path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  chev: svg('<path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  right: svg('<path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  home: svg('<path d="M4 10.5L12 4l8 6.5V20h-5v-5.5H9V20H4Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>'),
  target: svg('<path d="M4 12a8 8 0 1 0 8-8" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M4 4v4h4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/>'),
  cal: svg('<rect x="4" y="5.5" width="16" height="14.5" rx="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  user: svg('<circle cx="12" cy="8.5" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M4.5 20c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  bolt: svg('<path d="M13 2L5 13.5h6L10 22l9-12h-6Z" fill="currentColor"/>'),
  repeat: svg('<path d="M5 11a7 7 0 0 1 12-4.9L19 8M19 13a7 7 0 0 1-12 4.9L5 16" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M19 3.5V8h-4.5M5 20.5V16h4.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  sheet: svg('<path d="M6 3h9l4 4v14H6Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M9 11h7M9 15h7M9 7h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  gear: svg('<circle cx="12" cy="12" r="3.2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  info: svg('<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 11v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.4" fill="currentColor"/>'),
  ice: svg('<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  stop: svg('<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/>'),
  camera: svg('<path d="M4 8.5A2 2 0 0 1 6 6.5h2.2l1.4-2h4.8l1.4 2H18a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.6" stroke="currentColor" stroke-width="2" fill="none"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
};
const LEVELS = ["Découverte", "Entraînement", "Maîtrise"];
const LEVEL_N = [6, 7, 8];
const HEART_MS = 30 * 60 * 1000;
const MAX_HEARTS = 5;
const qid = (c, u, i) => c + ":" + u + ":" + i;
function getQ(id) { const [c, u, i] = id.split(":"); const q = C[c] && C[c].units[+u] && C[c].units[+u].q[+i]; return q ? { id, c, u: +u, q } : null; }

/* ------------------------------------------------------------------ état */
const KEY = "bacquest_v1";
const DEFAULT = () => ({
  v: 1, onboarded: false, name: "", specs: [], goal: 30, bacDate: "2027-06-15", startDate: today(),
  zen: false, sound: true, unlockAll: false,
  xp: 0, gems: 50, hearts: MAX_HEARTS, heartsTs: Date.now(), streak: 0, bestStreak: 0, lastDay: null, freezes: 0,
  daily: {}, levels: {}, seen: {}, stats: {}, mistakes: {}, exams: [], badges: [], lessons: 0, perfect: 0,
  quests: { day: null, done: {} }, current: "philo", opts: [], theme: "light", evals: {}, copies: [], ia: { key: "", model: "meta/llama-3.2-90b-vision-instruct" }, examMode: null
});
let S;
function load() {
  try { S = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || "{}")); }
  catch (e) { S = DEFAULT(); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
load();

const userCourses = () => ["philo", ...S.specs, "hg", "es", "anglais", ...(S.opts || []).filter(o => o === "espagnol"), "emc", ...(S.opts || []).filter(o => o !== "espagnol"), "go"].filter(id => C[id]);
function applyTheme() {
  let t = S.theme || "light";
  if (t === "auto") { try { t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; } catch (e) { t = "light"; } }
  document.documentElement.dataset.theme = t;
  const m = document.querySelector("meta[name=theme-color]"); if (m) m.content = t === "dark" ? "#0F1220" : "#2340C8";
}
const lvl = (c, u) => S.levels[c + ":" + u] || 0;

/* cœurs */
function tickHearts() {
  if (S.hearts >= MAX_HEARTS) { S.heartsTs = Date.now(); return; }
  const n = Math.floor((Date.now() - S.heartsTs) / HEART_MS);
  if (n > 0) { S.hearts = Math.min(MAX_HEARTS, S.hearts + n); S.heartsTs += n * HEART_MS; if (S.hearts >= MAX_HEARTS) S.heartsTs = Date.now(); }
}
function loseHeart() {
  if (S.zen) return;
  if (S.hearts >= MAX_HEARTS) S.heartsTs = Date.now();
  S.hearts = Math.max(0, S.hearts - 1);
}
const nextHeartIn = () => Math.max(0, HEART_MS - (Date.now() - S.heartsTs));

/* série (streak) */
function checkStreak() {
  if (!S.lastDay) return;
  const gap = dayNum(today()) - dayNum(S.lastDay);
  if (gap >= 2) {
    const missed = gap - 1;
    if (S.freezes >= missed && S.streak > 0) { S.freezes -= missed; S.lastDay = numDay(dayNum(today()) - 1); toast("🧊 Gel de série utilisé : ta série est sauvée !"); }
    else S.streak = 0;
  }
}
function addXP(n) {
  const t = today();
  S.xp += n; S.daily[t] = (S.daily[t] || 0) + n;
  let extended = false;
  if (S.lastDay !== t) {
    const gap = S.lastDay ? dayNum(t) - dayNum(S.lastDay) : 99;
    S.streak = gap === 1 ? S.streak + 1 : 1;
    S.lastDay = t; extended = true;
    S.bestStreak = Math.max(S.bestStreak, S.streak);
  }
  return extended;
}

/* quêtes du jour */
function quests() {
  if (S.quests.day !== today()) S.quests = { day: today(), done: {}, lessons: 0, correct: 0, perfect: 0 };
  const xpT = S.daily[today()] || 0;
  return [
    { id: "xp", ic: "⚡", t: `Gagner ${S.goal} XP`, cur: Math.min(xpT, S.goal), max: S.goal },
    { id: "les", ic: "📘", t: "Terminer 2 leçons", cur: Math.min(S.quests.lessons || 0, 2), max: 2 },
    { id: "cor", ic: "🎯", t: "Donner 20 bonnes réponses", cur: Math.min(S.quests.correct || 0, 20), max: 20 },
  ];
}
function claimQuests() {
  let got = 0;
  quests().forEach(q => { if (q.cur >= q.max && !S.quests.done[q.id]) { S.quests.done[q.id] = 1; got += 10; } });
  if (got) { S.gems += got; toast(`Quête accomplie : +${got} gemmes`); }
}

/* statistiques par matière */
function recordAnswer(c, id, correct) {
  quests();
  if (window.MI) MI.onAnswer(c, id, correct);
  const st = S.stats[c] || (S.stats[c] = { ok: 0, total: 0 });
  st.total++; if (correct) st.ok++;
  S.seen[id] = (S.seen[id] || 0) + 1;
  if (S.quests.day === today() && correct) S.quests.correct = (S.quests.correct || 0) + 1;
  // répétition espacée (boîtes de Leitner)
  const INT = [1, 2, 4, 8, 16, 32];
  const m = S.mistakes[id];
  if (!correct) S.mistakes[id] = { box: 0, due: dayNum(today()) + 1 };
  else if (m) {
    m.box++;
    if (m.box >= INT.length) delete S.mistakes[id];
    else m.due = dayNum(today()) + INT[m.box];
  }
}
const dueMistakes = () => Object.keys(S.mistakes).filter(id => S.mistakes[id].due <= dayNum(today()) && getQ(id));

/* note estimée */
function estimate(c) {
  if (window.MI) { const e = MI.estimate(c); return e ? e.mid : null; }
  const course = C[c]; if (!course) return null;
  const st = S.stats[c] || { ok: 0, total: 0 };
  const ex = S.exams.filter(e => e.c === c).slice(-3);
  const done = course.units.reduce((a, _, u) => a + Math.min(3, lvl(c, u)), 0);
  const cov = done / (course.units.length * 3);
  let note = null;
  if (st.total >= 10) note = 20 * (st.ok / st.total) * (0.35 + 0.65 * cov);
  const ev = Object.entries(S.evals || {}).filter(([k]) => k.split(":")[0] === c).map(([, v]) => v);
  if (ex.length) {
    const ea = ex.reduce((a, e) => a + e.note, 0) / ex.length;
    note = note == null ? ea : 0.5 * ea + 0.5 * note;
  }
  if (ev.length) {
    const va = ev.reduce((a, v) => a + v, 0) / ev.length;
    note = note == null ? va : 0.7 * note + 0.3 * va;
  }
  return note == null ? null : Math.round(note * 10) / 10;
}
function globalEstimate() {
  if (window.MI) { const g = MI.glob(); return g ? g.mid : null; }
  let s = 0, w = 0;
  userCourses().forEach(c => { const n = estimate(c); if (n != null) { s += n * COEF[c]; w += COEF[c]; } });
  return w ? Math.round(s / w * 10) / 10 : null;
}

/* badges */
const BADGES = [
  { id: "first", e: "🐣", t: "Première leçon", f: () => S.lessons >= 1 },
  { id: "l10", e: "📚", t: "10 leçons", f: () => S.lessons >= 10 },
  { id: "l50", e: "🏛️", t: "50 leçons", f: () => S.lessons >= 50 },
  { id: "s3", e: "🔥", t: "Série de 3 jours", f: () => S.bestStreak >= 3 },
  { id: "s7", e: "🌟", t: "Série de 7 jours", f: () => S.bestStreak >= 7 },
  { id: "s30", e: "👑", t: "Série de 30 jours", f: () => S.bestStreak >= 30 },
  { id: "x500", e: "⚡", t: "500 XP", f: () => S.xp >= 500 },
  { id: "x5000", e: "🚀", t: "5 000 XP", f: () => S.xp >= 5000 },
  { id: "perf", e: "💯", t: "Leçon sans faute", f: () => S.perfect >= 1 },
  { id: "exam", e: "📝", t: "Premier bac blanc", f: () => S.exams.length >= 1 },
  { id: "ex10", e: "🎓", t: "Bac blanc ≥ 10/20", f: () => S.exams.some(e => e.note >= 10) },
  { id: "ex16", e: "🏅", t: "Bac blanc ≥ 16/20", f: () => S.exams.some(e => e.note >= 16) },
  { id: "unit", e: "🏆", t: "Une unité maîtrisée", f: () => Object.values(S.levels).some(v => v >= 3) },
  { id: "all", e: "🌍", t: "Toutes matières tentées", f: () => userCourses().every(c => (S.stats[c] || {}).total > 0) },
  { id: "rev", e: "🔁", t: "10 erreurs corrigées", f: () => (S.fixed || 0) >= 10 },
];
function checkBadges() {
  BADGES.forEach(b => { if (!S.badges.includes(b.id) && b.f()) { S.badges.push(b.id); setTimeout(() => toast(`${b.e} Badge débloqué : ${b.t}`), 600); } });
}

/* ------------------------------------------------------------------ sons */
let AC;
function sound(type) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime;
    const seq = type === "ok" ? [[660, 0], [880, .08]] : type === "bad" ? [[240, 0], [190, .12]] : [[523, 0], [659, .1], [784, .2], [1047, .32]];
    seq.forEach(([f, d]) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type === "bad" ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.18, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + .2);
      o.connect(g).connect(AC.destination); o.start(t + d); o.stop(t + d + .22);
    });
  } catch (e) { }
}

/* ------------------------------------------------------------------ mascotte (Félix le renard, v2) */
function mascot(mood = "happy", size = 110) {
  const D = "#1E2233";
  let eyes, mouth, brows = "";
  if (mood === "cheer") {
    eyes = `<path d="M37 57 q7 -9 14 0" stroke="${D}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M69 57 q7 -9 14 0" stroke="${D}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    mouth = `<path d="M52 79 q8 11 16 0 z" fill="${D}"/><path d="M55.5 82.5 q4.5 4 9 0" fill="#FF7A8A"/>`;
  } else if (mood === "sad") {
    eyes = `<ellipse cx="44" cy="58" rx="5" ry="6" fill="${D}"/><ellipse cx="76" cy="58" rx="5" ry="6" fill="${D}"/><circle cx="45.5" cy="56" r="1.8" fill="#fff"/><circle cx="77.5" cy="56" r="1.8" fill="#fff"/>`;
    brows = `<path d="M36 48 l12 -4 M84 48 l-12 -4" stroke="${D}" stroke-width="3.2" stroke-linecap="round"/>`;
    mouth = `<path d="M53 84 q7 -6 14 0" stroke="${D}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  } else {
    eyes = `<ellipse cx="44" cy="57" rx="6" ry="7.5" fill="${D}"/><ellipse cx="76" cy="57" rx="6" ry="7.5" fill="${D}"/><circle cx="46.2" cy="54" r="2.4" fill="#fff"/><circle cx="78.2" cy="54" r="2.4" fill="#fff"/>`;
    mouth = `<path d="M54 79 q6 6 12 0" stroke="${D}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  return `<svg class="mascot" viewBox="0 0 120 130" width="${size}" height="${Math.round(size * 130 / 120)}" aria-hidden="true">
  <ellipse cx="60" cy="126" rx="36" ry="4" fill="#000" opacity=".1"/>
  <path d="M86 122 C108 120 118 98 110 78 C106 92 96 98 86 98 Z" fill="#FF8A3D"/><path d="M110 78 C114 88 112 98 106 106 C104 96 106 86 110 78 Z" fill="#FFF4E8"/>
  <path d="M28 128 C28 106 42 94 60 94 C78 94 92 106 92 128 Z" fill="#2340C8"/>
  <path d="M46 96 C50 104 70 104 74 96" stroke="#172C8F" stroke-width="3" fill="none"/>
  <path d="M53 102 v10 M67 102 v10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M24 44 C18 28 20 12 28 5 C38 8 48 18 52 28 Z" fill="#F06A20"/><path d="M30 34 C27 25 28 17 31 12 C37 16 42 22 44 28 Z" fill="#FFD3B5"/>
  <path d="M96 44 C102 28 100 12 92 5 C82 8 72 18 68 28 Z" fill="#F06A20"/><path d="M90 34 C93 25 92 17 89 12 C83 16 78 22 76 28 Z" fill="#FFD3B5"/>
  <path d="M60 20 C86 20 104 36 104 56 C104 76 86 92 60 98 C34 92 16 76 16 56 C16 36 34 20 60 20 Z" fill="#FF8A3D"/>
  <path d="M60 66 C68 62 84 60 98 66 C96 80 80 92 60 98 C40 92 24 80 22 66 C36 60 52 62 60 66 Z" fill="#FFF4E8"/>
  ${brows}${eyes}
  <path d="M54.5 70 Q60 66 65.5 70 Q63 76 60 76.5 Q57 76 54.5 70 Z" fill="${D}"/>
  ${mouth}
  <ellipse cx="31" cy="71" rx="6" ry="3.6" fill="#FF6B81" opacity=".35"/><ellipse cx="89" cy="71" rx="6" ry="3.6" fill="#FF6B81" opacity=".35"/>
  <g transform="rotate(-38 90 22)"><rect x="80" y="18" width="24" height="7" rx="1.5" fill="#FFE94A"/><path d="M104 18 l7 3.5 -7 3.5 z" fill="#F5D7A1"/><path d="M109 20.2 l2 1.3 -2 1.3 z" fill="${D}"/><rect x="77" y="18" width="4" height="7" rx="1.2" fill="#FF7A8A"/></g>
</svg>`;
}

function redGrade(text, good, big) {
  return `<div class="grade ${good ? "" : "low"} ${big ? "big" : ""}"><svg viewBox="0 0 150 100" aria-hidden="true"><path d="M24 58 C16 22 70 8 112 16 C146 26 148 78 104 90 C64 102 18 92 20 54 C22 42 34 34 46 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg><span>${text}</span></div>`;
}

/* ------------------------------------------------------------------ UI génériques */
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600); }
function modal(html, onMount) {
  const root = $("#modal-root");
  root.innerHTML = `<div class="ov"><div class="box">${html}</div></div>`;
  const ov = $(".ov", root);
  ov.addEventListener("click", e => { if (e.target === ov) closeModal(); });
  onMount && onMount($(".box", root));
}
function closeModal() { $("#modal-root").innerHTML = ""; }
function ring(p, color = "#FF9F1C", inner = "") {
  const r = 22, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 54 54"><circle cx="27" cy="27" r="${r}" stroke="#E7E4F0" stroke-width="6" fill="none"/>
  <circle cx="27" cy="27" r="${r}" stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, p))}" transform="rotate(-90 27 27)"/>
  <text x="27" y="32" text-anchor="middle" font-size="15" font-weight="800" fill="#1E2233">${inner}</text></svg>`;
}

/* ------------------------------------------------------------------ routeur (hash) */
const go = (h) => { location.hash = h; };            // empile (bouton retour Android)
const swap = (h) => { const same = location.hash === "#" + h; location.replace("#" + h); if (same) render(); }; // remplace (onglets) ; hashchange rend la page
const back = () => { if (history.length > 1) history.back(); else swap("home"); };
window.addEventListener("hashchange", render);

function render() {
  applyTheme();
  if (window.MI) MI.invalidate();
  tickHearts(); checkStreak(); save();
  if (!S.onboarded) return renderOnboarding();
  const [route, a, b] = (location.hash.slice(1) || "home").split("/");
  closeModal();
  document.title = S.examMode ? "BQ:LOCK" : "Momento";
  if (S.examMode && route !== "examen") return swap("examen");
  if (!S.toured && route !== "tour") return swap("tour");
  if (window.EXTRA_ROUTES && EXTRA_ROUTES[route]) return EXTRA_ROUTES[route](...(location.hash.slice(1).split("/").slice(1)));
  if (route !== "lesson" && L && !L.finished) L = null;
  if (route !== "exam" && E && !E.finished) { clearInterval(E.timer); E = null; }
  switch (route) {
    case "lesson": return L ? renderLesson() : swap("home");
    case "exam": return E ? renderExam() : swap("review");
    case "fiche": return renderFiche(a, +b);
    case "library": return renderLibrary(a);
    case "review": return renderShell("review", renderReview);
    case "plan": return renderShell("plan", renderPlan);
    case "profile": return renderShell("profile", renderProfile);
    case "settings": return renderSettings();
    case "info": return renderInfo();
    default: return renderShell("home", renderHome);
  }
}

function topbar() {
  const c = C[S.current] || C[userCourses()[0]];
  return `<div class="top">
    <button class="subj-chip" id="subjBtn">${mono(c.id, 34)}<span class="n">${esc(c.short || c.name)}</span>${IC.chev}</button>
    <div class="grow"></div>
    <div class="stat fire ${S.lastDay === today() ? "" : "off"}" title="Série">${IC.flame}<span>${S.streak}</span></div>
    <div class="stat gem" title="Gemmes">${IC.gem}<span>${S.gems}</span></div>
    <button class="stat heart" id="heartBtn" title="Cœurs">${IC.heart}<span>${S.zen ? "∞" : S.hearts}</span></button>
  </div>`;
}
function renderShell(tab, fn) {
  const tabs = [["home", IC.home, "Apprendre"], ["review", IC.target, "Réviser"], ["plan", IC.cal, "Planning"], ["profile", IC.user, "Profil"]];
  app.innerHTML = topbar() + `<div class="scroll" id="main"></div>
  <nav class="tabs">${tabs.map(([id, i, t]) => `<button data-tab="${id}" class="${id === tab ? "on" : ""}"><span class="i">${i}</span>${t}</button>`).join("")}</nav>`;
  $$(".tabs button").forEach(b => b.onclick = () => swap(b.dataset.tab));
  $("#subjBtn").onclick = subjectPicker;
  $("#heartBtn").onclick = heartsModal;
  fn($("#main"));
}
function subjectPicker() {
  modal(`<h2>Choisis ta matière</h2>
    ${userCourses().map(id => { const c = C[id]; const d = c.units.reduce((a, _, u) => a + Math.min(3, lvl(id, u)), 0), t = c.units.length * 3;
    return `<button class="list-item ${id === S.current ? "on" : ""}" data-id="${id}">${mono(id, 40)}<span class="grow"><b>${esc(c.name)}</b><br><span class="small mut">${c.cat === "spe" ? "Spécialité" : "Tronc commun"}, coef. ${COEF[id]}</span></span><span class="pct">${Math.round(100 * d / t)} %</span></button>`; }).join("")}`,
    box => $$("[data-id]", box).forEach(b => b.onclick = () => { S.current = b.dataset.id; save(); closeModal(); swap("home"); }));
}
function heartsModal() {
  tickHearts();
  const m = Math.ceil(nextHeartIn() / 60000);
  modal(`<div class="center"><div class="hearts-row">${S.zen ? `<span class="big-inf">∞</span>` : Array.from({ length: MAX_HEARTS }, (_, i) => i < S.hearts ? IC.heart : IC.heartO).join("")}</div>
    <h2>${S.zen ? "Mode zen activé" : S.hearts >= MAX_HEARTS ? "Cœurs au maximum" : "Prochain cœur dans " + m + " min"}</h2>
    <p class="mut">Chaque erreur en leçon coûte un cœur. Ils se rechargent tout seuls (1 toutes les 30 min). Les révisions te font regagner des cœurs.</p></div>
    ${!S.zen && S.hearts < MAX_HEARTS ? `<button class="btn" id="refill">Recharger pour 350 gemmes</button><button class="btn ghost" id="prac">Réviser pour regagner un cœur</button>` : ""}
    <button class="btn ghost" id="cl" style="margin-top:12px">Fermer</button>`, box => {
    $("#cl", box).onclick = closeModal;
    const r = $("#refill", box); if (r) r.onclick = () => { if (S.gems < 350) return toast("Il te faut 350 gemmes"); S.gems -= 350; S.hearts = MAX_HEARTS; save(); closeModal(); render(); };
    const p = $("#prac", box); if (p) p.onclick = () => { closeModal(); startPractice("mix"); };
  });
}

/* ------------------------------------------------------------------ Accueil : parcours */
function nextLessonOf(c) {
  const units = C[c].units;
  for (let u = 0; u < units.length; u++) if (lvl(c, u) < 3) return { u, l: lvl(c, u) };
  return null;
}
const unitOpen = (c, u) => S.unlockAll || u === 0 || lvl(c, u - 1) >= 3;

function renderHome(main) {
  if (!userCourses().includes(S.current)) S.current = userCourses()[0];
  const c = C[S.current];
  const qs = quests(); const xpT = S.daily[today()] || 0;
  const nx = nextLessonOf(S.current);
  const offs = [0, 54, 72, 54, 0, -54, -72, -54];
  let k = 0;
  let html = `
  <button class="card tap daily" id="dailyCard">
    <div class="row"><b class="grow">Objectif du jour</b><span class="mut small strong">${Math.min(xpT, 9999)} / ${S.goal} XP</span></div>
    <div class="hl-track"><i style="width:${Math.min(100, 100 * xpT / S.goal)}%"></i></div>
    <div class="small mut">${xpT >= S.goal ? "Objectif atteint" : `Encore ${Math.max(0, S.goal - xpT)} XP`}, ${qs.filter(q => S.quests.done[q.id]).length} quête${qs.filter(q => S.quests.done[q.id]).length > 1 ? "s" : ""} sur 3 accomplie${qs.filter(q => S.quests.done[q.id]).length > 1 ? "s" : ""}</div></button>`;
  if (window.MI) html = MI.homeCard() + html;
  const due = dueMistakes().length;
  if (due && !window.MI) html += `<button class="card tap row due" id="dueCard"><span class="sq red">${IC.repeat}</span><div class="grow"><b>${due} erreur${due > 1 ? "s" : ""} à revoir</b><div class="small mut">Les revoir au bon moment les fixe en mémoire.</div></div>${IC.right}</button>`;
  c.units.forEach((unit, u) => {
    const open = unitOpen(S.current, u);
    html += `<div class="unit-banner ${open ? "" : "locked"}" style="${tints(c.color)}">
      <div class="tab">${u + 1}</div>
      <div class="grow"><div class="t">${esc(unit.d || "Unité " + (u + 1))}</div><div class="h">${esc(unit.t)}</div>${window.MI ? MI.pill(S.current, u) : ""}${open ? "" : `<div class="t lockmsg">Termine l'unité ${u} pour l'ouvrir</div>`}</div>
      <button class="fiche" data-fiche="${u}" aria-label="Fiche de cours">${IC.book}</button></div><div class="path">`;
    for (let l = 0; l < 3; l++) {
      const done = lvl(S.current, u) > l;
      const isCur = nx && nx.u === u && nx.l === l && open;
      const avail = open && lvl(S.current, u) >= l;
      const cls = done ? "done" : isCur ? "cur" : avail ? "open" : "";
      const icon = done ? (l === 2 ? IC.crown : IC.check) : avail ? [IC.star, IC.pen, IC.crown][l] : IC.lock;
      html += `<button class="node ${cls} ${done && l === 2 ? "gold" : ""}" style="--x:${offs[k++ % 8]}px" data-u="${u}" data-l="${l}" aria-label="Leçon ${l + 1}">${icon}${isCur ? `<span class="bubble">${S.lessons ? "Leçon " + (l + 1) + " : à toi !" : "Commencer ici"}</span>` : ""}</button>`;
    }
    html += `</div>`;
  });
  html += `<div class="center endpath">${mascot(nx ? "happy" : "cheer", 84)}<p class="mut small">${nx ? "Encore " + (c.units.length * 3 - c.units.reduce((a, _, u) => a + lvl(S.current, u), 0)) + " leçons dans cette matière." : "Matière terminée ! Passe en mode bac blanc pour t'évaluer."}</p></div>`;
  main.innerHTML = html;
  $("#dailyCard").onclick = questsModal;
  if (window.MI) MI.bindHome(main);
  const dc = $("#dueCard"); if (dc) dc.onclick = () => startPractice("mistakes");
  $$("[data-fiche]", main).forEach(b => b.onclick = () => go(`fiche/${S.current}/${b.dataset.fiche}`));
  $$(".node", main).forEach(b => b.onclick = () => nodePopup(+b.dataset.u, +b.dataset.l));
  const cur = $(".node.cur", main);
  const progTodo = window.MI && $(".card.prog", main) && $(".pg-item:not(.done)", main);
  if (cur && !progTodo && !$("#tcHome", main)) setTimeout(() => cur.scrollIntoView({ block: "center" }), 30);
  if (pendingNoHearts) { pendingNoHearts = false; noHearts(); }
}
function nodePopup(u, l) {
  const c = C[S.current], unit = c.units[u];
  const open = unitOpen(S.current, u), avail = open && lvl(S.current, u) >= l, done = lvl(S.current, u) > l;
  modal(`<div class="tag" style="${tints(c.color)}">Unité ${u + 1}, leçon ${l + 1} sur 3 : ${LEVELS[l].toLowerCase()}</div>
    <h2 style="margin-top:8px">${esc(unit.t)}</h2>
    <p class="mut">${avail ? (done ? "Déjà réussie. Refaire la leçon renforce ta mémoire (et rapporte de l'XP)." : `${Math.min(LEVEL_N[l], unit.q.length)} questions, environ ${10 + LEVEL_N[l]} XP à gagner.`) : open ? "Termine d'abord la leçon précédente de cette unité." : "Unité verrouillée : termine l'unité précédente (ou active « Tout débloquer » dans les réglages)."}</p>
    ${avail ? `<button class="btn" id="startL">${done ? "Refaire" : "Commencer"}</button>` : ""}
    <button class="btn ghost" id="ficheL">${IC.book} Cours, fiche de révision et vidéo</button>
    <button class="btn ghost" id="evalL">Évaluation notée sur 20${(S.evals || {})[S.current + ":" + u] != null ? ` (meilleure note : ${String(S.evals[S.current + ":" + u]).replace(".", ",")})` : ""}</button>`, box => {
    $("#evalL", box).onclick = () => { closeModal(); startExam(S.current, u); };
    const s = $("#startL", box); if (s) s.onclick = () => { closeModal(); startLesson(S.current, u, l); };
    $("#ficheL", box).onclick = () => { closeModal(); go(`fiche/${S.current}/${u}`); };
  });
}
function questsModal() {
  claimQuests(); save();
  const qs = quests();
  modal(`<h2>Quêtes du jour</h2><p class="mut small">Chaque quête accomplie rapporte 10 gemmes. Nouvelles quêtes demain.</p>
  ${qs.map(q => `<div class="card"><div class="row"><b class="grow">${q.t}</b>${S.quests.done[q.id] ? `<span class="okmark">${IC.check}</span>` : `<span class="small mut">${q.cur}/${q.max}</span>`}</div>
  <div class="pbar ${S.quests.done[q.id] ? "ok" : ""}" style="margin-top:8px"><i style="width:${100 * q.cur / q.max}%"></i></div></div>`).join("")}
  <button class="btn ghost" id="cl">Fermer</button>`, box => $("#cl", box).onclick = closeModal);
}

/* ------------------------------------------------------------------ Fiches */
function fmtF(str) {
  let h = fmt(str).replace(/<b>/g, '<b class="kw">').replace(/`([^`]+)`/g, "<code>$1</code>");
  h = h.replace(/(\b[Ee]x(?:\.|emple)\s?:\s?)(.*?)(?=\)|$)/g, '<span class="exg">$1$2</span>');
  return h;
}
function ficheHTML(lines) {
  let h = "", inList = false;
  const close = () => { if (inList) { h += "</ul>"; inList = false; } };
  (lines || []).forEach(line => {
    const p = line.slice(0, 2);
    if (p === "- ") { if (!inList) { h += "<ul>"; inList = true; } h += `<li>${fmtF(line.slice(2))}</li>`; return; }
    close();
    if (p === "# ") h += `<h2>${fmt(line.slice(2))}</h2>`;
    else if (p === "> ") h += `<blockquote>${fmtF(line.slice(2))}</blockquote>`;
    else if (p === "! ") h += `<div class="key">${fmtF(line.slice(2))}</div>`;
    else if (p === "= ") h += `<div class="formula">${esc(line.slice(2))}</div>`;
    else if (p === "? ") h += `<div class="meth">${fmtF(line.slice(2))}</div>`;
    else h += `<p>${fmtF(line)}</p>`;
  });
  close();
  return h;
}
const LEGEND = `<div class="legend"><span><i style="background:var(--kw)"></i>Notion importante</span><span><i style="background:var(--exg)"></i>Exemple</span><span><i style="background:var(--hl)"></i>À retenir</span></div>`;
/* fiche de révision : synthèse construite à partir du cours */
function revisionHTML(cid, u) {
  const unit = C[cid].units[u], f = unit.f || [];
  const strip = t => t.replace(/\*\*|`/g, "").replace(/(^|[\s(«])_(.+?)_(?=[\s.,;:!?)»]|$)/g, "$1$2");
  const keys = f.filter(l => l.startsWith("! ")).map(l => l.slice(2));
  const notions = []; f.join(" ").replace(/\*\*(.+?)\*\*/g, (_, t) => { if (!notions.includes(t) && t.length < 40) notions.push(t); return _; });
  const pts = f.filter(l => l.startsWith("- ")).map(l => {
    let t = l.slice(2).replace(/\s*\b[Ee]x(?:\.|emple)\s?:.*$/, "").replace(/\s*\($/, "").trim();
    const cut = t.search(/[.;](\s|$)/); if (cut > 40) t = t.slice(0, cut + 1);
    return t.length > 170 ? t.slice(0, 167).replace(/\s\S*$/, "") + "…" : t;
  }).slice(0, 8);
  const forms = f.filter(l => l.startsWith("= ")).map(l => l.slice(2));
  const exs = []; f.forEach(l => { const m = strip(l).match(/\b[Ee]x(?:\.|emple)\s?:\s?(.*?)(?=\)|$)/); if (m && m[1].trim()) exs.push(m[1].trim().replace(/\.$/, "")); });
  const ans = q => q[0] === "m" || q[0] === "t" ? q[2][q[3]] : q[0] === "v" ? (q[2] ? "Vrai" : "Faux") : q[0] === "n" ? MathAns.pretty(MathAns.answer(q)) + (q[4] && q[4].u ? " " + q[4].u : "") : q[2].map(p => p[0] + " → " + p[1]).join(" ; ");
  const cards = unit.q.slice(0, 8).map(q => `<button class="flash"><div class="fq">${fmt(q[1].replace("___", "…"))}</div><div class="fa">${fmt(ans(q))}</div><div class="hint">Touche pour voir la réponse</div></button>`).join("");
  return `<div class="rev">
    ${keys.length ? `<h3>L'essentiel</h3>${keys.map(k => `<div class="key">${fmtF(k)}</div>`).join("")}` : ""}
    ${notions.length ? `<h3>Notions clés</h3><div class="chipz">${notions.slice(0, 18).map(n => `<span>${esc(strip(n))}</span>`).join("")}</div>` : ""}
    ${pts.length ? `<h3>Points à retenir</h3><ul class="pts">${pts.map(t => `<li>${fmtF(t)}</li>`).join("")}</ul>` : ""}
    ${forms.length ? `<h3>Formules et repères</h3>${forms.map(x => `<div class="formula">${esc(x)}</div>`).join("")}` : ""}
    ${exs.length ? `<h3>Exemples à citer</h3><ul class="pts">${exs.slice(0, 8).map(x => `<li class="exg">${esc(x)}</li>`).join("")}</ul>` : ""}
    <h3>Je me teste</h3>${cards}</div>`;
}
function videoCard(cid, u) {
  const v = (window.VIDEOS || {})[cid + ":" + u];
  if (!v) return "";
  return `<div class="vlabel">Vidéo pour comprendre ce cours</div><a class="video" href="https://www.youtube.com/watch?v=${esc(v[0])}" target="_blank" rel="noopener">
    <span class="thumb"><img src="https://i.ytimg.com/vi/${esc(v[0])}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span class="play"></span><span class="dur">${esc(v[3])}</span></span>
    <span class="grow"><span class="vt">${esc(v[1])}</span><span class="vc">${esc(v[2])} · YouTube</span></span></a>`;
}
function sourcesHTML(cid) {
  const S2 = window.SOURCES || {}; const list = (S2[cid] || []).concat(S2._all || []);
  if (!list.length) return "";
  return `<h2>Pour aller plus loin</h2><div class="srcs">${list.map(([t, a, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(t)}<span>${esc(a)}</span></a>`).join("")}</div>`;
}
let FT = "cours";
function renderFiche(cid, u) {
  const c = C[cid], unit = c && c.units[u];
  if (!unit) return swap("home");
  const key = cid + ":" + u, best = (S.evals || {})[key];
  const body = FT === "rev" ? revisionHTML(cid, u) : LEGEND + ficheHTML(unit.f);
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button>${mono(cid, 30)}<b class="grow">${esc(c.name)}, unité ${u + 1}</b></div>
    <div class="lbody fiche paper"><h1 class="ftitle">${esc(unit.t)}</h1>${unit.d ? `<div class="fsub">${esc(unit.d)}</div>` : ""}${window.MI ? `<div class="fmast">${MI.pill(cid, u)}<span class="small mut">La maîtrise monte avec tes réponses, pas avec la lecture.</span></div>` : ""}
    <div class="ftabs"><button data-ft="cours" class="${FT === "cours" ? "on" : ""}">Cours complet</button><button data-ft="rev" class="${FT === "rev" ? "on" : ""}">Fiche de révision</button></div>
    ${videoCard(cid, u)}
    ${body}
    <div class="evalbox">${best == null ? "" : redGrade(String(best).replace(".", ","), best >= 10)}<div class="grow"><b>Évaluation notée</b><span class="small mut">${Math.min(10, unit.q.length)} questions sans aide, note sur 20.${best == null ? "" : " Ta meilleure note est affichée."}</span></div></div>
    ${(unit.x || []).map((x, k) => `<button class="card tap row exo-card" data-exo="${k}"><span class="sq blue">${IC.pen}</span><div class="grow"><b>Exercice corrigé pas à pas</b><div class="small mut">${esc(x.t)} · ${x.s.length} étapes${(S.exos || {})[cid + ":" + u + ":" + k] != null ? " · fait : " + S.exos[cid + ":" + u + ":" + k] + "/" + x.s.length : ""}</div></div>${IC.right}</button>`).join("")}
    <button class="btn" id="evalU">Passer l'évaluation</button>
    ${unitOpen(cid, u) ? `<button class="btn ghost" id="go">S'entraîner sur cette unité</button>` : ""}
    <div class="row" style="margin-top:12px">${u > 0 ? `<button class="btn ghost" id="prev">Unité ${u}</button>` : ""}${u < c.units.length - 1 ? `<button class="btn ghost" id="next" style="margin-top:0">Unité ${u + 2}</button>` : ""}</div>
    ${sourcesHTML(cid)}
    </div></div>`;
  $("#bk").onclick = back;
  $$("[data-ft]").forEach(b => b.onclick = () => { FT = b.dataset.ft; const sc = $(".lbody").scrollTop; renderFiche(cid, u); $(".lbody").scrollTop = Math.min(sc, 200); });
  $$(".flash").forEach(b => b.onclick = () => b.classList.toggle("open"));
  $("#evalU").onclick = () => startExam(cid, u);
  $$("[data-exo]").forEach(b => b.onclick = () => go(`exo/${cid}/${u}/${b.dataset.exo}`));
  const g = $("#go"); if (g) g.onclick = () => { S.current = cid; startLesson(cid, u, Math.min(2, lvl(cid, u)), true); };
  const p = $("#prev"); if (p) p.onclick = () => swap(`fiche/${cid}/${u - 1}`);
  const n = $("#next"); if (n) n.onclick = () => swap(`fiche/${cid}/${u + 1}`);
}
function renderLibrary(cid) {
  const ids = cid && C[cid] ? [cid] : userCourses();
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">Fiches de cours</b></div>
   <div class="lbody">${ids.map(id => `<h3 class="libh">${mono(id, 28)} ${esc(C[id].name)}</h3>` + C[id].units.map((un, u) =>
    `<button class="list-item" data-c="${id}" data-u="${u}"><span class="num" style="${tints(C[id].color)}">${u + 1}</span><span class="grow"><b>${esc(un.t)}</b><br><span class="small mut">${esc(un.d || "")}</span></span>${lvl(id, u) >= 3 ? `<span class="okmark">${IC.check}</span>` : ""}</button>`).join("")).join("")}</div></div>`;
  $("#bk").onclick = back;
  $$("[data-c]").forEach(b => b.onclick = () => go(`fiche/${b.dataset.c}/${b.dataset.u}`));
}

/* ------------------------------------------------------------------ Leçons */
let L = null;
let pendingNoHearts = false;
function buildItems(ids) { return ids.map(getQ).filter(Boolean); }
function poolForUnit(c, u) { return C[c].units[u].q.map((_, i) => qid(c, u, i)); }
function choose(ids, n) {
  return shuffle(ids).sort((a, b) => (S.seen[a] || 0) - (S.seen[b] || 0) + (S.mistakes[b] ? 1 : 0) - (S.mistakes[a] ? 1 : 0)).slice(0, n);
}
function startLesson(c, u, l, fromFiche) {
  tickHearts();
  if (!S.zen && S.hearts <= 0) return noHearts();
  const ids = choose(poolForUnit(c, u), LEVEL_N[l]);
  L = { mode: "lesson", c, u, l, queue: buildItems(shuffle(ids)), total: ids.length, okFirst: 0, answered: 0, combo: 0, t0: Date.now(), wrongIds: new Set() };
  go("lesson");
}
function startPractice(kind) {
  let ids = [];
  if (kind === "mistakes") ids = dueMistakes().slice(0, 12);
  if (!ids.length) {
    const all = [];
    userCourses().forEach(c => C[c].units.forEach((un, u) => { if (lvl(c, u) > 0 || u === 0) un.q.forEach((_, i) => all.push(qid(c, u, i))); }));
    ids = choose(all, 10);
    if (kind === "mistakes") toast("Aucune erreur à revoir : entraînement express !");
  }
  L = { mode: "practice", kind, queue: buildItems(shuffle(ids)), total: ids.length, okFirst: 0, answered: 0, combo: 0, t0: Date.now(), wrongIds: new Set() };
  go("lesson");
}
function noHearts() {
  modal(`<div class="center">${mascot("sad", 100)}<h2>Plus de cœurs !</h2><p class="mut">Prochain cœur dans ${Math.ceil(nextHeartIn() / 60000)} min. Révise pour en regagner un tout de suite, ou relis tes fiches.</p></div>
  <button class="btn" id="prac">Réviser pour regagner un cœur</button><button class="btn ghost" id="refill">Recharger pour 350 gemmes</button><button class="btn ghost" id="cl">Plus tard</button>`, box => {
    $("#prac", box).onclick = () => { closeModal(); startPractice("mix"); };
    $("#refill", box).onclick = () => { if (S.gems < 350) return toast("Il te faut 350 gemmes"); S.gems -= 350; S.hearts = MAX_HEARTS; save(); closeModal(); render(); };
    $("#cl", box).onclick = closeModal;
  });
}

const TYPE_LABEL = { m: "Choisis la bonne réponse", v: "Vrai ou faux ?", t: "Complète la phrase", p: "Associe les paires", n: "Calcule et écris ta réponse" };
const qExpl = q => q[0] === "m" || q[0] === "t" ? q[4] : q[3];
const MATH_KEYS = [["x", "x"], ["²", "^2"], ["^", "^"], ["√", "√("], ["π", "π"], ["(", "("], [")", ")"], ["/", "/"], ["−", "-"], [";", ";"], ["e", "e^("], ["ln", "ln("]];
function renderLesson() {
  if (!L.queue.length) return finishLesson();
  const item = L.queue[0];
  const done = L.total - L.queue.length;
  app.innerHTML = `<div class="lesson">
    <div class="lhead"><button class="x" id="quit" aria-label="Quitter">${IC.close}</button><div class="pbar"><i style="width:${100 * Math.min(1, done / L.total)}%"></i></div>
    <span class="stat heart">${IC.heart}<span>${L.mode === "lesson" && !S.zen ? S.hearts : "∞"}</span></span></div>
    <div class="lbody paper" id="qbody"></div>
    <div class="lfoot"><button class="btn" id="check" disabled>Vérifier</button></div>
    <div class="sheet" id="sheet"></div></div>`;
  $("#quit").onclick = () => modal(`<div class="center">${mascot("sad", 90)}<h2>Tu veux vraiment arrêter ?</h2><p class="mut">Ta progression dans cette leçon sera perdue.</p></div>
    <button class="btn" id="stay">Continuer la leçon</button><button class="btn ghost danger" id="leave">Quitter la leçon</button>`, box => {
    $("#stay", box).onclick = closeModal; $("#leave", box).onclick = () => { closeModal(); L = null; back(); };
  });
  const body = $("#qbody");
  const w = mountQuestion(item, body, ready => { const b = $("#check"); b.disabled = !ready; });
  $("#check").onclick = () => {
    const correct = w.check();
    answerFeedback(item, correct, w);
  };
  if (item.q[0] === "p") $(".lfoot").style.display = "none";
  w.onAuto = correct => answerFeedback(item, correct, w);
}

function mountQuestion(item, body, setReady) {
  const q = item.q, type = q[0];
  const c = C[item.c];
  const head = `<div class="qtype"><span class="dot" style="background:${c.color}"></span>${TYPE_LABEL[type]}</div>`;
  const w = { onAuto: null };
  if (type === "m") {
    const order = shuffle(q[2].map((_, i) => i));
    body.innerHTML = head + `<div class="prompt">${fmt(q[1])}</div>` + order.map((i, k) => `<button class="opt" data-i="${i}"><span class="k">${"ABCDEF"[k]}</span><span class="ot">${fmt(q[2][i])}</span></button>`).join("");
    let sel = null;
    $$(".opt", body).forEach(b => b.onclick = () => { if (w.locked) return; $$(".opt", body).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = +b.dataset.i; setReady(true); });
    w.check = () => { w.locked = true; $$(".opt", body).forEach(b => { if (+b.dataset.i === q[3]) b.classList.add("right"); else if (+b.dataset.i === sel) b.classList.add("wrong"); }); return sel === q[3]; };
    w.answer = () => q[2][q[3]];
    w.given = () => sel == null ? "—" : q[2][sel];
  } else if (type === "v") {
    body.innerHTML = head + `<div class="prompt">${fmt(q[1])}</div><div class="vf"><button class="opt" data-v="1">Vrai</button><button class="opt" data-v="0">Faux</button></div>`;
    let sel = null;
    $$(".opt", body).forEach(b => b.onclick = () => { if (w.locked) return; $$(".opt", body).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b.dataset.v === "1"; setReady(true); });
    w.check = () => { w.locked = true; $$(".opt", body).forEach(b => { const v = b.dataset.v === "1"; if (v === q[2]) b.classList.add("right"); else if (v === sel) b.classList.add("wrong"); }); return sel === q[2]; };
    w.answer = () => q[2] ? "Vrai" : "Faux";
    w.given = () => sel == null ? "—" : sel ? "Vrai" : "Faux";
  } else if (type === "t") {
    const parts = q[1].split("___");
    const order = shuffle(q[2].map((_, i) => i));
    body.innerHTML = head + `<div class="blank-sentence">${fmt(parts[0])}<span class="blank" id="blank">&nbsp;</span>${fmt(parts[1] || "")}</div>
      <div class="chips">${order.map(i => `<button class="chip" data-i="${i}">${esc(q[2][i])}</button>`).join("")}</div>`;
    let sel = null;
    $$(".chip", body).forEach(b => b.onclick = () => { if (w.locked) return; $$(".chip", body).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = +b.dataset.i; $("#blank", body).textContent = q[2][sel]; setReady(true); });
    w.check = () => { w.locked = true; const bl = $("#blank", body); bl.classList.add(sel === q[3] ? "good" : "bad"); return sel === q[3]; };
    w.answer = () => q[2][q[3]];
    w.given = () => sel == null ? "—" : q[2][sel];
  } else if (type === "n") {
    const o = q[4] || {};
    const keys = MATH_KEYS.filter(([l]) => o.kb === "num" ? ["−", "/", "^", "(", ")", "√", "π"].includes(l) : true);
    body.innerHTML = head + `<div class="prompt">${fmt(q[1])}</div>
      <div class="nin"><input class="field" id="nAns" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${/\{/.test(MathAns.answer(q)) ? "ex. 2 ; -3" : "Ta réponse"}" aria-label="Ta réponse">${o.u ? `<span class="unit">${esc(o.u)}</span>` : ""}</div>
      <div class="mkeys">${keys.map(([l, v]) => `<button class="mk" data-v="${esc(v)}" aria-label="Insérer ${esc(l)}">${esc(l)}</button>`).join("")}</div>
      <div class="small mut nhint">Virgule ou point, fractions (7/2), puissances (x^2). Plusieurs solutions : sépare-les par « ; ».</div>`;
    const inp = $("#nAns", body);
    const upd = () => setReady(!!inp.value.trim());
    inp.oninput = upd;
    inp.onkeydown = e => { if (e.key === "Enter" && inp.value.trim() && !w.locked) { e.preventDefault(); const b = $("#check"); if (b && !b.disabled) b.click(); } };
    $$(".mk", body).forEach(b => b.onclick = () => {
      if (w.locked) return;
      const v = b.dataset.v, a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + v + inp.value.slice(z); inp.focus(); inp.setSelectionRange(a + v.length, a + v.length); upd();
    });
    setTimeout(() => inp.focus(), 60);
    w.check = () => { w.locked = true; inp.readOnly = true; const ok = MathAns.check(inp.value, q); inp.classList.add(ok ? "good" : "bad"); return ok; };
    w.answer = () => MathAns.pretty(MathAns.answer(q)) + (o.u ? " " + o.u : "");
    w.given = () => inp.value.trim() || "—";
  } else if (type === "p") {
    const pairs = q[2];
    const L1 = shuffle(pairs.map((_, i) => i)), R1 = shuffle(pairs.map((_, i) => i));
    body.innerHTML = head + `<div class="prompt">${fmt(q[1])}</div><div class="pairs">` +
      L1.map((li, k) => `<button class="opt" data-s="L" data-i="${li}">${esc(pairs[li][0])}</button><button class="opt" data-s="R" data-i="${R1[k]}">${esc(pairs[R1[k]][1])}</button>`).join("") + `</div>`;
    let selL = null, selR = null, matched = 0; w.mistake = false;
    const tryMatch = () => {
      if (selL == null || selR == null) return;
      const bl = $(`[data-s=L][data-i="${selL}"]`, body), br = $(`[data-s=R][data-i="${selR}"]`, body);
      if (pairs[selL][1] === pairs[selR][1]) { bl.classList.add("matched"); br.classList.add("matched"); matched++; sound("ok"); }
      else { w.mistake = true; [bl, br].forEach(x => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake", "sel"), 400); }); sound("bad"); }
      bl.classList.remove("sel"); br.classList.remove("sel"); selL = selR = null;
      if (matched === pairs.length) setTimeout(() => w.onAuto && w.onAuto(!w.mistake), 250);
    };
    $$(".opt", body).forEach(b => b.onclick = () => {
      if (b.classList.contains("matched")) return;
      $$(`[data-s=${b.dataset.s}]`, body).forEach(x => x.classList.remove("sel"));
      b.classList.add("sel");
      if (b.dataset.s === "L") selL = +b.dataset.i; else selR = +b.dataset.i;
      tryMatch();
    });
    w.check = () => !w.mistake;
    w.answer = () => pairs.map(p => p[0] + " → " + p[1]).join(" ; ");
    w.given = () => w.mistake ? "erreurs d'association" : "ok";
  }
  return w;
}

const PRAISE = ["Excellent", "Bravo", "Parfait", "Bien joué", "Exact", "Impeccable", "Juste"];
function answerFeedback(item, correct, w) {
  const first = !L.wrongIds.has(item.id);
  L.answered++;
  if (first) recordAnswer(item.c, item.id, correct);
  if (correct) { if (first) L.okFirst++; L.combo++; sound("ok"); }
  else {
    L.combo = 0; sound("bad"); L.wrongIds.add(item.id);
    if (L.mode === "lesson") loseHeart();
  }
  save();
  const q = item.q;
  const expl = qExpl(q);
  const sh = $("#sheet");
  sh.className = "sheet show " + (correct ? "ok" : "bad");
  sh.innerHTML = `<h3><span class="mark">${correct ? IC.check : IC.close}</span>${correct ? pick(PRAISE) : "Pas tout à fait"}</h3>
    ${!correct && q[0] !== "p" ? `<div class="ans-l">Bonne réponse</div><div class="ans"><mark>${fmt(w.answer())}</mark></div>` : ""}
    ${expl ? `<div class="ex">${fmt(expl)}</div>` : `<div style="height:10px"></div>`}
    <button class="btn ${correct ? "ok" : "bad"}" id="cont">Continuer</button>`;
  $(".lfoot").style.visibility = "hidden";
  if (correct && L.combo > 0 && L.combo % 5 === 0) { const d = document.createElement("div"); d.className = "combo"; d.textContent = `${L.combo} bonnes réponses d'affilée`; $(".lesson").appendChild(d); }
  $("#cont").onclick = () => {
    L.queue.shift();
    if (!correct) L.queue.push(item);           // la question revient à la fin
    if (L.mode === "lesson" && !S.zen && S.hearts <= 0) { L = null; pendingNoHearts = true; back(); return; }
    renderLesson();
  };
}

function finishLesson() {
  if (L.finished) return renderEnd();
  L.finished = true;
  const acc = L.total ? L.okFirst / L.total : 1;
  const perfect = L.okFirst === L.total;
  let xp = 2 * L.okFirst + 5 + (perfect ? 5 : 0);
  let gems = perfect ? 10 : 5;
  if (L.mode === "lesson") {
    const key = L.c + ":" + L.u;
    if ((S.levels[key] || 0) === L.l) { S.levels[key] = L.l + 1; xp += 5; }
    S.lessons++;
  } else {
    if (S.hearts < MAX_HEARTS) { S.hearts++; L.heartBack = true; }
    S.fixed = (S.fixed || 0) + L.okFirst;
  }
  if (perfect) S.perfect++;
  if (S.quests.day !== today()) quests();
  S.quests.lessons = (S.quests.lessons || 0) + 1;
  const before = S.daily[today()] || 0;
  L.streakUp = addXP(xp);
  L.goalHit = before < S.goal && before + xp >= S.goal;
  S.gems += gems;
  L.res = { xp, gems, acc, perfect, time: Math.round((Date.now() - L.t0) / 1000) };
  claimQuests(); checkBadges(); save();
  if (window.MI) MI.endSession(L.mode === "lesson" ? "lesson" : (L.kind || "practice"), L.c, L.u);
  sound("win");
  renderEnd();
}
function renderEnd() {
  const r = L.res;
  const m = Math.floor(r.time / 60), s = r.time % 60;
  const note = Math.round(r.acc * 20);
  const sub = L.mode === "lesson" ? `${esc(C[L.c].units[L.u].t)}, leçon ${L.l + 1} sur 3` : "Entraînement express";
  app.innerHTML = `<div class="lesson paper-bg"><div class="endscreen">${mascot("cheer", 116)}
    <h1>${r.perfect ? "Sans faute !" : L.mode === "practice" ? "Révision terminée" : "Leçon terminée"}</h1>
    <p class="mut sub">${sub}</p>
    ${redGrade(note + "/20", note >= 10)}
    ${L.heartBack ? `<p class="mut">Un cœur récupéré grâce à ta révision.</p>` : ""}
    ${L.mode === "lesson" && S.levels[L.c + ":" + L.u] >= 3 && L.l === 2 ? `<p class="mastered">${IC.crown} Unité maîtrisée</p>` : ""}
    <div class="tiles"><div class="tile y"><div class="v">+${r.xp}</div><div class="l">XP gagnés</div></div>
    <div class="tile g"><div class="v">${Math.round(r.acc * 100)} %</div><div class="l">Précision</div></div>
    <div class="tile b"><div class="v">${m}:${pad(s)}</div><div class="l">Temps</div></div></div>
    <p class="mut small">+${r.gems} gemmes</p></div>
    <div class="lfoot"><button class="btn" id="cont">Continuer</button></div></div>`;
  $("#cont").onclick = () => {
    if (L.streakUp) return streakScreen();
    endFlow();
  };
}
function streakScreen() {
  L.streakUp = false;
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = numDay(dayNum(today()) - i); days.push({ d, on: (S.daily[d] || 0) > 0, l: JOURS[new Date(d + "T12:00:00").getDay()] }); }
  app.innerHTML = `<div class="lesson paper-bg"><div class="endscreen"><div class="bigfire">${IC.flame}</div>
    <div class="streak-n">${S.streak}</div><h2>jour${S.streak > 1 ? "s" : ""} de série</h2>
    <div class="week-dots">${days.map(x => `<div class="${x.on ? "on" : ""}"><span>${x.l}</span><i>${x.on ? IC.check : ""}</i></div>`).join("")}</div>
    <p class="mut">${S.streak === 1 ? "Nouvelle série lancée. Reviens demain pour la prolonger." : "Chaque jour compte : la régularité fait la différence au bac."}</p></div>
    <div class="lfoot"><button class="btn" id="cont">Continuer</button></div></div>`;
  $("#cont").onclick = endFlow;
}
function endFlow() { L = null; back(); }

/* ------------------------------------------------------------------ Révisions & bac blanc */
let E = null;
function renderReview(main) {
  const due = dueMistakes().length, tot = Object.keys(S.mistakes).length;
  main.innerHTML = `<h1 class="ptitle">Réviser</h1>
  <button class="card tap row" id="mist"><span class="sq red">${IC.repeat}</span><div class="grow"><b>Mes erreurs</b><div class="small mut">${due} à revoir aujourd'hui, ${tot} en mémoire</div></div>${IC.right}</button>
  <button class="card tap row" id="mix"><span class="sq yellow">${IC.bolt}</span><div class="grow"><b>Entraînement express</b><div class="small mut">10 questions mélangées sur ce que tu as déjà vu. Rend un cœur.</div></div>${IC.right}</button>
  <button class="card tap row" id="lib"><span class="sq blue">${IC.book}</span><div class="grow"><b>Toutes les fiches de cours</b><div class="small mut">L'essentiel de chaque chapitre</div></div>${IC.right}</button>
  <h2 class="sect">Bac blanc express (QCM)</h2>
  <p class="mut small">20 questions sur tout le programme, sans indice et sans cœurs. Ta note sur 20 compte dans ta moyenne estimée.</p>
  ${userCourses().map(id => { const ex = S.exams.filter(e => e.c === id); const last = ex[ex.length - 1];
    return `<button class="list-item" data-ex="${id}">${mono(id, 40)}<span class="grow"><b>${esc(C[id].name)}</b><br><span class="small mut">${last ? `${ex.length} essai${ex.length > 1 ? "s" : ""}` : "Pas encore passé"}</span></span>${last ? `<span class="minigrade ${last.note >= 10 ? "" : "low"}">${last.note}</span>` : IC.right}</button>`; }).join("")}`;
  if (window.extraReview) extraReview(main);
  $("#mist").onclick = () => startPractice("mistakes");
  $("#mix").onclick = () => startPractice("mix");
  $("#lib").onclick = () => go("library");
  $$("[data-ex]", main).forEach(b => b.onclick = () => startExam(b.dataset.ex));
}
function startExam(c, unitIdx) {
  if (unitIdx != null) {
    const ids = shuffle(C[c].units[unitIdx].q.map((_, i) => qid(c, unitIdx, i))).slice(0, 10);
    E = { c, u: unitIdx, items: buildItems(ids), i: 0, res: [], t0: Date.now() };
    return go("exam");
  }
  const all = [];
  C[c].units.forEach((un, u) => un.q.forEach((_, i) => all.push(qid(c, u, i))));
  // au moins une question par unité, puis complète au hasard
  const per = C[c].units.map((un, u) => qid(c, u, Math.floor(Math.random() * un.q.length)));
  const rest = shuffle(all.filter(x => !per.includes(x)));
  const ids = shuffle(per.concat(rest).slice(0, 20));
  E = { c, items: buildItems(ids), i: 0, res: [], t0: Date.now() };
  go("exam");
}
function renderExam() {
  if (E.finished) return renderExamEnd();
  if (E.i >= E.items.length) return finishExam();
  const item = E.items[E.i];
  app.innerHTML = `<div class="lesson">
    <div class="lhead"><button class="x" id="quit" aria-label="Abandonner">${IC.close}</button><div class="pbar pri"><i style="width:${100 * E.i / E.items.length}%"></i></div><span class="timer">${IC.clock}<span id="tm">0:00</span></span></div>
    <div class="exam-meta">${E.diag ? `Diagnostic : ${esc(C[E.c].name.toLowerCase())}` : E.u != null ? `Évaluation : ${esc(C[E.c].units[E.u].t)}` : `Bac blanc de ${esc(C[E.c].name.toLowerCase())}`}, question ${E.i + 1} sur ${E.items.length}</div>
    <div class="lbody paper" id="qbody"></div>
    <div class="lfoot"><button class="btn" id="check" disabled>Valider</button></div></div>`;
  clearInterval(E.timer);
  const tick = () => { const s = Math.round((Date.now() - E.t0) / 1000); const t = $("#tm"); if (t) t.textContent = Math.floor(s / 60) + ":" + pad(s % 60); };
  tick(); E.timer = setInterval(tick, 1000);
  $("#quit").onclick = () => modal(`<h2>${E.diag ? "Arrêter le diagnostic ?" : "Abandonner le bac blanc ?"}</h2><p class="mut">${E.diag ? "Tes réponses déjà données comptent, mais le bilan ne sera pas établi." : "Aucune note ne sera enregistrée."}</p><button class="btn" id="stay">Continuer</button><button class="btn ghost danger" id="leave">Abandonner</button>`, box => {
    $("#stay", box).onclick = closeModal; $("#leave", box).onclick = () => { closeModal(); clearInterval(E.timer); E = null; back(); };
  });
  const w = mountQuestion(item, $("#qbody"), r => $("#check").disabled = !r);
  const next = (correct) => {
    E.res.push({ id: item.id, ok: correct, given: w.given(), answer: w.answer() });
    recordAnswer(item.c, item.id, correct); save();
    E.i++; renderExam();
  };
  $("#check").onclick = () => { w.locked = true; next(w.check()); };
  if (item.q[0] === "p") { $(".lfoot").style.display = "none"; w.onAuto = c => next(c); }
}
function finishExam() {
  clearInterval(E.timer);
  if (E.diag && window.MI) return MI.finishDiag();
  E.finished = true;
  const ok = E.res.filter(r => r.ok).length;
  const note = Math.round(ok / E.res.length * 200) / 10;
  E.note = note; E.time = Math.round((Date.now() - E.t0) / 1000);
  if (E.u != null) { const k = E.c + ":" + E.u; S.evals = S.evals || {}; S.evals[k] = Math.max(S.evals[k] || 0, note); }
  else S.exams.push({ c: E.c, note, date: today() });
  const xp = 10 + ok;
  E.streakUp = addXP(xp); S.gems += 10; E.xp = xp;
  checkBadges(); save(); sound("win");
  if (window.MI) MI.endSession(E.u != null ? "eval" : "exam", E.c, E.u, note);
  renderExamEnd();
}
function renderExamEnd() {
  const ok = E.res.filter(r => r.ok).length;
  const mood = E.note >= 10 ? "cheer" : "sad";
  app.innerHTML = `<div class="lesson"><div class="lbody paper">
    <div class="center exam-head">${mascot(mood, 90)}<div class="mut small">${E.u != null ? `Évaluation : ${esc(C[E.c].units[E.u].t)}` : `Bac blanc de ${esc(C[E.c].name.toLowerCase())}`}</div>${redGrade(String(E.note).replace(".", ",") + "/20", E.note >= 10, true)}
    <p class="mut small">${ok} bonnes réponses sur ${E.res.length}, ${Math.max(1, Math.round(E.time / 60))} min, +${E.xp} XP</p>
    <p class="appr">${E.note >= 14 ? "Très bien. Tu tiens la mention." : E.note >= 10 ? "La moyenne est là. Consolide les points faibles ci-dessous." : "Pas encore la moyenne. Relis les fiches des questions ratées, puis retente."}</p></div>
    <h3 class="sect">Correction</h3>
    ${E.res.map((r, k) => { const it = getQ(r.id); const q = it.q; const expl = qExpl(q);
    return `<div class="corr ${r.ok ? "ok" : "ko"}"><span class="cm">${r.ok ? IC.check : IC.close}</span><div><b>${k + 1}. ${fmt(q[1].replace("___", "…"))}</b>
      ${r.ok ? "" : `<div class="given">${fmt(r.given)}</div>`}<div class="right">${fmt(r.answer)}</div>
      ${expl ? `<div class="mut">${fmt(expl)}</div>` : ""}<button class="link small" data-f="${it.c}/${it.u}">${IC.book} ${esc(C[it.c].units[it.u].t)}</button></div></div>`; }).join("")}
    </div><div class="lfoot"><button class="btn" id="cont">Terminer</button></div></div>`;
  $$("[data-f]").forEach(b => b.onclick = () => go("fiche/" + b.dataset.f));
  $("#cont").onclick = () => { const su = E.streakUp; E = null; if (su) { L = { streakUp: true, finished: true }; return streakScreen(); } back(); };
}

/* ------------------------------------------------------------------ Planning annuel */
function planWeeks() {
  const start = dayNum(S.startDate), end = dayNum(S.bacDate) - 14;
  const W = Math.max(1, Math.ceil((end - start + 1) / 7));
  const weeks = Array.from({ length: W }, (_, w) => ({ from: start + 7 * w, items: [] }));
  userCourses().forEach(c => { const n = C[c].units.length; for (let u = 0; u < n; u++) weeks[Math.min(W - 1, Math.floor(u * W / n))].items.push({ c, u }); });
  return { weeks, end };
}
function renderPlan(main) {
  const t = dayNum(today()), bac = dayNum(S.bacDate);
  const left = bac - t;
  const { weeks, end } = planWeeks();
  let lessonsLeft = 0; userCourses().forEach(c => C[c].units.forEach((_, u) => lessonsLeft += 3 - Math.min(3, lvl(c, u))));
  const daysWork = Math.max(1, end - t);
  const late = [];
  weeks.forEach(w => w.items.forEach(it => { if (w.from + 7 <= t && lvl(it.c, it.u) < 3) late.push(it); }));
  const rate = Math.max(1, Math.ceil(lessonsLeft / daysWork));
  let html = (window.MI ? MI.planSection() : `<h1 class="ptitle">Planning</h1>`) + `<div class="countdown">
    <div class="cd-n">${left > 0 ? "J−" + left : left === 0 ? "Jour J" : "Terminé"}</div>
    <div class="cd-t">avant l'épreuve de philosophie, le ${frDate(S.bacDate)}</div>
    <div class="cd-r"><span><b>${lessonsLeft}</b> leçons restantes</span><span><b>${rate}</b> leçon${rate > 1 ? "s" : ""} par jour conseillée${rate > 1 ? "s" : ""}</span></div></div>`;
  if (late.length) html += `<div class="card late"><b>${late.length} unité${late.length > 1 ? "s" : ""} en retard</b><div class="small mut">${late.slice(0, 4).map(it => esc(C[it.c].units[it.u].t)).join(", ")}${late.length > 4 ? "…" : ""}</div></div>`;
  html += `<p class="small mut">Ce planning répartit toutes les unités de tes matières jusqu'à 2 semaines avant le bac (gardées pour les révisions finales et les bacs blancs).</p>`;
  let lastMonth = -1;
  weeks.forEach(w => {
    const d = numDay(w.from), mo = +d.split("-")[1];
    if (mo !== lastMonth) { html += `<h3 class="month">${MOIS[mo - 1].replace(".", "")} ${d.slice(0, 4)}</h3>`; lastMonth = mo; }
    const cls = t >= w.from && t < w.from + 7 ? "now" : w.from + 7 <= t ? "past" : "";
    html += `<div class="week ${cls}"><div class="wt">${cls === "now" ? "Cette semaine, du " : "Semaine du "}${frDate(d)}</div>
      ${w.items.length ? w.items.map(it => { const v = lvl(it.c, it.u); return `<button class="pl" data-f="${it.c}/${it.u}">${mono(it.c, 24)}<span class="plt">${esc(C[it.c].units[it.u].t)}</span><span class="st ${v >= 3 ? "done" : v ? "part" : ""}">${v >= 3 ? IC.check : v + "/3"}</span></button>`; }).join("") : `<div class="small mut">Semaine libre : rattrapage ou révision</div>`}</div>`;
  });
  html += `<div class="week"><div class="wt">Du ${frDate(numDay(end))} au bac</div><div class="small">Bacs blancs dans chaque matière, révision de tes erreurs, relecture des fiches.</div></div>`;
  main.innerHTML = html;
  $$("[data-f]", main).forEach(b => b.onclick = () => go("fiche/" + b.dataset.f));
  if (window.MI) MI.bindPlan(main);
  const now = $(".week.now", main); if (now && !window.MI) setTimeout(() => now.scrollIntoView({ block: "start" }), 30);
}

/* ------------------------------------------------------------------ Profil */
function renderProfile(main) {
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = numDay(dayNum(today()) - i); days.push({ d, x: S.daily[d] || 0, l: JOURS[new Date(d + "T12:00:00").getDay()] }); }
  const mx = Math.max(S.goal, ...days.map(x => x.x));
  const st = Object.values(S.stats).reduce((a, s) => ({ ok: a.ok + s.ok, total: a.total + s.total }), { ok: 0, total: 0 });
  const g = globalEstimate();
  main.innerHTML = `<div class="prof-head">${mascot("happy", 64)}<div class="grow"><h1 class="ptitle" style="margin:0">${esc(S.name || "Candidat·e")}</h1>
    <div class="small mut">Terminale, ${S.specs.map(s => C[s] ? C[s].short || C[s].name : s).join(" et ") || "spécialités à choisir"}</div></div>
    <button class="iconbtn" id="set" aria-label="Réglages">${IC.gear}</button></div>
  <div class="grid2">
    <div class="mini"><span class="sq orange">${IC.flame}</span><div><div class="v">${S.streak}</div><div class="l">jours de série, record ${S.bestStreak}</div></div></div>
    <div class="mini"><span class="sq yellow">${IC.bolt}</span><div><div class="v">${S.xp}</div><div class="l">XP au total</div></div></div>
    <div class="mini"><span class="sq blue">${IC.book}</span><div><div class="v">${S.lessons}</div><div class="l">leçons terminées</div></div></div>
    <div class="mini"><span class="sq green">${IC.check}</span><div><div class="v">${st.total ? Math.round(100 * st.ok / st.total) + " %" : "–"}</div><div class="l">de bonnes réponses</div></div></div>
  </div>
  ${window.MI ? MI.profileCard() : `<div class="card bulletin"><div class="row"><b class="grow">Moyenne estimée au bac</b>${g == null ? "" : redGrade(String(g).replace(".", ","), g >= 10)}</div>
    <div class="small mut" style="margin:4px 0 10px">${g == null ? "Réponds à au moins 10 questions dans une matière, ou passe un bac blanc, pour obtenir une estimation." : g >= 10 ? "Au-dessus de 10. Continue comme ça." : "Objectif : 10/20. Mise sur les matières à gros coefficient."}</div>
    ${userCourses().map(c => { const n = estimate(c); return `<div class="pl">${mono(c, 24)}<span class="plt">${esc(C[c].short || C[c].name)} <span class="mut small">coef. ${COEF[c]}</span></span><span class="st note ${n == null ? "" : n >= 10 ? "done" : "low"}">${n == null ? "–" : String(n).replace(".", ",")}</span></div>`; }).join("")}
    <div class="small mut" style="margin-top:8px">Estimation indicative, calculée à partir de ta précision, de ta progression et de tes bacs blancs.</div></div>`}
  <div class="card"><b>XP des 7 derniers jours</b><div class="bars">${days.map((x, i) => `<div class="${i === 6 ? "today" : ""}"><span>${x.x || ""}</span><b style="height:${Math.round(80 * x.x / mx)}%"></b>${x.l}</div>`).join("")}</div></div>
  <div class="card"><b>Badges (${S.badges.length}/${BADGES.length})</b><div style="margin-top:8px">${BADGES.map(b => `<div class="badge ${S.badges.includes(b.id) ? "" : "off"}"><span class="e">${b.e}</span>${b.t}</div>`).join("")}</div></div>
  <button class="card tap row" id="shop"><span class="sq blue">${IC.ice}</span><div class="grow"><b>Acheter un gel de série</b><div class="small mut">200 gemmes. Protège ta série si tu rates un jour. Tu en as ${S.freezes}.</div></div></button>
  <button class="card tap row" id="info"><span class="sq gray">${IC.info}</span><div class="grow"><b>Le bac en candidat libre</b><div class="small mut">Épreuves, coefficients, inscription, conseils</div></div>${IC.right}</button>
  <button class="card tap row" id="set2"><span class="sq gray">${IC.gear}</span><div class="grow"><b>Réglages</b><div class="small mut">Spécialités, objectif, date du bac, sauvegarde</div></div>${IC.right}</button>`;
  $("#set").onclick = $("#set2").onclick = () => go("settings");
  const oc = $("#objCard"); if (oc) oc.onclick = () => go("objectif");
  $("#info").onclick = () => go("info");
  $("#shop").onclick = () => { if (S.freezes >= 2) return toast("Tu as déjà 2 gels (maximum)"); if (S.gems < 200) return toast("Il te faut 200 gemmes"); S.gems -= 200; S.freezes++; save(); toast("Gel de série acheté"); swap("profile"); };
}

/* ------------------------------------------------------------------ Réglages */
function renderSettings() {
  const tg = (id, on, t, d) => `<div class="card row" data-tg="${id}"><div class="grow"><b>${t}</b><div class="small mut">${d}</div></div><div class="toggle ${on ? "on" : ""}"></div></div>`;
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">Réglages</b></div><div class="lbody">
    <div class="card"><b>Prénom</b><input class="field" id="nm" value="${esc(S.name)}" maxlength="30" style="margin-top:8px"></div>
    <div class="card"><b>Mes 2 spécialités</b><div id="specs" style="margin-top:8px">${specList(S.specs)}</div></div>
    <div class="card"><b>Objectif quotidien</b><div class="seg" id="goal" style="margin:8px 0 0">${[10, 20, 30, 50].map(v => `<button data-v="${v}" class="${S.goal === v ? "on" : ""}">${v} XP</button>`).join("")}</div></div>
    <div class="card"><b>Date de l'épreuve de philosophie</b><div class="small mut">Sert au compte à rebours et au planning. Vérifie-la sur ta convocation.</div><input type="date" class="field" id="bd" value="${S.bacDate}" style="margin-top:8px"></div>
    <div class="card"><b>Thème</b><div class="seg" id="theme" style="margin:8px 0 0">${[["light", "Clair"], ["dark", "Sombre"], ["auto", "Auto"]].map(([v, t]) => `<button data-v="${v}" class="${(S.theme || "light") === v ? "on" : ""}">${t}</button>`).join("")}</div></div>
    <div class="card"><b>Langue B et options</b><div class="optnote">Ajoute l'espagnol (LVB) et les options de maths si tu les passes.</div><div id="opts">${optList()}</div></div>
    ${window.iaSettingsHTML ? iaSettingsHTML() : ""}
    ${tg("zen", S.zen, "Mode zen", "Cœurs illimités : les erreurs ne coûtent rien.")}
    ${tg("sound", S.sound, "Sons", "Effets sonores des réponses.")}
    ${tg("unlockAll", S.unlockAll, "Tout débloquer", "Accès libre à toutes les unités, dans l'ordre que tu veux.")}
    <div class="card"><b>Sauvegarde</b><div class="small mut">Ta progression est stockée uniquement sur ce téléphone. Exporte-la pour la garder ou la transférer.</div>
      <button class="btn ghost" id="updB" style="margin-top:10px">Vérifier les mises à jour</button><button class="btn ghost" id="tourB">Revoir la présentation de l'app</button><button class="btn ghost" id="exp">Exporter ma progression</button><button class="btn ghost" id="imp">Importer une progression</button></div>
    <button class="btn bad" id="reset" style="margin-top:8px">Tout réinitialiser</button>
    <p class="small mut center" style="margin-top:16px">Momento ${(window.APP_V||{}).name||""}, fonctionne hors ligne (vidéos et miniatures : connexion requise)</p></div></div>`;
  $("#bk").onclick = back;
  $("#nm").onchange = e => { S.name = e.target.value.trim(); save(); };
  bindSpecs($("#specs"), () => save());
  bindOpts($("#opts"));
  if (window.bindIASettings) bindIASettings();
  $("#tourB").onclick = () => go("tour");
  $("#updB").onclick = () => window.checkUpdate ? checkUpdate() : toast("Version de développement : pas de mise à jour");
  $$("#theme button").forEach(b => b.onclick = () => { S.theme = b.dataset.v; save(); applyTheme(); $$("#theme button").forEach(x => x.classList.toggle("on", x === b)); });
  $$("#goal button").forEach(b => b.onclick = () => { S.goal = +b.dataset.v; save(); $$("#goal button").forEach(x => x.classList.toggle("on", x === b)); });
  $("#bd").onchange = e => { if (e.target.value) { S.bacDate = e.target.value; save(); } };
  $$("[data-tg]").forEach(c => c.onclick = () => { const k = c.dataset.tg; S[k] = !S[k]; save(); $(".toggle", c).classList.toggle("on", S[k]); });
  $("#exp").onclick = () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    modal(`<h2>Code de sauvegarde</h2><p class="small mut">Copie ce code et garde-le (notes, mail à toi-même…).</p><textarea class="field" id="ta" rows="6" readonly style="font-size:12px">${code}</textarea><button class="btn" id="cp" style="margin-top:10px">Copier</button>`, box => {
      $("#cp", box).onclick = () => { const ta = $("#ta", box); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) { } if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => toast("Copié !"), () => { }); else toast(ok ? "Copié !" : "Sélectionne et copie le texte"); };
    });
  };
  $("#imp").onclick = () => modal(`<h2>Importer</h2><textarea class="field" id="ta" rows="6" placeholder="Colle ton code ici" style="font-size:12px"></textarea><button class="btn" id="ok" style="margin-top:10px">Importer</button>`, box => {
    $("#ok", box).onclick = () => { try { const d = JSON.parse(decodeURIComponent(escape(atob($("#ta", box).value.trim())))); if (!d || d.v !== 1) throw 0; S = Object.assign(DEFAULT(), d); save(); closeModal(); toast("Progression importée"); swap("home"); } catch (e) { toast("Code invalide"); } };
  });
  $("#reset").onclick = () => modal(`<h2>Tout effacer ?</h2><p class="mut">XP, série, progression et notes seront supprimés définitivement.</p><button class="btn bad" id="y">Oui, tout effacer</button><button class="btn ghost" id="n">Annuler</button>`, box => {
    $("#n", box).onclick = closeModal; $("#y", box).onclick = () => { S = DEFAULT(); save(); closeModal(); location.replace("#home"); render(); };
  });
}
function specList(sel) {
  return SPECS.map(id => `<button class="list-item ${sel.includes(id) ? "on" : ""}" data-sp="${id}">${mono(id, 36)}<span class="grow"><b>${esc(C[id].name)}</b></span><span class="tick">${sel.includes(id) ? IC.check : ""}</span></button>`).join("") +
    `<p class="small mut">Toutes les spécialités de la voie générale sont proposées, sauf biologie-écologie (lycées agricoles) et les arts autres que les arts plastiques. Pour LLCER, seul l'anglais est disponible.</p>`;
}
function optList() {
  return OPTS.map(id => `<button class="list-item ${(S.opts || []).includes(id) ? "on" : ""}" data-op="${id}">${mono(id, 36)}<span class="grow"><b>${esc(C[id].name)}</b></span><span class="tick">${(S.opts || []).includes(id) ? IC.check : ""}</span></button>`).join("");
}
function bindOpts(el) {
  if (!el) return;
  $$("[data-op]", el).forEach(b => b.onclick = () => {
    S.opts = S.opts || []; const id = b.dataset.op, i = S.opts.indexOf(id);
    if (i >= 0) S.opts.splice(i, 1); else S.opts.push(id);
    save(); el.innerHTML = optList(); bindOpts(el);
  });
}
function bindSpecs(el, cb) {
  $$("[data-sp]", el).forEach(b => b.onclick = () => {
    const id = b.dataset.sp; const i = S.specs.indexOf(id);
    if (i >= 0) S.specs.splice(i, 1); else { if (S.specs.length >= 2) S.specs.shift(); S.specs.push(id); }
    el.innerHTML = specList(S.specs); bindSpecs(el, cb); cb && cb();
  });
}

/* ------------------------------------------------------------------ Infos candidat libre */
function renderInfo() {
  app.innerHTML = `<div class="fiche-wrap"><div class="lhead"><button class="x" id="bk" aria-label="Retour">${IC.back}</button><b class="grow">Le bac en candidat libre</b></div>
  <div class="lbody fiche paper">${ficheHTML(INFO)}</div></div>`;
  $("#bk").onclick = back;
}
const INFO = [
  "Le candidat libre (terme officiel : **candidat individuel**) passe le même bac que les élèves scolarisés : même diplôme, même valeur. Ce qui change : sans bulletins, le **contrôle continu** est remplacé par des **évaluations ponctuelles** (épreuves d'examen).",
  "# Les épreuves finales de terminale",
  "- **Philosophie** : écrit de 4 h (dissertation ou explication de texte) — coef. 8.",
  "- **Spécialité 1** et **Spécialité 2** : écrits (et partie pratique en sciences) — coef. 16 chacune.",
  "- **Grand oral** : 20 min, préparé sur 2 questions liées à tes spécialités — coef. 10.",
  "- Les épreuves anticipées de **français** (et de **mathématiques** à partir de la session 2027) se passent en première.",
  "# Les évaluations ponctuelles (ex-contrôle continu)",
  "- Histoire-géographie, enseignement scientifique, langue vivante A, langue vivante B, EPS, ainsi que l'enseignement moral et civique.",
  "- Deux formules : soit des évaluations en fin de première **et** en fin de terminale, soit une **série unique en fin de terminale** portant sur tout le cycle.",
  "! Le bac est obtenu avec une moyenne générale d'au moins **10/20**. Entre 8 et 10, tu passes l'oral de rattrapage (« second groupe »). Mention AB à partir de 12, B à 14, TB à 16.",
  "# S'inscrire",
  "- L'inscription se fait **auprès du rectorat de ton académie**, en général à l'automne (octobre–novembre) pour la session de juin. Surveille le site de ton académie dès la rentrée.",
  "- Garde précieusement ta confirmation d'inscription : elle doit être vérifiée et signée.",
  "- Les dates, coefficients et formats exacts peuvent évoluer : vérifie toujours sur **eduscol.education.fr** et le site de ton académie.",
  "# Méthode pour réussir seul·e",
  "- **Régularité** : 20 à 30 minutes par jour valent mieux que 5 heures le dimanche. C'est le principe de la série.",
  "- **Priorise les gros coefficients** : spécialités (2 × 16), grand oral (10), philo (8).",
  "- **Active ta mémoire** : réponds aux questions avant de relire la fiche, puis relis. Le module « Mes erreurs » te repose les questions ratées au bon moment.",
  "- **Entraîne-toi en conditions réelles** : récupère les annales officielles (sujets des années précédentes) et rédige des copies complètes chronométrées.",
  "- **Fais-toi relire** : sans prof, échange avec d'autres candidats libres (forums, groupes) ou fais corriger tes copies.",
  "> Cette application t'aide à apprendre et retenir le cours. Elle ne remplace pas l'entraînement à la rédaction (dissertation, commentaire, exercices longs)."
];

/* ------------------------------------------------------------------ Accueil / onboarding */
let OB = 0;
function renderOnboarding() {
  const steps = 5;
  const dots = `<div class="dots">${Array.from({ length: steps }, (_, i) => `<i class="${i === OB ? "on" : ""}"></i>`).join("")}</div>`;
  let mid = "", btn = "Continuer", ok = true;
  if (OB === 0) mid = `<div class="center welcome">${mascot("cheer", 140)}<h1 class="logo">Momento</h1><p class="lead">Ton bac de terminale, une leçon à la fois.</p><p class="mut">Pour les candidats libres qui révisent seuls, sans prof et sans CNED. Un quart d'heure par jour suffit.</p></div>`, btn = "C'est parti";
  if (OB === 1) mid = `<div class="row" style="align-items:flex-end">${mascot("happy", 90)}<div class="speech">Salut ! Moi c'est Félix. Je vais t'accompagner jusqu'au bac. Comment tu t'appelles ?</div></div><input class="field" id="nm" placeholder="Ton prénom" maxlength="30" value="${esc(S.name)}" style="margin-top:20px">`;
  if (OB === 2) { mid = `<h2>Quelles sont tes 2 spécialités ?</h2><div id="specs">${specList(S.specs)}</div><h3 style="margin-top:18px">Langue B et options</h3><div class="optnote">Facultatif, modifiable plus tard.</div><div id="opts">${optList()}</div>`; ok = S.specs.length === 2; }
  if (OB === 3) mid = `<div class="row" style="align-items:flex-end">${mascot("happy", 80)}<div class="speech">Quel objectif quotidien te fixes-tu ?</div></div><div style="margin-top:16px">${[[10, "Tranquille", "5 min par jour"], [20, "Régulier", "10 min par jour"], [30, "Sérieux", "15 min par jour"], [50, "Intense", "25 min par jour"]].map(([v, t, d]) => `<button class="list-item ${S.goal === v ? "on" : ""}" data-g="${v}"><span class="grow"><b>${t}</b><br><span class="mut small">${d}</span></span><span class="xpgoal">${v} XP</span></button>`).join("")}</div>`;
  if (OB === 4) mid = `<h2>Quand passes-tu la philo ?</h2><p class="mut">C'est généralement la première épreuve finale, mi-juin. Tu pourras corriger la date plus tard (réglages).</p><input type="date" class="field" id="bd" value="${S.bacDate}"><p class="small mut" style="margin-top:14px">Ton planning annuel sera calculé à partir d'aujourd'hui jusqu'à cette date.</p>`, btn = "Créer mon parcours";
  app.innerHTML = `<div class="onb">${dots}<div class="mid">${mid}</div><button class="btn" id="nx" ${ok ? "" : "disabled"}>${btn}</button>
    ${OB === 0 ? `<button class="btn ghost" id="info0">Comment se passe le bac en candidat libre ?</button>` : OB > 0 ? `<button class="link center" id="pv" style="margin-top:14px;width:100%">Retour</button>` : ""}</div>`;
  const nx = $("#nx");
  if (OB === 2) { bindSpecs($("#specs"), () => { nx.disabled = S.specs.length !== 2; }); bindOpts($("#opts")); }
  if (OB === 3) $$("[data-g]").forEach(b => b.onclick = () => { S.goal = +b.dataset.g; $$("[data-g]").forEach(x => x.classList.toggle("on", x === b)); });
  const i0 = $("#info0"); if (i0) i0.onclick = () => modal(`<div class="fiche">${ficheHTML(INFO)}</div><button class="btn" id="cl">Fermer</button>`, box => $("#cl", box).onclick = closeModal);
  const pv = $("#pv"); if (pv) pv.onclick = () => { OB--; renderOnboarding(); };
  nx.onclick = () => {
    if (OB === 1) S.name = $("#nm").value.trim();
    if (OB === 4) { const v = $("#bd").value; if (v) S.bacDate = v; S.onboarded = true; S.startDate = today(); S.current = "philo"; save(); location.replace("#home"); return render(); }
    OB++; save(); renderOnboarding();
  };
}

/* ------------------------------------------------------------------ démarrage */
if (!location.hash) location.replace("#home");
render();
setInterval(() => { const h = location.hash; if (!/lesson|exam/.test(h) && S.hearts < MAX_HEARTS) { const before = S.hearts; tickHearts(); if (S.hearts !== before) { save(); if (/home|review|plan|profile/.test(h) || h === "") render(); } } }, 60000);
