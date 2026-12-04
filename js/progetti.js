/*
  ELENCO DEI PROGETTI
  -------------------
  Per aggiungere un progetto copia un blocco { ... } e cambia i dati.

  categoria: "retail", "ristoranti" oppure "residenziale"
  id:        nome breve senza spazi né accenti (diventa l'indirizzo della pagina)
  foto:      percorsi delle immagini, la prima è la copertina.
             Esempio: ["img/progetti/concept-store-brera/01.jpg", "img/progetti/concept-store-brera/02.jpg"]
             Se la lista è vuota il sito mostra immagini segnaposto.

  I progetti qui sotto sono ESEMPI da sostituire con quelli veri.
*/
const PROGETTI = [
  // ---------- RETAIL ----------
  { id: "concept-store-brera", categoria: "retail",
    titolo: "Concept store", luogo: "Milano", anno: "2025", superficie: "180 mq",
    descrizione: "Uno spazio unico e continuo dove l'allestimento si può ricomporre a ogni stagione. Espositori in rovere e metallo brunito, un pavimento in resina chiaro e una luce diffusa dal soffitto lasciano la scena ai prodotti.",
    foto: [] },
  { id: "boutique-gioielli", categoria: "retail",
    titolo: "Boutique di gioielli", luogo: "Firenze", anno: "2024", superficie: "65 mq",
    descrizione: "Un piccolo negozio su strada ripensato attorno a un unico bancone in pietra. Le vetrine diventano nicchie illuminate e il retro accoglie una saletta riservata per le consulenze.",
    foto: [] },
  { id: "showroom-tessuti", categoria: "retail",
    titolo: "Showroom tessuti", luogo: "Como", anno: "2023", superficie: "240 mq",
    descrizione: "Il recupero di un ex laboratorio. Le travi originali restano a vista e campionari scorrevoli a tutta altezza dividono lo spazio senza chiuderlo.",
    foto: [] },
  { id: "flagship-calzature", categoria: "retail",
    titolo: "Negozio di calzature", luogo: "Torino", anno: "2023", superficie: "120 mq",
    descrizione: "Una galleria di mensole sospese accompagna il cliente dall'ingresso alla zona prova, raccolta attorno a una seduta centrale in legno massello.",
    foto: [] },

  // ---------- RISTORANTI ----------
  { id: "trattoria-navigli", categoria: "ristoranti",
    titolo: "Trattoria", luogo: "Milano", anno: "2025", superficie: "150 mq · 60 coperti",
    descrizione: "Una cucina a vista apre la sala, scandita da sedute imbottite su misura e da una boiserie color terra che rende l'ambiente caldo e raccolto.",
    foto: [] },
  { id: "bistrot-lago", categoria: "ristoranti",
    titolo: "Bistrot sul lago", luogo: "Bellagio", anno: "2024", superficie: "95 mq · 40 coperti",
    descrizione: "Grandi aperture verso l'acqua e materiali semplici: intonaco, legno chiaro e un lungo bancone in marmo che fa da bar di giorno e da tavolo sociale la sera.",
    foto: [] },
  { id: "cocktail-bar", categoria: "ristoranti",
    titolo: "Cocktail bar", luogo: "Bologna", anno: "2023", superficie: "80 mq",
    descrizione: "Un ambiente intimo e notturno, costruito attorno al bancone come un piccolo teatro: luci basse, velluti e superfici specchiate.",
    foto: [] },

  // ---------- RESIDENZIALE ----------
  { id: "appartamento-porta-venezia", categoria: "residenziale",
    titolo: "Appartamento in un palazzo d'epoca", luogo: "Milano", anno: "2025", superficie: "130 mq",
    descrizione: "La ristrutturazione di un appartamento anni Trenta. Il parquet originale viene restaurato, mentre una nuova cucina aperta sul soggiorno ridisegna la zona giorno.",
    foto: [] },
  { id: "casa-collina", categoria: "residenziale",
    titolo: "Casa in collina", luogo: "Brianza", anno: "2024", superficie: "210 mq",
    descrizione: "Una villa degli anni Settanta riaperta verso il giardino: nuove vetrate, un camino passante e una palette di materiali naturali.",
    foto: [] },
  { id: "loft-ex-officina", categoria: "residenziale",
    titolo: "Loft in un'ex officina", luogo: "Bergamo", anno: "2023", superficie: "160 mq",
    descrizione: "Un soppalco in acciaio e legno ricava la zona notte e lascia libero il volume a doppia altezza del soggiorno.",
    foto: [] },
];

const CATEGORIE = {
  retail:       { nome: "Retail",       pagina: "index.html",        testo: "Negozi, showroom e spazi commerciali." },
  ristoranti:   { nome: "Ristoranti",   pagina: "ristoranti.html",   testo: "Ristoranti, bar e locali." },
  residenziale: { nome: "Residenziale", pagina: "residenziale.html", testo: "Case e appartamenti." },
};
