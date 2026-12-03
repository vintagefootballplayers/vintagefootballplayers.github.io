# vintagefootballplayers

Sito statico (HTML, CSS, JavaScript senza dipendenze), bilingue italiano/inglese.

## Struttura

- `index.html`: home in italiano; `en/index.html` home in inglese.
- `<slug>/index.html` e `en/<slug>/index.html`: una pagina per giocatore e lingua (es. `krankl/`, `en/krankl/`), con titolo, descrizione e testo già nell'HTML per i motori di ricerca. Le genera `node tools/pagine.js`, insieme a `sitemap.xml` e `robots.txt`. I vecchi indirizzi `#<slug>` portano alla pagina nuova.
- `assets/style.css`, `assets/app.js`: grafica e logica.
- `data/roster.js`: elenco e ordine dei giocatori nel carosello.
- `data/players/<slug>.js`: un file per giocatore, con testi IT/EN, statistiche, Mondiali, curiosità, palmarès, video YouTube, foto Wikimedia Commons e fonti.

## Aggiungere un giocatore

1. Copia un file in `data/players/` e rinominalo con il nuovo slug.
2. Compila i campi. Le foto vanno indicate con il nome del file su Wikimedia Commons, autore e licenza. I video con l'id YouTube.
3. Aggiungi lo slug in `data/roster.js`.
4. Lancia `node tools/pagine.js` per rigenerare le pagine e la sitemap.

## Pubblicazione

Funziona così com'è su GitHub Pages (Settings > Pages > branch `main`, cartella root) o su Netlify (trascinando la cartella).

## Statistiche visite

Le pagine includono GoatCounter (senza cookie, nessun banner privacy). Il codice sito è nella variabile `GOATCOUNTER` di `tools/pagine.js`; le statistiche si leggono su https://vintagefootballplayers.goatcounter.com dopo il login.
