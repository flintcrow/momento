/* Momento : applique les cours téléchargés depuis le site du projet, s'ils sont plus récents que ceux de l'app.
   Données seulement (JSON), jamais de code. Doit être chargé après content/*.js et avant app.js. */
(function () {
  window.CONTENT_KEYS = ["COURSES", "VIDEOS", "SOURCES", "ANNALES", "ANNALES_HUB", "EXAM_DUR", "EXAM_KIND"];
  window.validContent = function (d) {
    return d && Array.isArray(d.COURSES) && d.COURSES.length >= 5 &&
      d.COURSES.every(c => c && typeof c.id === "string" && typeof c.name === "string" && Array.isArray(c.units) && c.units.length &&
        c.units.every(u => u && typeof u.t === "string" && Array.isArray(u.q) && Array.isArray(u.f || [])));
  };
  try {
    const V = window.APP_V; if (!V) return;
    const raw = localStorage.getItem("momento_content"); if (!raw) return;
    const d = JSON.parse(raw);
    if (d.api !== V.api || !(d.cv > V.cv) || !validContent(d.data)) return;
    CONTENT_KEYS.forEach(k => { if (d.data[k] !== undefined) window[k] = d.data[k]; });
    window.CONTENT_REMOTE = d.cv;
  } catch (e) { /* cours intégrés à l'app */ }
})();
