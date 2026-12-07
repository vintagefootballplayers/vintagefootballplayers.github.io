/*
  Elenco dei giocatori, nell'ordine in cui compaiono nel carosello.
  Per aggiungere un giocatore:
  1. crea data/players/<slug>.js copiando uno dei file esistenti;
  2. aggiungi qui lo slug.
*/
window.VFP = window.VFP || { players: {}, add: function (p) { this.players[p.slug] = p; } };
VFP.roster = ["stojkovic", "figueroa", "oneill", "krankl", "asparuhov", "gonzalez", "georgescu", "sliskovic", "dzajic", "milla", "basler", "meroni", "friday", "riquelme", "zamora", "bojan", "yearwood", "letissier", "kipiani", "sparwasser", "vandekerkhof", "duckadam", "pace"];

/*
  Categorie di storia di vita. Un giocatore può stare in più categorie:
  per aggiungerlo basta mettere il suo slug in VFP.tags.
*/
VFP.categories = [
  { id: "vite-spezzate", name: { it: "Vite spezzate", en: "Lives cut short" },
    desc: { it: "Morti giovani o in modo tragico.", en: "Died young or in tragic circumstances." } },
  { id: "genio-sregolatezza", name: { it: "Genio e sregolatezza", en: "Genius and excess" },
    desc: { it: "Talento enorme, vissuto a modo loro.", en: "Huge talent, lived on their own terms." } },
  { id: "bandiere", name: { it: "Bandiere", en: "One-club heroes" },
    desc: { it: "Hanno legato la carriera a un club.", en: "Tied their careers to one club." } },
  { id: "una-notte", name: { it: "Una notte da ricordare", en: "One night to remember" },
    desc: { it: "Una partita li ha resi celebri.", en: "One match made them famous." } },
  { id: "treno-perso", name: { it: "Il treno perso", en: "The missed train" },
    desc: { it: "Un grande club o un grande torneo a un passo, mai raggiunto.", en: "A big club or a big tournament within reach, never reached." } },
  { id: "idoli-campioni", name: { it: "Idoli dei campioni", en: "Heroes of the greats" },
    desc: { it: "Ammirati da campioni più famosi di loro.", en: "Admired by stars more famous than them." } }
];
VFP.tags = {
  asparuhov: ["vite-spezzate", "treno-perso"],
  meroni: ["vite-spezzate", "genio-sregolatezza"],
  oneill: ["vite-spezzate", "genio-sregolatezza"],
  friday: ["vite-spezzate", "genio-sregolatezza", "treno-perso"],
  gonzalez: ["genio-sregolatezza", "idoli-campioni"],
  basler: ["genio-sregolatezza", "una-notte"],
  dzajic: ["bandiere"],
  georgescu: ["bandiere", "treno-perso"],
  krankl: ["bandiere", "una-notte"],
  figueroa: ["bandiere"],
  milla: ["una-notte"],
  sliskovic: ["treno-perso", "idoli-campioni"],
  stojkovic: ["idoli-campioni"],
  riquelme: ["bandiere", "genio-sregolatezza"],
  zamora: ["bandiere", "una-notte"],
  bojan: ["treno-perso"],
  yearwood: ["una-notte"],
  letissier: ["bandiere", "idoli-campioni"],
  kipiani: ["bandiere", "treno-perso", "vite-spezzate"],
  sparwasser: ["una-notte", "bandiere"],
  vandekerkhof: ["treno-perso", "una-notte"],
  duckadam: ["una-notte"],
  pace: ["genio-sregolatezza"]
};
