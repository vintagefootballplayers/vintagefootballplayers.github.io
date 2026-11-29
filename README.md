# vintagefootballplayers

Sito statico (HTML, CSS, JavaScript senza dipendenze), bilingue italiano/inglese.

## Struttura

- `index.html`: unica pagina. La home è `#home`, ogni giocatore ha il suo indirizzo `#<slug>` (es. `#krankl`).
- `assets/style.css`, `assets/app.js`: grafica e logica.
- `data/roster.js`: elenco e ordine dei giocatori nel carosello.
- `data/players/<slug>.js`: un file per giocatore, con testi IT/EN, statistiche, Mondiali, curiosità, palmarès, video YouTube, foto Wikimedia Commons e fonti.

## Aggiungere un giocatore

1. Copia un file in `data/players/` e rinominalo con il nuovo slug.
2. Compila i campi. Le foto vanno indicate con il nome del file su Wikimedia Commons, autore e licenza. I video con l'id YouTube.
3. Aggiungi lo slug in `data/roster.js`.

## Pubblicazione

Funziona così com'è su GitHub Pages (Settings > Pages > branch `main`, cartella root) o su Netlify (trascinando la cartella).
