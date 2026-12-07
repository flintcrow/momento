/* Momento : vérification des réponses tapées (nombres, fractions, expressions, ensembles de solutions).
   Question : ["n", "énoncé", réponse(s), "explication", { u: "unité", tol: tolérance, rel: tolérance relative, kb: "x" }]
   Réponse attendue : "4", "7/2", "-1,5", "3x^2+2", "{2;3}" (ensemble, ordre libre), ou un tableau de réponses acceptées. */
"use strict";
window.MathAns = (function () {
  const FN = { sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs };
  const VARS = ["x", "t", "n", "a", "q", "k"];

  function norm(s) {
    return String(s).toLowerCase().trim()
      .replace(/\s+/g, "").replace(/,/g, ".").replace(/[×·∙]/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-")
      .replace(/²/g, "^2").replace(/³/g, "^3").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/\*\*/g, "^");
  }

  function tokenize(s) {
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; if (s[j] === "e" && /[0-9+-]/.test(s[j + 1] || "") && !/[a-z]/.test(s[j + 2] || "")) { j += 2; while (j < s.length && /[0-9]/.test(s[j])) j++; } const v = parseFloat(s.slice(i, j)); if (isNaN(v)) throw 0; t.push({ k: "n", v }); i = j; continue; }
      if (/[a-z]/.test(c)) {
        const f = Object.keys(FN).concat(["pi"]).find(n => s.startsWith(n, i));
        if (f === "pi") { t.push({ k: "n", v: Math.PI }); i += 2; continue; }
        if (f) { t.push({ k: "f", v: f }); i += f.length; continue; }
        if (c === "e") { t.push({ k: "n", v: Math.E }); i++; continue; }
        if (VARS.includes(c)) { t.push({ k: "v", v: c }); i++; continue; }
        throw 0;
      }
      if ("+-*/^()".includes(c)) { t.push({ k: c }); i++; continue; }
      throw 0;
    }
    // multiplication implicite : 2x, 3(x+1), x(x+1), )(, 2sqrt(…), xsqrt
    const out = [];
    t.forEach((tk, k) => {
      const p = out[out.length - 1];
      if (p && (p.k === "n" || p.k === "v" || p.k === ")") && (tk.k === "n" || tk.k === "v" || tk.k === "(" || tk.k === "f")) out.push({ k: "*" });
      out.push(tk);
    });
    return out;
  }

  // analyse descendante : expr = terme {(+|-) terme} ; terme = facteur {(*|/) facteur} ; facteur = [-]puissance ; puissance = atome [^ facteur]
  function parse(src) {
    const t = tokenize(norm(src)); let i = 0;
    const peek = () => t[i], eat = k => { if (!t[i] || t[i].k !== k) throw 0; return t[i++]; };
    function expr() { let a = term(); while (peek() && (peek().k === "+" || peek().k === "-")) { const o = t[i++].k, b = term(), A = a; a = o === "+" ? s => A(s) + b(s) : s => A(s) - b(s); } return a; }
    function term() { let a = fact(); while (peek() && (peek().k === "*" || peek().k === "/")) { const o = t[i++].k, b = fact(), A = a; a = o === "*" ? s => A(s) * b(s) : s => A(s) / b(s); } return a; }
    function fact() { if (peek() && peek().k === "-") { i++; const a = fact(); return s => -a(s); } if (peek() && peek().k === "+") { i++; return fact(); } return pow(); }
    function pow() { const a = atom(); if (peek() && peek().k === "^") { i++; const b = fact(); return s => Math.pow(a(s), b(s)); } return a; }
    function atom() {
      const k = peek(); if (!k) throw 0;
      if (k.k === "n") { i++; const v = k.v; return () => v; }
      if (k.k === "v") { i++; const v = k.v; return s => s[v]; }
      if (k.k === "f") { i++; const f = FN[k.v]; if (peek() && peek().k === "(") { eat("("); const a = expr(); eat(")"); return s => f(a(s)); } const a = pow(); return s => f(a(s)); }
      if (k.k === "(") { i++; const a = expr(); eat(")"); return a; }
      throw 0;
    }
    const f = expr(); if (i !== t.length) throw 0; return f;
  }

  const PTS = [0.37, 1.3, 2.71, -1.6, 4.2, 0.8, 3.3];
  const close = (a, b, tol, rel) => Math.abs(a - b) <= Math.max(tol, rel * Math.max(Math.abs(a), Math.abs(b)));
  function same(given, exp, o) {
    const tol = o.tol != null ? o.tol : 1e-9, rel = o.rel != null ? o.rel : (o.tol != null ? 0 : 1e-6);
    let fg, fe; try { fg = parse(given); fe = parse(exp); } catch (e) { return false; }
    let ok = 0;
    for (const p of PTS) {
      const sc = {}; VARS.forEach(v => sc[v] = p);
      const a = fg(sc), b = fe(sc);
      if (!isFinite(b)) continue;
      if (!isFinite(a) || !close(a, b, tol, rel)) return false;
      ok++;
    }
    return ok >= 3;
  }
  const isSet = s => /^\{.*\}$/.test(String(s).trim());
  const items = s => norm(s).replace(/^\{|\}$/g, "").split(/;/).filter(Boolean);
  function matchOne(given, exp, o) {
    if (isSet(exp)) {
      const E = items(exp), G = items(given.replace(/∅/g, ""));
      if (!E.length) return !G.length;
      if (G.length !== E.length) return false;
      const used = new Set();
      return E.every(e => { const k = G.findIndex((g, j) => !used.has(j) && same(g, e, o)); if (k < 0) return false; used.add(k); return true; });
    }
    return same(given, exp, o);
  }
  function check(given, q) {
    const o = q[4] || {};
    let g = String(given || "").trim();
    if (!g) return false;
    if (o.u) g = g.replace(new RegExp("\\s*" + o.u.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "\\s*$", "i"), "");
    g = g.replace(/^[a-z]\s*=\s*/i, "").replace(/^s\s*=\s*/i, "");     // « x = 4 » ou « S = {…} »
    const exps = Array.isArray(q[2]) ? q[2] : [q[2]];
    return exps.some(e => matchOne(g, String(e), o));
  }
  function pretty(s) {
    return String(s).replace(/\^2(?![0-9])/g, "²").replace(/\^3(?![0-9])/g, "³").replace(/\*/g, "×").replace(/sqrt/g, "√").replace(/\bpi\b/g, "π").replace(/\./g, ",").replace(/;/g, " ; ");
  }
  const answer = q => (Array.isArray(q[2]) ? q[2][0] : String(q[2]));
  return { parse, check, same, pretty, answer, valid: s => { try { parse(s); return true; } catch (e) { return false; } } };
})();
