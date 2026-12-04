/*
 * Genera le pagine statiche per i motori di ricerca.
 * Uso, dalla cartella del sito:  node tools/pagine.js
 *
 * Crea o aggiorna:
 *   <slug>/index.html      scheda in italiano
 *   en/<slug>/index.html   scheda in inglese
 *   en/index.html          home in inglese
 *   index.html             home in italiano (testa e elenco giocatori)
 *   sitemap.xml, robots.txt
 *
 * Ogni pagina carica la stessa app: il testo scritto nell'HTML serve a chi
 * non esegue JavaScript (motori di ricerca, anteprime dei link) e viene
 * sostituito dall'app appena carica.
 * Va rilanciato ogni volta che si aggiunge o si modifica un giocatore.
 */
"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm");

var SITE = "https://vintagefootballplayers.github.io/";
var ROOT = path.resolve(__dirname, "..");
var NAME = "Vintage Football Players";
/* verifica di Google Search Console */
var GSC = "H2_GGsN_I6gHnbvdQZTA8ZpHwpoiZHUQ1EZMpqj-E1M";

/* carica roster e giocatori come fa il browser */
var ctx = {}; ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "data/roster.js"), "utf8"), ctx);
var VFP = ctx.VFP;

/* versione dei file: cambia quando cambia il contenuto, così i browser
   non usano copie vecchie di CSS e JS rimaste in cache */
var VER = (function () {
  var h = require("crypto").createHash("sha1");
  ["assets/app.js", "assets/style.css", "data/roster.js", "data/lineups.js"].forEach(function (f) { h.update(fs.readFileSync(path.join(ROOT, f))); });
  fs.readdirSync(path.join(ROOT, "data/players")).sort().forEach(function (f) { h.update(fs.readFileSync(path.join(ROOT, "data/players", f))); });
  return h.digest("hex").slice(0, 8);
})();
VFP.roster.forEach(function (s) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data/players", s + ".js"), "utf8"), ctx);
});
var players = VFP.roster.map(function (s) { return VFP.players[s]; });
vm.runInContext(fs.readFileSync(path.join(ROOT, "data/lineups.js"), "utf8"), ctx);
var lineups = VFP.lineups || [];

var T = {
  it: {
    homeTitle: NAME + ": calciatori del passato da non dimenticare",
    homeDesc: "Calciatori del passato da non dimenticare: squadre, statistiche, storie, curiosità, video e foto. In italiano e inglese.",
    homeH1: "Calciatori del passato da non dimenticare",
    pTitle: function (p) { return p.first + " " + p.last + ": storia, statistiche e foto · " + NAME; },
    players: "Giocatori", story: "Storia", honours: "Palmarès", sources: "Fonti",
    born: "Nato", position: "Ruolo", country: "Nazionale", career: "Carriera",
    apps: "presenze", goals: "gol"
  },
  en: {
    homeTitle: NAME + ": footballers of the past worth remembering",
    homeDesc: "Footballers of the past worth remembering: clubs, stats, stories, trivia, videos and photos. In Italian and English.",
    homeH1: "Footballers of the past worth remembering",
    pTitle: function (p) { return p.first + " " + p.last + ": story, stats and photos · " + NAME; },
    players: "Players", story: "Story", honours: "Honours", sources: "Sources",
    born: "Born", position: "Position", country: "Country", career: "Career",
    apps: "apps", goals: "goals"
  }
};

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function L(o, lang) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] || o.it || "")); }
function date(iso, lang) {
  var short = iso.length === 7, d = new Date((short ? iso + "-15" : iso) + "T12:00:00Z");
  return d.toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", short ? { month: "long", year: "numeric", timeZone: "UTC" } : { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
function url(lang, slug) { return SITE + (lang === "en" ? "en/" : "") + (slug ? slug + "/" : ""); }
function photoUrl(f) {
  if (/^assets\//.test(f.file)) return SITE + f.file;
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(decodeURIComponent(f.file)) + "?width=1200";
}

/* statistiche visite: https://vintagefootballplayers.goatcounter.com (GoatCounter, senza cookie) */
var GOATCOUNTER = "vintagefootballplayers";

function head(o) {
  return '<!doctype html>\n<html lang="' + o.lang + '">\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    (o.base ? '<base href="' + o.base + '">\n' : "") +
    '<title>' + esc(o.title) + '</title>\n' +
    '<meta name="description" content="' + esc(o.desc) + '">\n' +
    '<link rel="canonical" href="' + o.url + '">\n' +
    (o.url === SITE ? '<meta name="google-site-verification" content="' + GSC + '">\n' : "") +
    '<link rel="alternate" hreflang="it" href="' + o.it + '">\n' +
    '<link rel="alternate" hreflang="en" href="' + o.en + '">\n' +
    '<link rel="alternate" hreflang="x-default" href="' + o.it + '">\n' +
    '<meta property="og:site_name" content="' + NAME + '">\n' +
    '<meta property="og:type" content="' + (o.image ? "profile" : "website") + '">\n' +
    '<meta property="og:title" content="' + esc(o.ogTitle || o.title) + '">\n' +
    '<meta property="og:description" content="' + esc(o.desc) + '">\n' +
    '<meta property="og:url" content="' + o.url + '">\n' +
    '<meta property="og:locale" content="' + (o.lang === "it" ? "it_IT" : "en_GB") + '">\n' +
    (o.image ? '<meta property="og:image" content="' + esc(o.image) + '">\n<meta name="twitter:card" content="summary_large_image">\n' : "") +
    (o.jsonld ? '<script type="application/ld+json">' + JSON.stringify(o.jsonld).replace(/</g, "\\u003c") + '</script>\n' : "") +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">\n' +
    '<link rel="stylesheet" href="assets/style.css?v=' + VER + '">\n' +
    '<script>window.VFP_V = "' + VER + '";</script>\n' +
    (o.page ? '<script>window.VFP_PAGE = ' + JSON.stringify(o.page) + ';</script>\n' : "") +
    '</head>\n<body>\n';
}
function foot() {
  return '<script src="data/roster.js?v=' + VER + '"></script>\n<script src="data/lineups.js?v=' + VER + '"></script>\n<script src="assets/app.js?v=' + VER + '"></script>\n' +
    '<script data-goatcounter="https://' + GOATCOUNTER + '.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n</body>\n</html>\n';
}

/* elenco giocatori con link veri: serve ai motori per trovare le schede */
function list(lang, prefix) {
  return '<nav class="static-list" aria-label="' + T[lang].players + '"><h2>' + T[lang].players + '</h2><ul>' +
    players.map(function (p) {
      return '<li><a href="' + prefix + p.slug + '/">' + esc(p.first + " " + p.last) + '</a> · ' + esc(L(p.country, lang)) + ', ' + esc(p.years) + '</li>';
    }).join("") + '</ul></nav>';
}

function homeBody(lang) {
  return '<div id="app"><div class="static wrap">' +
    '<h1>' + esc(T[lang].homeH1) + '</h1><p>' + esc(T[lang].homeDesc) + '</p>' +
    list(lang, "") + '</div></div>\n';
}

function playerBody(p, lang) {
  var t = T[lang], tot = p.totals || {};
  var facts = [
    [t.born, (p.born && p.born.date ? date(p.born.date, lang) : "") + (p.born && p.born.place ? ", " + p.born.place : "")],
    [t.position, L(p.position, lang)], [t.country, L(p.country, lang)], [t.career, p.years]
  ];
  return '<div id="app"><article class="static wrap">' +
    '<p><a href="' + (lang === "en" ? "en/" : "./") + '">' + NAME + '</a></p>' +
    '<h1>' + esc(p.first + " " + p.last) + '</h1>' +
    (p.nickname ? '<p>' + esc(L(p.nickname, lang)) + '</p>' : "") +
    '<p>' + esc(L(p.tagline, lang)) + '</p>' +
    '<ul>' + facts.map(function (f) { return '<li>' + esc(f[0]) + ': ' + esc(f[1]) + '</li>'; }).join("") +
    '<li>' + esc(tot.apps) + ' ' + t.apps + ', ' + esc(tot.goals) + ' ' + t.goals + '</li></ul>' +
    '<h2>' + t.story + '</h2>' + L(p.story, lang).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join("") +
    (p.honours ? '<h2>' + t.honours + '</h2><ul>' + L(p.honours, lang).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : "") +
    '<h2>' + t.sources + '</h2><ul>' + (p.sources || []).map(function (s) { return '<li><a href="' + esc(s.url) + '" rel="nofollow">' + esc(s.label) + '</a></li>'; }).join("") + '</ul>' +
    list(lang, lang === "en" ? "en/" : "") + '</article></div>\n';
}

function personLd(p, lang) {
  var wiki = (p.sources || []).filter(function (s) { return /wikipedia\.org/.test(s.url); }).map(function (s) { return s.url; });
  var o = {
    "@context": "https://schema.org", "@type": "Person",
    name: p.first + " " + p.last, description: L(p.tagline, lang), url: url(lang, p.slug),
    jobTitle: lang === "it" ? "Calciatore" : "Footballer"
  };
  if (p.born && p.born.date) o.birthDate = p.born.date;
  if (p.died && p.died.date) o.deathDate = p.died.date;
  if (p.photos && p.photos[0]) o.image = photoUrl(p.photos[0]);
  if (wiki.length) o.sameAs = wiki;
  return o;
}

function write(rel, html) {
  var f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

/* home */
["it", "en"].forEach(function (lang) {
  var html = head({
    lang: lang, base: lang === "en" ? "../" : "", title: T[lang].homeTitle, desc: T[lang].homeDesc,
    url: url(lang), it: url("it"), en: url("en"), page: lang === "en" ? { lang: "en" } : null
  }) + homeBody(lang) + foot();
  write(lang === "en" ? "en/index.html" : "index.html", html);
});

/* schede */
players.forEach(function (p) {
  ["it", "en"].forEach(function (lang) {
    var html = head({
      lang: lang, base: lang === "en" ? "../../" : "../",
      title: T[lang].pTitle(p), ogTitle: p.first + " " + p.last, desc: L(p.tagline, lang),
      url: url(lang, p.slug), it: url("it", p.slug), en: url("en", p.slug),
      image: p.photos && p.photos[0] ? photoUrl(p.photos[0]) : null,
      jsonld: personLd(p, lang), page: { slug: p.slug, lang: lang }
    }) + playerBody(p, lang) + foot();
    write((lang === "en" ? "en/" : "") + p.slug + "/index.html", html);
  });
});

/* formazioni */
var LU = {
  it: { title: "Formazioni a tema · " + NAME, desc: "Formazioni a tema di tutti i tempi: undici giocatori, un modulo e il perché di ogni scelta.", h1: "Formazioni", xi: "Gli undici", bench: "Panchina", coach: "Allenatore", photos: "Foto", altern: "Alternative" },
  en: { title: "Themed line-ups · " + NAME, desc: "All-time themed line-ups: eleven players, a formation and the reason for each choice.", h1: "Line-ups", xi: "The eleven", bench: "Bench", coach: "Coach", photos: "Photos", altern: "Alternatives" }
};
function luList(lang) {
  return '<ul>' + lineups.map(function (l) {
    return '<li><a href="' + (lang === "en" ? "en/" : "") + 'formazioni/' + l.slug + '/">' + esc(L(l.title, lang)) + '</a> (' + esc(l.formation) + ')</li>';
  }).join("") + '</ul>';
}
function luName(x, lang) {
  return x.player && VFP.players[x.player] ? '<a href="' + (lang === "en" ? "en/" : "") + x.player + '/">' + esc(x.name) + '</a>' : esc(x.name);
}
if (lineups.length) {
  ["it", "en"].forEach(function (lang) {
    var pre = lang === "en" ? "en/" : "";
    write(pre + "formazioni/index.html", head({
      lang: lang, base: lang === "en" ? "../../" : "../", title: LU[lang].title, desc: LU[lang].desc,
      url: url(lang, "formazioni"), it: url("it", "formazioni"), en: url("en", "formazioni"),
      page: { slug: "formazioni", lang: lang }
    }) + '<div id="app"><div class="static wrap"><p><a href="' + (pre || "./") + '">' + NAME + '</a></p><h1>' + LU[lang].h1 + '</h1><p>' + esc(LU[lang].desc) + '</p>' + luList(lang) + '</div></div>\n' + foot());
    lineups.forEach(function (l) {
      var names = l.xi.map(function (x) { return x.name; });
      var desc = L(l.title, lang) + " (" + l.formation + "): " + names.join(", ") + ".";
      var body = '<div id="app"><article class="static wrap"><p><a href="' + pre + 'formazioni/">' + LU[lang].h1 + '</a></p>' +
        '<h1>' + esc(L(l.title, lang)) + '</h1><p>' + esc(l.formation) + '</p>' +
        (l.intro ? L(l.intro, lang).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join("") : "") +
        '<h2>' + LU[lang].xi + '</h2><ol>' + l.xi.map(function (x) { return '<li>' + luName(x, lang) + (x.nat ? ' (' + esc(x.nat) + ')' : "") + (x.role ? ', ' + esc(L(x.role, lang)) : "") + (x.note ? ': ' + esc(L(x.note, lang)) : "") +
          (x.alt && x.alt.length ? '<br>' + LU[lang].altern + ': ' + x.alt.map(function (a) { return luName(a, lang) + (a.nat ? ' (' + esc(a.nat) + ')' : ""); }).join(", ") : "") + '</li>'; }).join("") + '</ol>' +
        (l.bench && l.bench.length ? '<h2>' + LU[lang].bench + '</h2><p>' + l.bench.map(function (x) { return luName(x, lang); }).join(", ") + '</p>' : "") +
        (l.coach ? '<h2>' + LU[lang].coach + '</h2><p>' + esc(l.coach.name) + '</p>' : "") +
        (l.poster ? '<p><img src="' + esc(l.poster.file) + '" alt="' + esc(L(l.title, lang)) + '" width="' + l.poster.width + '" height="' + l.poster.height + '" style="max-width:100%;height:auto"></p>' + (l.poster.credit ? '<p>' + esc(L(l.poster.credit, lang)) + '</p>' : "") : "") +
        (!l.poster && l.xi.some(function (x) { return x.photo; }) ? '<h2>' + LU[lang].photos + '</h2><ul>' + l.xi.filter(function (x) { return x.photo; }).map(function (x) {
          return '<li>' + esc(x.name) + ': ' + esc(L(x.photo.author, lang)) + ', ' + esc(L(x.photo.license, lang)) + (x.photo.source ? ', <a href="https://commons.wikimedia.org/wiki/File:' + esc(x.photo.source) + '" rel="nofollow">Wikimedia Commons</a>' : "") + '</li>';
        }).join("") + '</ul>' : "") +
        '<h2>' + LU[lang].h1 + '</h2>' + luList(lang) + '</article></div>\n';
      write(pre + "formazioni/" + l.slug + "/index.html", head({
        lang: lang, base: lang === "en" ? "../../../" : "../../",
        title: L(l.title, lang) + " · " + LU[lang].h1 + " · " + NAME, ogTitle: L(l.title, lang), desc: desc.length > 300 ? desc.slice(0, 297) + "..." : desc,
        url: url(lang, "formazioni/" + l.slug), it: url("it", "formazioni/" + l.slug), en: url("en", "formazioni/" + l.slug),
        page: { slug: "formazioni/" + l.slug, lang: lang }, image: l.poster ? SITE + l.poster.file : null
      }) + body + foot());
    });
  });
}

/* sitemap e robots */
var today = new Date().toISOString().slice(0, 10);
function entry(slug) {
  return ["it", "en"].map(function (lang) {
    return '  <url><loc>' + url(lang, slug) + '</loc><lastmod>' + today + '</lastmod>' +
      '<xhtml:link rel="alternate" hreflang="it" href="' + url("it", slug) + '"/>' +
      '<xhtml:link rel="alternate" hreflang="en" href="' + url("en", slug) + '"/></url>';
  }).join("\n");
}
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  [entry("")].concat(players.map(function (p) { return entry(p.slug); }))
    .concat(lineups.length ? [entry("formazioni")].concat(lineups.map(function (l) { return entry("formazioni/" + l.slug); })) : []).join("\n") + '\n</urlset>\n');
write("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n");

console.log("pagine generate: " + (2 + players.length * 2 + (lineups.length ? 2 + lineups.length * 2 : 0)) + ", giocatori: " + players.length + ", formazioni: " + lineups.length);
