/*
  Formazioni a tema scelte da Antonio (es. "La Jugoslavia di tutti i tempi").
  Ogni formazione:
  {
    slug: "jugoslavia",                       indirizzo: /formazioni/jugoslavia/
    title: { it: "...", en: "..." },
    intro: { it: ["paragrafo", ...], en: [...] },   perché questa formazione (facoltativo)
    formation: "4-3-3",                       moduli: numeri separati da trattini, portiere escluso
    color: "#0c4076", ink: "#ffffff",         colori del campo e delle scritte
    xi: [ 11 giocatori: prima il portiere, poi reparto per reparto dalla difesa
          all'attacco; in ogni reparto da destra a sinistra.
      { name: "Dragan Džajić", short: "Džajić", player: "dzajic",   player = slug se ha una scheda sul sito
        note: { it: "...", en: "..." } }                            facoltativa
    ],
    bench: [ { name: "...", player: "..." } ],   facoltativa
    coach: { name: "..." }                       facoltativo
  }
*/
window.VFP = window.VFP || { players: {}, add: function (p) { this.players[p.slug] = p; } };
VFP.lineups = [];
