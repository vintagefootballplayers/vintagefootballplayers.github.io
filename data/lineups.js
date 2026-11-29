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
        number: 10,                                                 numero di maglia, facoltativo
        nat: "SRB",                                                 sigla FIFA della nazionale, facoltativa
        note: { it: "...", en: "..." } }                            facoltativa
    ],
    bench: [ { name: "...", player: "..." } ],   facoltativa
    coach: { name: "..." }                       facoltativo
  }
*/
window.VFP = window.VFP || { players: {}, add: function (p) { this.players[p.slug] = p; } };
VFP.lineups = [
  {
    slug: "argentina",
    title: { it: "La migliore Argentina di tutti i tempi", en: "Argentina's all-time best XI" },
    formation: "4-2-3-1",
    color: "#75aadb", ink: "#0b1f3a",
    xi: [
      { name: "Ubaldo Fillol" },
      { name: "Javier Zanetti" },
      { name: "Daniel Passarella" },
      { name: "Alberto Tarantini" },
      { name: "Juan Pablo Sorín" },
      { name: "Alfredo Di Stéfano", short: "Di Stéfano" },
      { name: "Juan Sebastián Verón" },
      { name: "Lionel Messi" },
      { name: "Diego Armando Maradona" },
      { name: "Omar Sívori" },
      { name: "Gabriel Batistuta" }
    ],
    coach: { name: "Carlos Bilardo" }
  },
  {
    slug: "austria",
    title: { it: "La migliore Austria di tutti i tempi", en: "Austria's all-time best XI" },
    formation: "4-2-4",
    color: "#c8102e", ink: "#ffffff",
    xi: [
      { name: "Friedrich Koncilia" },
      { name: "Gerhard Hanappi" },
      { name: "Ernst Happel" },
      { name: "Bruno Pezzey" },
      { name: "David Alaba" },
      { name: "Herbert Prohaska" },
      { name: "Ernst Ocwirk" },
      { name: "Matthias Sindelar", number: 10 },
      { name: "Josef Bican", number: 7 },
      { name: "Toni Polster", number: 9 },
      { name: "Hans Krankl", player: "krankl", number: 11 }
    ]
  },
  {
    slug: "concacaf",
    title: { it: "La nazionale CONCACAF di tutti i tempi", en: "CONCACAF's all-time XI" },
    formation: "4-4-2",
    color: "#006847", ink: "#ffffff",
    xi: [
      { name: "Keylor Navas", nat: "CRC", number: 1 },
      { name: "Steve Cherundolo", nat: "USA", number: 2 },
      { name: "Rafael Márquez", nat: "MEX", number: 4 },
      { name: "Alexi Lalas", nat: "USA", number: 5 },
      { name: "Alphonso Davies", nat: "CAN", number: 3 },
      { name: "Christian Pulisic", nat: "USA", number: 8 },
      { name: "Claudio Reyna", nat: "USA", number: 7 },
      { name: "Andrés Guardado", nat: "MEX", number: 6 },
      { name: "Jorge \"Mágico\" González", short: "Mágico", player: "gonzalez", nat: "SLV", number: 10 },
      { name: "Hugo Sánchez", nat: "MEX", number: 9 },
      { name: "Dwight Yorke", nat: "TRI", number: 11 }
    ],
    coach: { name: "Bruce Arena", nat: "USA" }
  }
];
