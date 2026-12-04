/*
  ELENCO DEI PROGETTI
  -------------------
  Per aggiungere un progetto copia un blocco { ... } e cambia i dati.

  categoria:   "retail", "ristoranti" oppure "residenziale"
  id:          nome breve senza spazi né accenti (diventa l'indirizzo della pagina)
               e nome della cartella delle foto: img/progetti/<id>/
  prestazioni: cosa ha fatto lo studio (facoltativo)
  foto:        quante foto ci sono nella cartella, chiamate 01.jpg, 02.jpg, 03.jpg…
               La prima è la copertina.
  larghe:      (facoltativo) i numeri delle foto da mostrare a tutta larghezza,
               per esempio [1, 6, 11]. Se manca, solo la prima è a tutta larghezza.
  Campi vuoti ("") non vengono mostrati.
*/
const PROGETTI = [
  // ---------- RETAIL ----------
  { id: "nuova-ottica", categoria: "retail",
    titolo: "Nuova Ottica", luogo: "Langhirano (Parma)", anno: "", superficie: "",
    prestazioni: "Progetto d'interni, arredi su misura · Progetto realizzato",
    descrizione: "Progetto d'interni per un negozio di ottica. Al centro c'è il banco accoglienza ovale, disegnato su misura con piano in cristallo extrachiaro acidato, finiture in metallo verniciato effetto ottone, Fenix beige e un inserto in ecopelle turchese. Intorno, espositori a tutta altezza in metallo dorato e noce, nicchie ad arco illuminate e l'angolo dedicato a Ray-Ban. Le insegne retroilluminate e le vetrine aprono il negozio sulla piazza.",
    foto: 15, larghe: [1, 6, 11] },

  // ---------- RISTORANTI ----------
  // (nessun progetto per ora)

  // ---------- RESIDENZIALE ----------
  { id: "villa-begnoni", categoria: "residenziale",
    titolo: "Villa Begnoni", luogo: "Desenzano del Garda", anno: "", superficie: "",
    prestazioni: "Concept, layout d'arredo 2D, immagini 3D, disegni tecnici",
    descrizione: "Progetto d'interni per una villa sul lago: layout d'arredo in scala 1:100 e 1:50, immagini 3D fotorealistiche e sezioni di cucina e soggiorno.\n\nToni chiari, legno e marmo, con la luce integrata nei soffitti a travi e nelle boiserie.",
    foto: 14 },
  { id: "villa-cantu", categoria: "residenziale",
    titolo: "Villa Cantù", luogo: "Como", anno: "", superficie: "",
    prestazioni: "Arredi su misura, selezione arredi e illuminazione",
    descrizione: "Arredi su misura e selezione di arredi e luci per una villa a doppia altezza: la scala a sbalzo in legno, l'isola della cucina con fronte dorato, il camino sospeso e la piscina illuminata.",
    foto: 10 },
  { id: "appartamento-bianca-maria", categoria: "residenziale",
    titolo: "Appartamento Bianca Maria", luogo: "Milano", anno: "", superficie: "400 mq",
    prestazioni: "Progetto illuminotecnico ed elettrico, studio di pareti e soffitti",
    descrizione: "Un appartamento di 400 mq in viale Bianca Maria. Il progetto comprende la pianta elettrica e illuminotecnica, con luci calde a 2700K e faretti dimmerabili, lo studio dei rivestimenti di pareti e soffitti e gli studi di luce per la camera padronale e il bagno.",
    foto: 4 },
  { id: "villa-gardini", categoria: "residenziale",
    titolo: "Villa Gardini", luogo: "Desenzano del Garda", anno: "", superficie: "",
    prestazioni: "Interior architecture e direzione artistica · Progetto realizzato",
    descrizione: "Direzione artistica per gli spazi esterni di una villa: un moodboard dai toni tropicali, gradoni in pietra con luce LED lungo la piscina e una zona lounge tra le palme.",
    foto: 4 },
];

const CATEGORIE = {
  retail:       { nome: "Retail",       num: "01", pagina: "index.html" },
  ristoranti:   { nome: "Ristoranti",   num: "02", pagina: "ristoranti.html" },
  residenziale: { nome: "Residenziale", num: "03", pagina: "residenziale.html" },
};
