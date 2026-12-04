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
        note: { it: "...", en: "..." },                             facoltativa
        role: { it: "Portiere", en: "Goalkeeper" },                 ruolo, facoltativo
        alt: [ { name: "...", nat: "URU", player: "..." } ],        alternative per il ruolo, facoltative
        photo: { file: "assets/img/...", source: "File_Commons.jpg",   facoltativa: icona tonda sul campo;
                 author: "...", license: "..." } }                    se una formazione ha foto, chi non
                                                                      ce l'ha mostra le iniziali
    ],
    poster: { file: "assets/img/...", width: 1200, height: 1607,    facoltativo: immagine al posto del
              credit: { it: "...", en: "..." } },                    campo disegnato (e dei crediti foto)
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
    poster: { file: "assets/img/formazioni/argentina/poster.jpg", width: 1200, height: 1607,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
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
    poster: { file: "assets/img/formazioni/austria/poster.jpg", width: 1200, height: 1611,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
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
    poster: { file: "assets/img/formazioni/concacaf/poster.jpg", width: 1200, height: 1607,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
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
  },
  {
    slug: "brasile",
    title: { it: "Il Brasile migliore di tutti i tempi", en: "Brazil's all-time best XI" },
    formation: "4-2-4",
    color: "#ffdc02", ink: "#00562a",
    poster: { file: "assets/img/formazioni/brasile/poster.jpg", width: 1200, height: 1607,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
    xi: [
      { name: "Gilmar", number: 1,
      photo: { file: "assets/img/formazioni/brasile/gilmar.jpg", source: "Gilmar_(cropped).jpg", author: "Aftonbladet", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Cafu", number: 2,
      photo: { file: "assets/img/formazioni/brasile/cafu.jpg", source: "Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg", author: "Lula Oficial", license: "CC BY-SA 4.0" } },
      { name: "Bellini", number: 4,
      photo: { file: "assets/img/formazioni/brasile/bellini.jpg", source: "Bellini%2C_jogador_de_futebol%2C_1961.tif", author: "Arquivo Nacional", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Thiago Silva", short: "Thiago Silva", number: 5,
      photo: { file: "assets/img/formazioni/brasile/thiagosilva.jpg", source: "20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Thiago_Silva_850_1582.jpg", author: "Granada", license: "CC BY-SA 4.0" } },
      { name: "Roberto Carlos", short: "Roberto Carlos", number: 3,
      photo: { file: "assets/img/formazioni/brasile/robertocarlos.jpg", source: "LS3_1288_%2853332367864%29_%28cropped%29.jpg", author: "Web Summit", license: "CC BY 2.0" } },
      { name: "Sócrates", number: 8,
      photo: { file: "assets/img/formazioni/brasile/socrates.jpg", source: "Socrates_elgrafico_1983.jpg", author: "El Gráfico", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Didi", number: 6,
      photo: { file: "assets/img/formazioni/brasile/didi.jpg", source: "Waldir_Pereira_1958.jpg", author: "Emilio Ronchini (Mondadori)", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Garrincha", number: 7,
      photo: { file: "assets/img/formazioni/brasile/garrincha.jpg", source: "Manoel_Francisco_dos_Santos-Garrincha.jpg", author: "El Gráfico", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Ronaldo", number: 9,
      photo: { file: "assets/img/formazioni/brasile/ronaldo.jpg", source: "12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg", author: "Lula Oficial", license: "CC BY-SA 4.0" } },
      { name: "Pelé", number: 10,
      photo: { file: "assets/img/formazioni/brasile/pele.jpg", source: "Pele_con_brasil_%28cropped%29.jpg", author: "El Gráfico", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Ronaldinho", number: 11,
      photo: { file: "assets/img/formazioni/brasile/ronaldinho.jpg", source: "2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg", author: "Web Summit", license: "CC BY 2.0" } }
    ]
  },
  {
    slug: "jugoslavia",
    title: { it: "La Jugoslavia migliore di tutti i tempi", en: "Yugoslavia's all-time best XI" },
    formation: "4-2-3-1",
    color: "#0c4076", ink: "#ffffff",
    poster: { file: "assets/img/formazioni/jugoslavia/poster.jpg", width: 1200, height: 1607,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
    xi: [
      { name: "Jan Oblak", number: 1,
        photo: { file: "assets/img/formazioni/jugoslavia/oblak.jpg", source: "Jan_Oblak_2019.jpg", author: "Анна Нэсси", license: "CC BY-SA 3.0" } },
      { name: "Darijo Srna", number: 2,
        photo: { file: "assets/img/formazioni/jugoslavia/srna.jpg", source: "Darijo_Srna_2020.jpg", author: "football.ua", license: "CC BY-SA 3.0" } },
      { name: "Velibor Vasović", number: 5,
        photo: { file: "assets/img/formazioni/jugoslavia/vasovic.jpg", source: "Velibor_Vasovic.jpg", author: "Ron Kroon / Anefo, Nationaal Archief", license: "CC BY-SA 3.0 nl" } },
      { name: "Siniša Mihajlović", number: 4,
        photo: { file: "assets/img/formazioni/jugoslavia/mihajlovic.jpg", source: "Sinisa_2015_%28cropped%29.jpg", author: "Photo2023", license: "CC0" } },
      { name: "Robert Jarni", number: 3,
        photo: { file: "assets/img/formazioni/jugoslavia/jarni.jpg", author: { it: "Figurina d'epoca", en: "Period sticker" }, license: { it: "fonte da verificare", en: "source to be confirmed" } } },
      { name: "Vladimir Jugović", number: 6,
        photo: { file: "assets/img/formazioni/jugoslavia/jugovic.jpg", source: "Jugovic_2019.jpg", author: "Gagibgd", license: "CC BY-SA 4.0" } },
      { name: "Luka Modrić", number: 7,
        photo: { file: "assets/img/formazioni/jugoslavia/modric.jpg", source: "Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg", author: "Bryan Berlin", license: "CC BY-SA 4.0" } },
      { name: "Dejan Savićević", number: 9,
        photo: { file: "assets/img/formazioni/jugoslavia/savicevic.jpg", source: "Dejan_Savi%C4%87evi%C4%87.jpg", author: "Christophe95", license: "CC BY-SA 3.0" } },
      { name: "Dragan Stojković", player: "stojkovic", number: 8,
        photo: { file: "assets/img/formazioni/jugoslavia/stojkovic.jpg", source: "Dragan_Stojkovic_Piksi_2024.png", author: "Сборная России по футболу", license: "CC BY 3.0" } },
      { name: "Dragan Džajić", player: "dzajic", number: 11,
        photo: { file: "assets/img/formazioni/jugoslavia/dzajic.jpg", source: "Dragan_D%C5%BEaji%C4%87_%28cropped%29.jpg", author: "Anefo, Nationaal Archief", license: "CC BY-SA 3.0 nl" } },
      { name: "Edin Džeko", number: 10,
        photo: { file: "assets/img/formazioni/jugoslavia/dzeko.jpg", source: "20150331_2026_AUT_BIH_2177_Edin_D%C5%BEeko_%28cropped%29.jpg", author: "Ailura", license: "CC BY-SA 3.0 at" } }
    ]
  },
  {
    slug: "urss",
    title: { it: "La migliore URSS di sempre", en: "The USSR's all-time best XI" },
    formation: "4-3-3",
    color: "#a8001c", ink: "#ffd23f",
    poster: { file: "assets/img/formazioni/urss/poster.jpg", width: 1200, height: 1607,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
    xi: [
      { name: "Rinat Dasaev", number: 1,
        photo: { file: "assets/img/formazioni/urss/dasaev.jpg", source: "Rinat_Dasaev.jpg", author: "Дмитрий Голубович", license: "CC BY-SA 3.0" } },
      { name: "Vladimir Bessonov", number: 2,
        photo: { file: "assets/img/formazioni/urss/bessonov.jpg", source: "Volodymyr_Bezsonov.JPG", author: "Fcvolyn.com", license: "CC BY-SA 1.0" } },
      { name: "Albert Šesternëv", number: 5,
        photo: { file: "assets/img/formazioni/urss/shesternyov.jpg", source: "Albert_Shesternyov_Panini_1970.jpg", author: "Panini", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Kakha Kaladze", number: 6,
        photo: { file: "assets/img/formazioni/urss/kaladze.jpg", source: "Kakha_Kaladze_2021.png", author: "Real TV", license: "CC BY-SA 4.0" } },
      { name: "Anatolij Demianenko", number: 3,
        photo: { file: "assets/img/formazioni/urss/demianenko.jpg", source: "Anatoliy_Demyanenko.jpeg", author: "Маркиян Лысейко", license: "CC BY-SA 3.0" } },
      { name: "Henrikh Mkhitaryan", number: 8,
        photo: { file: "assets/img/formazioni/urss/mkhitaryan.jpg", source: "Henrikh_Mkhitaryan_2017.jpg", author: "Дмитрий Голубович", license: "CC BY-SA 3.0" } },
      { name: "Valerij Voronin", number: 4,
        photo: { file: "assets/img/formazioni/urss/voronin.jpg", source: "Valery_Voronin_1966.jpg", author: "Dmitry Donskoy", license: "CC BY-SA 3.0" } },
      { name: "Davit Kipiani", player: "kipiani", number: 10,
        photo: { file: "assets/img/formazioni/urss/kipiani.jpg", source: "David_Kipiani.1981.jpg", author: "Hans van Dijk / Anefo", license: "CC0" } },
      { name: "Igor Belanov", number: 7,
        photo: { file: "assets/img/formazioni/urss/belanov.jpg", source: "Ihor_Belanov.jpeg", author: "Илья Хохлов", license: "CC BY-SA 3.0" } },
      { name: "Andriy Shevchenko", number: 9,
        photo: { file: "assets/img/formazioni/urss/shevchenko.jpg", source: "Andriy_Shevchenko_Volia_Space_03_%28cropped%29.png", author: { it: "Ministero della gioventù e dello sport dell'Ucraina", en: "Ministry of Youth and Sports of Ukraine" }, license: "CC BY 4.0" } },
      { name: "Oleg Blokhin", number: 11,
        photo: { file: "assets/img/formazioni/urss/blokhin.jpg", source: "Oleg_Blokhin2013.jpg", author: "Илья Хохлов", license: "CC BY-SA 3.0" } }
    ]
  },
  {
    slug: "europa70",
    title: { it: "L'Europa degli anni '70", en: "Europe's 1970s XI" },
    formation: "4-3-3",
    color: "#003399", ink: "#ffcc00",
    poster: { file: "assets/img/formazioni/europa70/poster-2.jpg", width: 1200, height: 1789,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
    xi: [
      { name: "Dino Zoff", nat: "ITA", number: 1,
        photo: { file: "assets/img/formazioni/europa70/zoff.jpg", source: "Dino_Zoff_%281974%29.jpg", author: "Bert Verhoeff / Anefo, Nationaal Archief", license: "CC BY-SA 3.0 nl" } },
      { name: "Berti Vogts", nat: "FRG", number: 2,
        photo: { file: "assets/img/formazioni/europa70/vogts.jpg", source: "Berti_Vogts_M%C3%A9xico_70.jpg", author: "Panini", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Franz Beckenbauer", nat: "FRG", number: 4,
        photo: { file: "assets/img/formazioni/europa70/beckenbauer.jpg", source: "Franz_Beckenbauer_1972.jpg", author: { it: "Autore sconosciuto", en: "Unknown author" }, license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Bobby Moore", nat: "ENG", number: 5,
        photo: { file: "assets/img/formazioni/europa70/moore.jpg", source: "Bobby_Moore_1969.jpg", author: "Eric Koch / Anefo, Nationaal Archief", license: "CC BY-SA 3.0 nl" } },
      { name: "Giacinto Facchetti", nat: "ITA", number: 3,
        photo: { file: "assets/img/formazioni/europa70/facchetti.jpg", source: "Giacinto_Facchetti_M%C3%A9xico_70.jpg", author: "Panini", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Johan Neeskens", nat: "NED", number: 6,
        photo: { file: "assets/img/formazioni/europa70/neeskens.jpg", source: "Johan_Neeskens_1974.jpg", author: "Rob Mieremet / Anefo, Nationaal Archief", license: "CC BY-SA 3.0 nl" } },
      { name: "Günter Netzer", nat: "FRG", number: 8,
        photo: { file: "assets/img/formazioni/europa70/netzer.jpg", source: "Autogrammstunde_mit_Fu%C3%9Fballspieler_G%C3%BCnter_Netzer_%28Kiel_66.107%29.jpg", author: "Friedrich Magnussen, Stadtarchiv Kiel", license: "CC BY-SA 3.0 de" } },
      { name: "Johan Cruijff", short: "Cruijff", nat: "NED", number: 10,
        photo: { file: "assets/img/formazioni/europa70/cruyff.jpg", source: "Johan_Cruijff_%281974%29.jpg", author: "Rob Mieremet / Anefo, Nationaal Archief", license: "CC0" } },
      { name: "Kevin Keegan", nat: "ENG", number: 7,
        photo: { file: "assets/img/formazioni/europa70/keegan.jpg", source: "FC_Z%C3%BCrich_against_Liverpool_-_Kevin_Keegan_%28cropped%29.jpg", author: "Comet Photo AG, ETH-Bibliothek Zürich", license: "CC BY-SA 4.0" } },
      { name: "Gerd Müller", nat: "FRG", number: 9,
        photo: { file: "assets/img/formazioni/europa70/muller.jpg", source: "Gerd_M%C3%BCller_M%C3%A9xico_70.png", author: "Panini", license: { it: "Pubblico dominio", en: "Public domain" } } },
      { name: "Dragan Džajić", player: "dzajic", nat: "YUG", number: 11,
        photo: { file: "assets/img/formazioni/europa70/dzajic.jpg", source: "Dragan_D%C5%BEaji%C4%87_%28cropped%29.jpg", author: "Anefo, Nationaal Archief", license: "CC BY-SA 3.0 nl" } }
    ]
  },
  {
    slug: "sudamerica70",
    title: { it: "Il Sudamerica degli anni '70", en: "South America's 1970s XI" },
    formation: "4-3-3",
    color: "#0b4d2b", ink: "#f2c230",
    poster: { file: "assets/img/formazioni/sudamerica70/poster.jpg", width: 1200, height: 1607,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
    xi: [
      { name: "Ubaldo Fillol", nat: "ARG", number: 1,
        role: { it: "Portiere", en: "Goalkeeper" },
        alt: [{ name: "Ladislao Mazurkiewicz", nat: "URU" }, { name: "Emerson Leão", nat: "BRA" }, { name: "Félix", nat: "BRA" }, { name: "Hugo Gatti", nat: "ARG" }] },
      { name: "Carlos Alberto Torres", short: "Carlos Alberto", nat: "BRA", number: 2,
        role: { it: "Terzino destro", en: "Right-back" },
        alt: [{ name: "Nelinho", nat: "BRA" }, { name: "Jorge Olguín", nat: "ARG" }, { name: "Vicente Pernía", nat: "ARG" }, { name: "Luis Ubiña", nat: "URU" }] },
      { name: "Elías Figueroa", player: "figueroa", nat: "CHI", number: 4,
        role: { it: "Centrale destro / libero", en: "Right centre-back / sweeper" },
        alt: [{ name: "Héctor Chumpitaz", nat: "PER" }, { name: "Luís Pereira", nat: "BRA" }, { name: "Brito", nat: "BRA" }, { name: "Luis Galván", nat: "ARG" }] },
      { name: "Daniel Passarella", nat: "ARG", number: 5,
        role: { it: "Centrale sinistro / stopper", en: "Left centre-back / stopper" },
        alt: [{ name: "Roberto Perfumo", nat: "ARG" }, { name: "Wilson Piazza", nat: "BRA" }, { name: "Atilio Ancheta", nat: "URU" }, { name: "Francisco Sá", nat: "ARG" }] },
      { name: "Alberto Tarantini", nat: "ARG", number: 3,
        role: { it: "Terzino sinistro", en: "Left-back" },
        alt: [{ name: "Marinho Chagas", nat: "BRA" }, { name: "Everaldo", nat: "BRA" }, { name: "Ricardo Pavoni", nat: "URU" }, { name: "Jorge Carrascosa", nat: "ARG" }] },
      { name: "Teófilo Cubillas", nat: "PER", number: 8,
        role: { it: "Mezzala / trequartista", en: "Inside forward / playmaker" },
        alt: [{ name: "Zico", nat: "BRA" }, { name: "Osvaldo Ardiles", nat: "ARG" }, { name: "Ricardo Bochini", nat: "ARG" }, { name: "Norberto Alonso", nat: "ARG" }] },
      { name: "Gérson", nat: "BRA", number: 6,
        role: { it: "Mediano / regista", en: "Holding midfielder / deep playmaker" },
        alt: [{ name: "Paulo Roberto Falcão", nat: "BRA" }, { name: "Clodoaldo", nat: "BRA" }, { name: "Américo Gallego", nat: "ARG" }, { name: "Toninho Cerezo", nat: "BRA" }] },
      { name: "Pelé", nat: "BRA", number: 10,
        role: { it: "Trequartista / seconda punta", en: "Attacking midfielder / second striker" },
        alt: [{ name: "Pedro Rocha", nat: "URU" }, { name: "Ademir da Guia", nat: "BRA" }, { name: "Dirceu", nat: "BRA" }, { name: "José Omar Pastoriza", nat: "ARG" }] },
      { name: "Jairzinho", nat: "BRA", number: 7,
        role: { it: "Ala destra", en: "Right winger" },
        alt: [{ name: "René Houseman", nat: "ARG" }, { name: "Daniel Bertoni", nat: "ARG" }, { name: "Willington Ortiz", nat: "COL" }, { name: "Luis Cubilla", nat: "URU" }] },
      { name: "Mario Kempes", nat: "ARG", number: 9,
        role: { it: "Centravanti", en: "Centre-forward" },
        alt: [{ name: "Tostão", nat: "BRA" }, { name: "Fernando Morena", nat: "URU" }, { name: "Carlos Caszely", nat: "CHI" }, { name: "Roberto Dinamite", nat: "BRA" }] },
      { name: "Rivellino", nat: "BRA", number: 11,
        role: { it: "Ala sinistra", en: "Left winger" },
        alt: [{ name: "Paulo Cézar Caju", nat: "BRA" }, { name: "Oscar Ortiz", nat: "ARG" }, { name: "Juan Carlos Oblitas", nat: "PER" }, { name: "Oscar Más", nat: "ARG" }] }
    ]
  },
  {
    slug: "concacaf70",
    title: { it: "La CONCACAF degli anni '70", en: "CONCACAF's 1970s XI" },
    formation: "4-3-3",
    color: "#0b5a2c", ink: "#e2c26a",
    poster: { file: "assets/img/formazioni/concacaf70/poster.jpg", width: 1200, height: 1607,
              credit: { it: "Illustrazione generata con Gemini", en: "Illustration generated with Gemini" } },
    xi: [
      { name: "Ignacio Calderón", nat: "MEX", number: 1,
        role: { it: "Portiere", en: "Goalkeeper" },
        alt: [{ name: "Henri Françillon", nat: "HAI" }, { name: "Pilar Reyes", nat: "MEX" }, { name: "Arnie Mausser", nat: "USA" }, { name: "Raúl Magaña", nat: "SLV" }] },
      { name: "Bob Lenarduzzi", nat: "CAN", number: 2,
        role: { it: "Terzino destro", en: "Right-back" },
        alt: [{ name: "José Vantolrá", nat: "MEX" }, { name: "Arsène Auguste", nat: "HAI" }, { name: "Jesús Martínez", nat: "MEX" }, { name: "Roberto Rivas", nat: "SLV" }] },
      { name: "Gustavo Peña", nat: "MEX", number: 4,
        role: { it: "Centrale destro / libero", en: "Right centre-back / sweeper" },
        alt: [{ name: "Pierre Bayonne", nat: "HAI" }, { name: "Werner Roth", nat: "USA" }, { name: "Alfredo Tena", nat: "MEX" }, { name: "Wilner Nazaire", nat: "HAI" }] },
      { name: "Javier Guzmán", nat: "MEX", number: 5,
        role: { it: "Centrale sinistro / stopper", en: "Left centre-back / stopper" },
        alt: [{ name: "Alfredo Tena", nat: "MEX" }, { name: "Wilner Nazaire", nat: "HAI" }, { name: "Salvador Mariona", nat: "SLV" }, { name: "Mario Pérez", nat: "MEX" }] },
      { name: "Arturo Vázquez Ayala", short: "Vázquez Ayala", nat: "MEX", number: 3,
        role: { it: "Terzino sinistro", en: "Left-back" },
        alt: [{ name: "Bruce Wilson", nat: "CAN" }, { name: "Ernst Jean-Joseph", nat: "HAI" }, { name: "Mario Pérez", nat: "MEX" }, { name: "Guillermo Hernández", nat: "MEX" }] },
      { name: "Ramón Maradiaga", nat: "HON", number: 8,
        role: { it: "Mezzala destra", en: "Right inside midfielder" },
        alt: [{ name: "Philippe Vorbe", nat: "HAI" }, { name: "Mario Velarde", nat: "MEX" }, { name: "Cristóbal Ortega", nat: "MEX" }, { name: "Asdrúbal Paniagua", nat: "CRC" }] },
      { name: "Leonardo Cuéllar", nat: "MEX", number: 6,
        role: { it: "Mediano / regista", en: "Holding midfielder / deep playmaker" },
        alt: [{ name: "Héctor Pulido", nat: "MEX" }, { name: "Antonio de la Torre", nat: "MEX" }, { name: "Rick Davis", nat: "USA" }, { name: "Eddy Antoine", nat: "HAI" }] },
      { name: "Jorge \"Mágico\" González", short: "Mágico", player: "gonzalez", nat: "SLV", number: 10,
        role: { it: "Mezzala sinistra / trequartista", en: "Left inside midfielder / playmaker" },
        alt: [{ name: "Tomás Boy", nat: "MEX" }, { name: "Javier Valdivia", nat: "MEX" }, { name: "Guy Saint-Vil", nat: "HAI" }, { name: "Julie Veee", nat: "USA" }] },
      { name: "Emmanuel Sanon", nat: "HAI", number: 7,
        role: { it: "Ala destra", en: "Right winger" },
        alt: [{ name: "Horacio López Salgado", nat: "MEX" }, { name: "Warren Archibald", nat: "TRI" }, { name: "Juan Ramón Martínez", nat: "SLV" }, { name: "Víctor Rangel", nat: "MEX" }] },
      { name: "Hugo Sánchez", nat: "MEX", number: 9,
        role: { it: "Centravanti", en: "Centre-forward" },
        alt: [{ name: "Enrique Borja", nat: "MEX" }, { name: "Oscar Sánchez", nat: "GUA" }, { name: "Kyle Rote Jr.", nat: "USA" }, { name: "Aaron Padilla", nat: "MEX" }] },
      { name: "Steve David", nat: "TRI", number: 11,
        role: { it: "Ala sinistra", en: "Left winger" },
        alt: [{ name: "Javier Fragoso", nat: "MEX" }, { name: "Víctor Rangel", nat: "MEX" }, { name: "Buzz Parsons", nat: "CAN" }] }
    ]
  }
];
