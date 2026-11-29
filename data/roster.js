/*
  Elenco dei giocatori, nell'ordine in cui compaiono nel carosello.
  Per aggiungere un giocatore:
  1. crea data/players/<slug>.js copiando uno dei file esistenti;
  2. aggiungi qui lo slug.
*/
window.VFP = window.VFP || { players: {}, add: function (p) { this.players[p.slug] = p; } };
VFP.roster = ["stojkovic", "figueroa", "oneill", "krankl", "asparuhov", "gonzalez", "georgescu", "sliskovic", "dzajic", "milla", "basler", "meroni", "friday"];
