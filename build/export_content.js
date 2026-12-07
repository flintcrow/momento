#!/usr/bin/env node
// Exporte les cours (web/content/*.js, dans l'ordre d'index.html) en JSON pur pour les mises à jour à distance.
// Usage : node build/export_content.js web docs/data/content.json
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const [webdir, out] = process.argv.slice(2);
if (!webdir || !out) { console.error("usage: export_content.js WEBDIR OUT.json"); process.exit(2); }
const html = fs.readFileSync(path.join(webdir, "index.html"), "utf8");
const files = [...html.matchAll(/<script src="(content\/[^"]+\.js)"><\/script>/g)].map(m => m[1]);
const win = {}; win.window = win;
const ctx = vm.createContext(win);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(webdir, f), "utf8"), ctx, { filename: f, timeout: 2000 });
const KEYS = ["COURSES", "VIDEOS", "SOURCES", "ANNALES", "ANNALES_HUB", "EXAM_DUR", "EXAM_KIND"];
const data = {};
for (const k of KEYS) if (win[k] !== undefined) data[k] = JSON.parse(JSON.stringify(win[k]));
if (!Array.isArray(data.COURSES) || data.COURSES.length < 5) { console.error("COURSES manquant ou incomplet"); process.exit(1); }
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(data));
const units = data.COURSES.reduce((n, c) => n + c.units.length, 0);
console.log(`${out} : ${data.COURSES.length} matières, ${units} unités, ${fs.statSync(out).size} octets`);
