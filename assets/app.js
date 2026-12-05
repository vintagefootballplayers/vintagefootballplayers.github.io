/* vintagefootballplayers: rendering e navigazione. I dati stanno in data/. */
(function () {
  "use strict";
  var VFP = window.VFP;
  var app = document.getElementById("app");

  var UI = {
    it: {
      players: "Giocatori", about: "Il progetto", home: "Tutti i giocatori",
      heroA: "Calciatori", heroB: "da non", heroC: "dimenticare",
      lede: "Giocatori del passato che oggi pochi ricordano, con le loro squadre, i numeri, le storie e le curiosità. Dati presi da fonti verificabili, foto con licenza libera.",
      reelHint: "Trascina o usa le frecce", all: "Tutti", cats: "Storie", pause: "Pausa", playR: "Avvia",
      index: "Indice", born: "Nato", died: "Morto", position: "Ruolo", country: "Nazionale", career: "Carriera",
      sApps: "Presenze club", sGoals: "Gol club", sCaps: "Presenze nazionale", sIntGoals: "Gol nazionale", sWc: "Presenze Mondiali", sWcGoals: "Gol Mondiali",
      clubs: "Squadre", apps: "Presenze", goals: "Gol", ratio: "Gol a partita", loan: "prestito",
      clubDetail: function (c) { if (c.apps == null) return c.team + " (" + c.years + "): presenze e gol non disponibili nelle fonti."; return c.team + " (" + c.years + "): " + c.apps + " presenze, " + c.goals + " gol" + (c.apps ? ", " + (c.goals / c.apps).toFixed(2) + " a partita" : "") + "."; },
      wc: "Mondiali", wcApps: "presenze", wcGoals: "gol", wcNone: "Nessuna presenza ai Mondiali.",
      story: "Storia", trivia: "Curiosità", honours: "Palmarès", videos: "Video", photos: "Foto", sources: "Fonti",
      watch: "Apri su YouTube", play: "Guarda il video",
      videoNote: "I video sono di canali YouTube di terzi e vengono caricati solo quando premi play.",
      photoCredit: "Foto", license: "Licenza", close: "Chiudi",
      prev: "Precedente", next: "Successivo",
      aboutTitle: "Il progetto",
      aboutA: "vintagefootballplayers raccoglie calciatori che hanno avuto carriere importanti, tecnica fuori dal comune o storie particolari, e che oggi sono poco conosciuti fuori dai loro paesi.",
      aboutB: "Ogni scheda indica le fonti. Le statistiche dei club, dove non diversamente indicato, sono quelle di campionato. Le foto vengono da Wikimedia Commons con autore e licenza; i video sono incorporati da YouTube.",
      footA: "Dati: Wikipedia, thesoccerworldcups.com e fonti citate in ogni scheda. Foto: Wikimedia Commons.",
      notFound: "Giocatore non trovato.",
      lineups: "Formazioni", allLineups: "Tutte le formazioni",
      lineupsLede: "Formazioni a tema scelte da me: undici giocatori, un modulo e il perché di ogni scelta.",
      xi: "Gli undici", bench: "Panchina", coach: "Allenatore", seeProfile: "Scheda", altern: "Alternative"
    },
    en: {
      players: "Players", about: "About", home: "All players",
      heroA: "Footballers", heroB: "worth", heroC: "remembering",
      lede: "Players from the past that few people remember today: their clubs, numbers, stories and odd facts. Data from verifiable sources, photos under free licences.",
      reelHint: "Drag or use the arrows", all: "All", cats: "Stories", pause: "Pause", playR: "Play",
      index: "Index", born: "Born", died: "Died", position: "Position", country: "National team", career: "Career",
      sApps: "Club apps", sGoals: "Club goals", sCaps: "Caps", sIntGoals: "Intl goals", sWc: "World Cup apps", sWcGoals: "World Cup goals",
      clubs: "Clubs", apps: "Apps", goals: "Goals", ratio: "Goals per game", loan: "loan",
      clubDetail: function (c) { if (c.apps == null) return c.team + " (" + c.years + "): appearances and goals not available in the sources."; return c.team + " (" + c.years + "): " + c.apps + " apps, " + c.goals + " goals" + (c.apps ? ", " + (c.goals / c.apps).toFixed(2) + " per game" : "") + "."; },
      wc: "World Cups", wcApps: "apps", wcGoals: "goals", wcNone: "No World Cup appearances.",
      story: "Story", trivia: "Did you know", honours: "Honours", videos: "Videos", photos: "Photos", sources: "Sources",
      watch: "Open on YouTube", play: "Play video",
      videoNote: "Videos come from third-party YouTube channels and only load when you press play.",
      photoCredit: "Photo", license: "Licence", close: "Close",
      prev: "Previous", next: "Next",
      aboutTitle: "About",
      aboutA: "vintagefootballplayers collects footballers who had big careers, unusual technique or remarkable stories, and who are little known today outside their own countries.",
      aboutB: "Every profile lists its sources. Club figures are league games unless stated otherwise. Photos come from Wikimedia Commons with author and licence; videos are embedded from YouTube.",
      footA: "Data: Wikipedia, thesoccerworldcups.com and the sources listed on each profile. Photos: Wikimedia Commons.",
      notFound: "Player not found.",
      lineups: "Line-ups", allLineups: "All line-ups",
      lineupsLede: "Themed line-ups I picked myself: eleven players, a formation and the reason for each choice.",
      xi: "The eleven", bench: "Bench", coach: "Coach", seeProfile: "Profile", altern: "Alternatives"
    }
  };

  var lang = "it";
  try { lang = localStorage.getItem("vfp-lang") || "it"; } catch (e) {}
  /* pagine statiche /<slug>/ e /en/<slug>/: lingua e giocatore vengono dalla pagina */
  var PAGE = window.VFP_PAGE || null;
  if (PAGE && PAGE.lang) lang = PAGE.lang;
  if (!UI[lang]) lang = "it";
  var reelTimer = null;

  function t(k) { return UI[lang][k]; }
  function L(o) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] || o.it || "")); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmtDate(iso) {
    var short = iso.length === 7, d = new Date((short ? iso + "-15" : iso) + "T12:00:00");
    var o = short ? { month: "long", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" };
    return d.toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", o);
  }
  function isLocal(file) { return /^assets\//.test(file); }
  function img(file, w) { if (isLocal(file)) return file; return "https://commons.wikimedia.org/wiki/Special:FilePath/" + file + "?width=" + (w || 900); }
  function commons(file) { return "https://commons.wikimedia.org/wiki/File:" + file; }
  function players() { return VFP.roster.map(function (s) { return VFP.players[s]; }).filter(Boolean); }
  function cats() { return VFP.categories || []; }
  function catById(id) { return cats().filter(function (c) { return c.id === id; })[0]; }
  function tagsOf(p) { return (VFP.tags && VFP.tags[p.slug]) || []; }
  /* indirizzi: sul sito ogni giocatore ha la sua pagina (yearwood/, en/yearwood/);
     nell'anteprima in un solo file si usano gli indirizzi con # */
  var HASH = window.VFP_HASH_LINKS === true;
  function pHref(slug) { return HASH ? "#" + slug : (lang === "en" ? "en/" : "") + slug + "/"; }
  function hHref(h) { return HASH ? "#" + h : (lang === "en" ? "en/" : "./") + "#" + h; }
  function lHref(slug) { return HASH ? "#formazioni" + (slug ? "/" + slug : "") : (lang === "en" ? "en/" : "") + "formazioni/" + (slug ? slug + "/" : ""); }
  function lineups() { return VFP.lineups || []; }
  function lineupBySlug(s) { return lineups().filter(function (l) { return l.slug === s; })[0]; }
  function cvars(p) { return "--c:" + p.color + ";--k:" + p.ink; }
  function initials(p) { return (p.first[0] + p.last.replace(/^O'/, "")[0]).toUpperCase(); }

  /* ---------- shell ---------- */
  function shell(inner) {
    return '<header class="top"><div class="wrap">' +
      '<a class="logo" href="' + hHref("home") + '"><b>VFP</b><span class="long">Vintage Football Players</span></a>' +
      '<nav class="nav" aria-label="Menu">' +
      '<a href="' + hHref("home") + '" class="hide-s">' + t("players") + '</a>' +
      (lineups().length ? '<a href="' + lHref() + '">' + t("lineups") + '</a>' : "") +
      '<a href="' + hHref("progetto") + '" class="hide-s">' + t("about") + '</a>' +
      '<span class="lang" role="group" aria-label="Lingua / Language">' +
      '<button type="button" data-lang="it" aria-pressed="' + (lang === "it") + '">IT</button>' +
      '<button type="button" data-lang="en" aria-pressed="' + (lang === "en") + '">EN</button></span>' +
      '</nav></div></header>' +
      '<main id="main">' + inner + '</main>' +
      '<footer class="foot"><div class="wrap"><span>vintagefootballplayers</span><span>' + t("footA") + '</span></div></footer>';
  }

  /* ---------- home ---------- */
  function cardHTML(p, i, n) {
    var ph = p.photos && p.photos[0];
    return '<a class="card" style="' + cvars(p) + '" href="' + pHref(p.slug) + '" draggable="false">' +
      (ph ? '<div class="pic"><img src="' + img(ph.file, 700) + '" alt="" loading="lazy" draggable="false" onerror="this.remove()"></div>' : "") +
      '<div class="ghost" aria-hidden="true">' + initials(p) + '</div>' +
      '<div class="num"><span>' + String(i + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0") + '</span><span>' + esc(p.years) + '</span></div>' +
      '<div class="name"><small>' + esc(p.first) + " · " + esc(L(p.nickname)) + '</small><h3' + (/[^\x00-\x7F]/.test(p.last) ? ' class="acc"' : '') + ' style="--len:' + p.last.length + '">' + esc(p.last) + '</h3>' +
      '<p>' + esc(L(p.tagline)) + '</p>' +
      '<div class="chips"><span class="chip">' + esc(L(p.country)) + '</span><span class="chip">' + esc(L(p.position)) + '</span></div></div></a>';
  }

  function renderHome(catId) {
    var cat = catById(catId);
    var ps = players().filter(function (p) { return !cat || tagsOf(p).indexOf(cat.id) >= 0; });
    var loop = !cat;
    var filters = cats().length ? '<div class="wrap cats" role="group" aria-label="' + t("cats") + '">' +
      '<a href="' + hHref("home") + '" aria-current="' + (!cat) + '">' + t("all") + '</a>' +
      cats().map(function (c) { return '<a href="' + hHref("cat/" + c.id) + '" aria-current="' + (cat === c) + '">' + esc(L(c.name)) + '</a>'; }).join("") +
      '</div>' + (cat ? '<p class="wrap cat-desc">' + esc(L(cat.desc)) + '</p>' : "") : "";
    var cards = ps.map(function (p, i) { return cardHTML(p, i, ps.length); }).join("");
    var rows = ps.map(function (p) {
      return '<a class="rowlink" style="' + cvars(p) + '" href="' + pHref(p.slug) + '"><i class="sw"></i>' +
        '<h3>' + esc(p.last) + ' <span>' + esc(p.first) + '</span></h3>' +
        '<div class="meta">' + esc(L(p.country)) + " · " + esc(p.years) + '<br>' + p.totals.goals + " " + t("goals").toLowerCase() + " / " + p.totals.apps + " " + t("apps").toLowerCase() + '</div></a>';
    }).join("");
    app.innerHTML = shell(
      '<section class="hero"><div class="wrap"><div class="row"><h1>' + t("heroA") + '<br><em>' + t("heroB") + '</em> ' + t("heroC") + '</h1></div>' +
      '<p class="lede">' + t("lede") + '</p></div></section>' +
      '<section class="reel" id="reel-sec" aria-label="' + t("players") + '">' + filters +
      '<div class="wrap" style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px">' +
      '<span class="eyebrow">' + t("reelHint") + '</span>' +
      '<div class="reel-ctrl"><button class="btn-sq" type="button" data-reel="-1" aria-label="' + t("prev") + '">&larr;</button>' +
      '<button class="btn-sq" type="button" data-reel="pause" aria-pressed="false" aria-label="' + t("pause") + '">II</button>' +
      '<button class="btn-sq" type="button" data-reel="1" aria-label="' + t("next") + '">&rarr;</button></div></div>' +
      '<div class="reel-track" id="reel">' + cards + (loop ? cards.replace(/<a class="card"/g, '<a class="card" aria-hidden="true" tabindex="-1"') : "") + '</div></section>' +
      '<section class="list"><div class="wrap"><h2>' + t("index") + '</h2>' + rows + '</div></section>' +
      (lineups().length ? '<section class="sec lu-home"><div class="wrap"><div class="sec-head"><h2>' + t("lineups") + '</h2><a class="more" href="' + lHref() + '">' + t("allLineups") + ' &rarr;</a></div>' + lineupCards() + '</div></section>' : "") +
      '<section class="about" id="progetto"><div class="wrap"><h2>' + t("aboutTitle") + '</h2><div><p>' + t("aboutA") + '</p><p>' + t("aboutB") + '</p></div></div></section>'
    );
    startReel(loop);
  }

  function startReel(loop) {
    var el = document.getElementById("reel");
    if (!el) return;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var paused = reduce || !loop, hold = 0, speed = 0.6, pos = 0;
    var pauseBtn = document.querySelector('[data-reel="pause"]');
    function setPaused(v) { paused = v; if (pauseBtn) { pauseBtn.setAttribute("aria-pressed", String(v)); pauseBtn.textContent = v ? "▶" : "II"; pauseBtn.setAttribute("aria-label", v ? t("playR") : t("pause")); } }
    setPaused(paused);
    function half() { return el.scrollWidth / 2; }
    function wrapPos() { if (!loop) return; var h = half(); if (el.scrollLeft >= h) el.scrollLeft -= h; else if (el.scrollLeft <= 0) el.scrollLeft += h; }
    function tick() {
      if (!document.body.contains(el)) return;
      if (loop && !paused && Date.now() > hold) { pos = (pos || el.scrollLeft) + speed; el.scrollLeft = pos; if (el.scrollLeft >= half()) { pos -= half(); el.scrollLeft = pos; } }
      else pos = el.scrollLeft;
      reelTimer = requestAnimationFrame(tick);
    }
    if (reelTimer) cancelAnimationFrame(reelTimer);
    reelTimer = requestAnimationFrame(tick);
    function nudge() { hold = Date.now() + 2500; }
    el.addEventListener("mouseenter", function () { hold = Infinity; });
    el.addEventListener("mouseleave", function () { hold = Date.now() + 400; });
    el.addEventListener("focusin", function () { hold = Infinity; });
    el.addEventListener("focusout", nudge);
    el.addEventListener("touchstart", function () { hold = Infinity; }, { passive: true });
    el.addEventListener("touchend", nudge, { passive: true });
    el.addEventListener("scroll", function () { if (hold !== 0) wrapPos(); }, { passive: true });
    // trascinamento con il mouse
    var down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; });
    window.addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; el.classList.add("dragging"); } el.scrollLeft = sl - dx; });
    window.addEventListener("pointerup", function () { if (!down) return; down = false; el.classList.remove("dragging"); nudge(); });
    el.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    document.querySelectorAll("[data-reel]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-reel");
        if (v === "pause") { setPaused(!paused); return; }
        var card = el.querySelector(".card"); var step = card ? card.getBoundingClientRect().width + 18 : 300;
        nudge(); el.scrollBy({ left: step * Number(v), behavior: reduce ? "auto" : "smooth" });
      });
    });
  }

  /* ---------- player ---------- */
  function renderPlayer(p) {
    var ps = players(), idx = ps.indexOf(p);
    var prev = ps[(idx - 1 + ps.length) % ps.length], next = ps[(idx + 1) % ps.length];
    var ph = p.photos && p.photos[0];
    var T = p.totals;
    var stats = [[T.apps, "sApps"], [T.goals, "sGoals"], [T.caps, "sCaps"], [T.intGoals, "sIntGoals"], [T.wcApps, "sWc"], [T.wcGoals, "sWcGoals"]]
      .map(function (s) { return '<div class="stat"><b>' + s[0] + '</b><span>' + t(s[1]) + '</span></div>'; }).join("");

    var meta = '<div><dt>' + t("born") + '</dt><dd>' + fmtDate(p.born.date) + '<br>' + esc(p.born.place) + '</dd></div>' +
      (p.died ? '<div><dt>' + t("died") + '</dt><dd>' + fmtDate(p.died.date) + '<br>' + esc(p.died.place) + '</dd></div>' : "") +
      '<div><dt>' + t("position") + '</dt><dd>' + esc(L(p.position)) + '</dd></div>' +
      '<div><dt>' + t("country") + '</dt><dd>' + esc(L(p.country)) + '</dd></div>' +
      '<div><dt>' + t("career") + '</dt><dd class="mono">' + esc(p.years) + '</dd></div>';

    var wc = p.worldCups && p.worldCups.length ? p.worldCups.map(function (w) {
      return '<article><div><div class="yr">' + w.year + '</div><div class="host">' + esc(L(w.host)) + '</div></div>' +
        '<div class="nums"><div><b>' + w.apps + '</b><span>' + t("wcApps") + '</span></div><div><b>' + w.goals + '</b><span>' + t("wcGoals") + '</span></div></div>' +
        '<p>' + esc(L(w.note)) + '</p></article>';
    }).join("") : '<p class="wc-empty">' + t("wcNone") + '</p>';

    var vids = (p.videos || []).map(function (v, i) {
      return '<div class="vid"><div class="frame"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">' +
        '<button class="play" type="button" data-yt="' + esc(v.id) + '" aria-label="' + t("play") + ': ' + esc(v.title) + '"><span>&#9654;</span></button></div>' +
        '<div class="cap"><strong>' + esc(v.title) + '</strong><a href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener">' + t("watch") + ' &rarr;</a></div></div>';
    }).join("");

    var gal = (p.photos || []).map(function (f, i) {
      return '<figure><button type="button" data-photo="' + i + '" aria-label="' + esc(L(f.caption)) + '"><img src="' + img(f.file, 700) + '" alt="' + esc(L(f.caption)) + '" loading="lazy"></button>' +
        '<figcaption>' + esc(L(f.caption)) + '<small>' + t("photoCredit") + ': ' + esc(f.author) + ' · ' + esc(f.license) + (isLocal(f.file) ? "" : ' · <a href="' + commons(f.file) + '" target="_blank" rel="noopener">Wikimedia Commons</a>') + '</small></figcaption></figure>';
    }).join("");
    if (!gal && p.photosNote) gal = '<p class="note" style="margin:0">' + esc(L(p.photosNote)) + '</p>';

    app.innerHTML = shell(
      '<section class="p-hero" style="' + cvars(p) + '"><div class="wrap"><div>' +
      '<a class="back" href="' + hHref("home") + '">&larr; ' + t("home") + '</a>' +
      '<div class="first">' + esc(p.first) + '</div><h1' + (/[^\x00-\x7F]/.test(p.last) ? ' class="acc"' : '') + ' style="--len:' + p.last.length + '">' + esc(p.last) + '</h1>' +
      '<span class="nick">' + esc(L(p.nickname)) + '</span>' +
      '<p class="tag">' + esc(L(p.tagline)) + '</p>' +
      (tagsOf(p).length ? '<div class="p-cats">' + tagsOf(p).map(function (id) { var c = catById(id); return c ? '<a href="' + hHref("cat/" + c.id) + '">' + esc(L(c.name)) + '</a>' : ""; }).join("") + '</div>' : "") +
      '<dl>' + meta + '</dl></div>' +
      '<figure class="p-photo" style="margin:0">' + (ph ? '<img src="' + img(ph.file, 1000) + '" alt="' + esc(p.first + " " + p.last) + '" onerror="this.parentNode.querySelector(\'figcaption\').remove();this.remove()"><figcaption>' + esc(ph.author) + ' · ' + esc(ph.license) + '</figcaption>' : "") +
      '<div class="ph-empty" aria-hidden="true">' + initials(p) + '</div></figure>' +
      '</div></section>' +
      '<section class="stats" aria-label="Statistiche"><div class="wrap">' + stats + '</div></section>' +
      '<div style="' + cvars(p) + '">' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("clubs") + '</h2>' +
      '<div class="toggle" role="group"><button type="button" data-metric="apps" aria-pressed="true">' + t("apps") + '</button><button type="button" data-metric="goals" aria-pressed="false">' + t("goals") + '</button><button type="button" data-metric="ratio" aria-pressed="false">' + t("ratio") + '</button></div></div>' +
      '<div class="bars" id="bars"></div><div class="bar-detail" id="bar-detail" aria-live="polite"></div>' +
      (p.statsNote ? '<p class="note">' + esc(L(p.statsNote)) + '</p>' : "") + '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("wc") + '</h2></div><div class="wc">' + wc + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("story") + '</h2></div><div class="story">' + L(p.story).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("trivia") + '</h2></div><ul class="trivia">' + L(p.trivia).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("honours") + '</h2></div><ul class="honours">' + L(p.honours).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></div></section>' +
      (vids ? '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("videos") + '</h2></div><div class="videos">' + vids + '</div><p class="note">' + t("videoNote") + '</p></div></section>' : "") +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("photos") + '</h2></div><div class="gallery">' + gal + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + t("sources") + '</h2></div><ul class="sources">' +
      (p.sources || []).map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a></li>'; }).join("") + '</ul></div></section>' +
      '</div>' +
      '<nav class="pager" aria-label="' + t("players") + '">' +
      '<a class="prev" style="' + cvars(prev) + '" href="' + pHref(prev.slug) + '"><span>&larr; ' + t("prev") + '</span><strong>' + esc(prev.last) + '</strong></a>' +
      '<a class="next" style="' + cvars(next) + '" href="' + pHref(next.slug) + '"><span>' + t("next") + ' &rarr;</span><strong>' + esc(next.last) + '</strong></a></nav>' +
      '<dialog class="lightbox" id="lightbox"><button class="btn-sq" type="button" data-close aria-label="' + t("close") + '">&times;</button><img alt=""><p></p></dialog>'
    );
    drawBars(p, "apps");
    document.title = p.first + " " + p.last + (lang === "it" ? ": storia, statistiche e foto" : ": story, stats and photos") + " · Vintage Football Players";
  }

  /* ---------- formazioni ---------- */
  /* numeri di maglia: quelli indicati; agli altri la posizione in elenco, saltando i numeri già presi */
  function shirtNumbers(l) {
    var used = {}; l.xi.forEach(function (x) { if (x.number) used[x.number] = 1; });
    return l.xi.map(function (x, i) { if (x.number) return x.number; var n = i + 1; while (used[n]) n++; used[n] = 1; return n; });
  }
  function lineRows(l) {
    var sizes = [1].concat(String(l.formation).split("-").map(Number)), rows = [], i = 0, nums = shirtNumbers(l);
    sizes.forEach(function (n) { rows.push(l.xi.slice(i, i + n).map(function (x, k) { return { x: x, n: nums[i + k] }; })); i += n; });
    return rows;
  }
  function shortName(x) { return x.short || x.name.split(" ").slice(-1)[0]; }
  function nameInitials(n) { return n.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase(); }
  /* icona tonda: foto se c'è, altrimenti le iniziali; il numero va in un bollino */
  function face(x, n) {
    return '<b class="ph">' + (x.photo ? '<img src="' + esc(img(x.photo.file, 200)) + '" alt="" loading="lazy">' : '<em>' + esc(nameInitials(x.name)) + '</em>') + '<sup class="no mono">' + n + '</sup></b>';
  }
  function pitch(l, mini) {
    var faces = !mini && l.xi.some(function (x) { return x.photo; });
    return '<div class="pitch' + (mini ? " mini" : "") + '" style="' + cvars(l) + '" role="img" aria-label="' + esc(l.formation + ": " + l.xi.map(function (x) { return x.name; }).join(", ")) + '">' +
      '<i class="pl-half"></i><i class="pl-circle"></i><i class="pl-box pl-t"></i><i class="pl-box pl-b"></i>' +
      lineRows(l).reverse().map(function (row) {
        return '<div class="pl-row">' + row.slice().reverse().map(function (o) {
          return '<span class="tok' + (faces ? " face" : "") + '">' + (faces ? face(o.x, o.n) : '<b>' + o.n + '</b>') + (mini ? "" : '<span>' + esc(shortName(o.x)) + '</span>' + (o.x.nat ? '<small class="mono">' + esc(o.x.nat) + '</small>' : "")) + '</span>';
        }).join("") + '</div>';
      }).join("") + '</div>';
  }
  /* poster al posto del campo disegnato, se la formazione ne ha uno */
  function luPoster(l) {
    var p = l.poster;
    return '<a class="lu-poster" href="' + esc(p.file) + '" target="_blank" rel="noopener"><img src="' + esc(p.file) + '" alt="' + esc(L(l.title) + " (" + l.formation + "): " + l.xi.map(function (x) { return x.name; }).join(", ")) + '"' + (p.width ? ' width="' + p.width + '" height="' + p.height + '"' : "") + '></a>';
  }
  function lineupCards() {
    return '<div class="lu-cards">' + lineups().map(function (l) {
      return '<a class="lu-card" style="' + cvars(l) + '" href="' + lHref(l.slug) + '">' + (l.icon ? '<span class="lu-icon"><img src="' + esc(l.icon) + '" alt="" loading="lazy"></span>' : pitch(l, true)) +
        '<div><span class="mono">' + esc(l.formation) + '</span><h3>' + esc(L(l.title)) + '</h3></div></a>';
    }).join("") + '</div>';
  }
  function renderLineups() {
    app.innerHTML = shell(
      '<section class="hero"><div class="wrap"><div class="row"><h1>' + t("lineups") + '</h1></div><p class="lede">' + t("lineupsLede") + '</p></div></section>' +
      '<section class="sec" style="padding-top:20px"><div class="wrap">' + lineupCards() + '</div></section>'
    );
    document.title = t("lineups") + " · Vintage Football Players";
  }
  function renderLineup(l) {
    var ls = lineups(), idx = ls.indexOf(l), nums = shirtNumbers(l);
    var order = l.xi.map(function (x, i) { return i; }).sort(function (a, b) { return nums[a] - nums[b]; });
    var list = order.map(function (i) { var x = l.xi[i];
      var pl = x.player && VFP.players[x.player];
      return '<li><b class="mono">' + nums[i] + '</b><div><strong>' + (pl ? '<a href="' + pHref(pl.slug) + '">' + esc(x.name) + '</a>' : esc(x.name)) + '</strong>' + (x.nat ? ' <span class="nat mono">' + esc(x.nat) + '</span>' : "") +
        (x.role ? '<span class="lu-role">' + esc(L(x.role)) + '</span>' : "") +
        (x.note ? '<p>' + esc(L(x.note)) + '</p>' : "") +
        (x.alt && x.alt.length ? '<p class="lu-alt"><span>' + t("altern") + ':</span> ' + x.alt.map(function (a) {
          var ap = a.player && VFP.players[a.player];
          return '<span class="nw">' + (ap ? '<a href="' + pHref(ap.slug) + '">' + esc(a.name) + '</a>' : esc(a.name)) + (a.nat ? ' <span class="nat mono">' + esc(a.nat) + '</span>' : "") + '</span>';
        }).join(", ") + '</p>' : "") + '</div></li>';
    }).join("");
    var extra = (l.bench && l.bench.length ? '<h3>' + t("bench") + '</h3><p>' + l.bench.map(function (x) {
      var pl = x.player && VFP.players[x.player];
      return pl ? '<a href="' + pHref(pl.slug) + '">' + esc(x.name) + '</a>' : esc(x.name);
    }).join(", ") + '</p>' : "") +
      (l.coach ? '<h3>' + t("coach") + '</h3><p>' + esc(l.coach.name) + (l.coach.nat ? ' <span class="nat mono">' + esc(l.coach.nat) + '</span>' : "") + '</p>' : "") +
      (l.poster && l.poster.credit ? '<p class="lu-credits">' + esc(L(l.poster.credit)) + '</p>' : "") +
      (!l.poster && l.xi.some(function (x) { return x.photo; }) ? '<h3>' + t("photos") + '</h3><ul class="lu-credits">' + l.xi.filter(function (x) { return x.photo; }).map(function (x) {
        var f = x.photo;
        return '<li>' + (f.source ? '<a href="' + commons(f.source) + '" target="_blank" rel="noopener">' + esc(x.name) + '</a>' : esc(x.name)) + ': ' + esc(L(f.author)) + ' · ' + esc(L(f.license)) + '</li>';
      }).join("") + '</ul>' : "");
    var pager = ls.length > 1 ? (function () {
      var prev = ls[(idx - 1 + ls.length) % ls.length], next = ls[(idx + 1) % ls.length];
      return '<nav class="pager" aria-label="' + t("lineups") + '">' +
        '<a class="prev" style="' + cvars(prev) + '" href="' + lHref(prev.slug) + '"><span>&larr; ' + t("prev") + '</span><strong>' + esc(L(prev.title)) + '</strong></a>' +
        '<a class="next" style="' + cvars(next) + '" href="' + lHref(next.slug) + '"><span>' + t("next") + ' &rarr;</span><strong>' + esc(L(next.title)) + '</strong></a></nav>';
    })() : "";
    app.innerHTML = shell(
      '<section class="lu-hero" style="' + cvars(l) + '"><div class="wrap">' +
      '<a class="back" href="' + lHref() + '">&larr; ' + t("allLineups") + '</a>' +
      '<span class="mono lu-mod">' + esc(l.formation) + '</span><h1>' + esc(L(l.title)) + '</h1>' +
      (l.intro ? L(l.intro).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join("") : "") +
      '</div></section>' +
      '<section class="sec"><div class="wrap lu-grid">' + (l.poster ? luPoster(l) : pitch(l)) +
      '<div><div class="sec-head"><h2>' + t("xi") + '</h2></div><ol class="lu-list">' + list + '</ol>' + extra + '</div></div></section>' +
      pager
    );
    document.title = L(l.title) + " · " + t("lineups") + " · Vintage Football Players";
  }

  function drawBars(p, metric) {
    var box = document.getElementById("bars");
    if (!box) return;
    var val = function (c) { return metric === "ratio" ? (c.apps ? c.goals / c.apps : 0) : (c[metric] || 0); };
    var max = Math.max.apply(null, p.clubs.map(val)) || 1;
    box.innerHTML = p.clubs.map(function (c, i) {
      var v = val(c);
      return '<button type="button" class="bar' + (c.loan ? " loan" : "") + '" data-club="' + i + '" aria-pressed="false">' +
        '<span class="team">' + esc(c.team) + '<small>' + esc(c.years) + (c.loan ? " · " + t("loan") : "") + '</small></span>' +
        '<span class="track"><span class="fill" data-w="' + (v / max * 100).toFixed(1) + '"></span></span>' +
        '<span class="val">' + (c.apps == null ? "n.d." : metric === "ratio" ? v.toFixed(2) : v) + '</span></button>';
    }).join("");
    requestAnimationFrame(function () { box.querySelectorAll(".fill").forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; }); });
    var top = p.clubs.reduce(function (a, c) { return val(c) > val(a) ? c : a; }, p.clubs[0]);
    document.getElementById("bar-detail").textContent = UI[lang].clubDetail(top);
    box._p = p;
  }

  /* ---------- eventi ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) {
      lang = b.getAttribute("data-lang"); try { localStorage.setItem("vfp-lang", lang); } catch (x) {}
      if (!HASH) { var cs = currentSlug(); location.assign(new URL(VFP.players[cs] ? pHref(cs) : /^formazioni/.test(cs) ? lHref(cs.slice(11)) : hHref(cs || "home"), document.baseURI).href); return; }
      document.documentElement.lang = lang; route(true); return;
    }
    var m = e.target.closest("[data-metric]");
    if (m) {
      document.querySelectorAll("[data-metric]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === m)); });
      var bx = document.getElementById("bars"); drawBars(bx._p, m.getAttribute("data-metric")); return;
    }
    var bar = e.target.closest("[data-club]");
    if (bar) {
      var bx2 = document.getElementById("bars");
      bx2.querySelectorAll(".bar").forEach(function (x) { x.setAttribute("aria-pressed", String(x === bar)); });
      document.getElementById("bar-detail").textContent = UI[lang].clubDetail(bx2._p.clubs[Number(bar.getAttribute("data-club"))]);
      return;
    }
    var yt = e.target.closest("[data-yt]");
    if (yt) {
      var id = yt.getAttribute("data-yt"), frame = yt.parentNode;
      frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      return;
    }
    var ph = e.target.closest("[data-photo]");
    if (ph) {
      var p = VFP.players[currentSlug()], f = p.photos[Number(ph.getAttribute("data-photo"))], d = document.getElementById("lightbox");
      d.querySelector("img").src = img(f.file, 1600); d.querySelector("img").alt = L(f.caption);
      d.querySelector("p").textContent = L(f.caption) + " · " + f.author + " · " + f.license;
      if (d.showModal) d.showModal(); return;
    }
    if (e.target.closest("[data-close]") || e.target.id === "lightbox") { var dl = document.getElementById("lightbox"); if (dl && dl.close) dl.close(); }
  });

  var lastWasFilter = false;
  function currentSlug() { var h = decodeURIComponent((location.hash || "").replace(/^#/, "")); return h || (PAGE && PAGE.slug) || ""; }
  function route(keepScroll) {
    var s = currentSlug();
    document.documentElement.lang = lang;
    if (VFP.players[s]) { renderPlayer(VFP.players[s]); if (!keepScroll) window.scrollTo(0, 0); return; }
    if (s === "formazioni") { renderLineups(); if (!keepScroll) window.scrollTo(0, 0); return; }
    if (/^formazioni\//.test(s) && lineupBySlug(s.slice(11))) { renderLineup(lineupBySlug(s.slice(11))); if (!keepScroll) window.scrollTo(0, 0); return; }
    document.title = "Vintage Football Players: " + (lang === "it" ? "calciatori del passato da non dimenticare" : "footballers of the past worth remembering");
    var catId = /^cat\//.test(s) ? s.slice(4) : null;
    var y = window.scrollY;
    renderHome(catId);
    if (catId || lastWasFilter) { window.scrollTo(0, y); lastWasFilter = !!catId; if (catId && !keepScroll) { var r = document.getElementById("reel-sec"); if (r && r.getBoundingClientRect().top < 0) r.scrollIntoView(); } return; }
    lastWasFilter = false;
    if (s === "progetto") { var a = document.getElementById("progetto"); if (a) a.scrollIntoView(); }
    else if (!keepScroll) window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", function () { route(false); });

  /* carica i file dei giocatori elencati in data/roster.js, poi disegna */
  function loadAll() {
    var missing = VFP.roster.filter(function (s) { return !VFP.players[s]; });
    if (!missing.length) return Promise.resolve();
    return Promise.all(missing.map(function (s) {
      return new Promise(function (res) {
        var sc = document.createElement("script"); sc.src = "data/players/" + s + ".js" + (window.VFP_V ? "?v=" + window.VFP_V : ""); sc.onload = res; sc.onerror = res; document.head.appendChild(sc);
      });
    }));
  }
  if (!HASH && !PAGE) {
    var h0 = currentSlug();
    if (VFP.roster.indexOf(h0) >= 0) { location.replace(new URL(pHref(h0), document.baseURI).href); return; }
    if (/^formazioni/.test(h0) && (h0 === "formazioni" || lineupBySlug(h0.slice(11)))) { location.replace(new URL(lHref(h0.slice(11)), document.baseURI).href); return; }
    if (lang === "en") { location.replace(new URL("en/" + location.hash, document.baseURI).href); return; }
  }
  loadAll().then(function () { route(false); });
})();
