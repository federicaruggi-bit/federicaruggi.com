/*
  ELENCO DEI PROGETTI
  -------------------
  Per aggiungere un progetto copia un blocco { ... } e cambia i dati.

  categoria:   "retail", "ristoranti" oppure "residenziale"
  id:          nome breve senza spazi né accenti (diventa l'indirizzo della pagina)
               e nome della cartella delle foto: img/progetti/<id>/
  prestazioni: cosa ha fatto lo studio (facoltativo)
  stato:       per esempio "Progetto realizzato" (facoltativo)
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
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Il progetto reinterpreta lo spazio commerciale attraverso un design contemporaneo, materiali ricercati e arredi su misura. Il banco ovale diventa il fulcro dell'ambiente, mentre espositori in metallo dorato e noce, specchi e nicchie illuminate valorizzano le collezioni. Un equilibrio tra estetica, funzionalità ed esperienza del cliente.",
    foto: 15, larghe: [1, 6, 11] },
  { id: "nuova-ottica-maranello", categoria: "retail",
    titolo: "Nuova Ottica", luogo: "Maranello (Modena)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Uno spazio luminoso e ordinato, pensato per accompagnare il cliente dalla vetrina alla consulenza. Le quinte in metallo dorato filtrano la luce delle vetrine, mentre le nicchie in noce con ripiani retroilluminati mettono in scena le collezioni.\n\nSotto i ripiani, cassetti con vassoi su misura custodiscono e presentano gli occhiali; l'area private consulting, segnata dalla luce scultorea a spirale, completa un percorso chiaro che valorizza il prodotto e l'esperienza d'acquisto.",
    foto: 14, larghe: [1, 4, 14], terzi: [9, 10, 11], centro: "50% 100%" },

  { id: "nuova-ottica-san-secondo", categoria: "retail",
    titolo: "Nuova Ottica", luogo: "San Secondo Parmense (Parma)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Un ambiente caldo e accogliente, costruito attorno a un ritmo di nicchie ad arco. Ogni arco accoglie ripiani retroilluminati e mobili sospesi in legno, alternati a grandi specchi ovali scanditi da profili dorati.\n\nAl centro, il banco circolare con piano in pietra e base in ottone e il lampadario scultoreo diventano il punto di riferimento dello spazio; l'area vision care, con il banco in travertino, completa un percorso chiaro ed elegante.",
    foto: 9, larghe: [3, 7, 8, 9], terzi: [4, 5, 6], centro: "50% 15%" },

  { id: "ottica-zambrelli-sorbolo", categoria: "retail",
    titolo: "Ottica Zambrelli", luogo: "Sorbolo (Parma)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "La trasformazione di un negozio esistente in uno spazio dal carattere riconoscibile. Una carta da parati botanica fa da sfondo alle esposizioni, mentre teche sospese con cornice dorata e luce integrata, alternate a specchi, mettono in scena le collezioni sopra cassettiere in legno scuro.\n\nIl banco in verde bosco con la scritta dorata accoglie il cliente all'ingresso; il pavimento a spina di pesce, i dettagli in velluto verde e l'area optometrica dedicata completano un ambiente caldo, elegante e su misura.",
    foto: 10, larghe: [1, 4] },

  // ---------- RISTORANTI ----------
  { id: "ristorante-rose-sapori", categoria: "ristoranti",
    titolo: "Ristorante Rose & Sapori", luogo: "Desenzano del Garda (Brescia)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Un ristorante dall'atmosfera calda e raccolta, dove l'accoglienza inizia dall'ingresso: il banco reception in onice retroilluminato, le pareti rivestite in fibra naturale e la teca con profili dorati che, sopra una base in noce, espone una scultura e introduce alla sala.\n\nI tavoli su misura in noce, con il disegno delle venature a cornice e l'inserto in onice verde, dialogano con le sedute imbottite nei toni del grigio, le tende leggere e una luce d'accento studiata per la sera; le vetrine per i vini completano la sala.\n\nAll'esterno, la terrazza affacciata sul lago e il lounge tra le palme prolungano l'esperienza dell'ospite, in uno spazio elegante pensato anche per il valore del locale.",
    foto: 13, larghe: [1, 6], terzi: [11, 12, 13] },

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
  { id: "residenziale-cernobbio", categoria: "residenziale",
    titolo: "Progetto residenziale", luogo: "Cernobbio (Como)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredo e home staging",
    stato: "Progetto realizzato",
    descrizione: "Un appartamento affacciato sul lago di Como, ripensato per valorizzare la luce e la vista. Pareti chiare, parquet in rovere e tessuti naturali creano una base neutra e luminosa, su cui dialogano pezzi d'antiquariato in noce, lampade scultoree e accenti in nero.\n\nLe camere giocano su testate imbottite in tonalità diverse, i bagni su superfici in pietra chiara e lavabi d'appoggio; la terrazza, arredata come un soggiorno all'aperto, completa una residenza pensata per essere vissuta e per esprimere al meglio il proprio valore.",
    foto: 16, larghe: [1, 16] },
  { id: "appartamento-milano", categoria: "residenziale",
    titolo: "Appartamento", luogo: "Milano", anno: "", superficie: "",
    prestazioni: "Sviluppo concept · Moodboard, palette e materiali",
    stato: "Concept di progetto",
    descrizione: "Lo sviluppo del concept per un appartamento milanese, costruito attorno a una palette calda e tonale di avorio, greige e taupe. Boiserie a riquadri su tutte le pareti, parquet in rovere a spina francese continuo tra le zone e ottone spazzolato per applique, maniglie e rubinetteria diventano il filo conduttore del progetto.\n\nIl living resta morbido e tonale, la cucina porta il calore del legno, della paglia di Vienna e del marmo venato; la camera padronale e il bagno riprendono gli stessi materiali, con travertino, marmo e una luce calda e radente che accompagna ogni ambiente.",
    foto: 14, larghe: [], terzi: [9, 10, 11, 12, 13, 14], centro: "50% 62%" },
  { id: "appartamento-piacenza", categoria: "residenziale",
    titolo: "Appartamento", luogo: "Piacenza", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "La riqualificazione di un appartamento in un palazzo storico, ripensato come un unico grande open space tra soggiorno, zona pranzo e cucina. Il parquet in rovere a spina di pesce unisce gli ambienti, mentre pareti nei toni del greige, tende leggere in lino e luce naturale creano un'atmosfera calma e luminosa.\n\nIl tavolo in legno massello, sotto tre sospensioni lineari, diventa il centro della casa; la nicchia studio con mensole su misura in rovere valorizza il capitello originale, e la cucina con isola dal piano nero completa uno spazio contemporaneo, pensato per essere vissuto e per accrescere il valore dell'immobile.",
    foto: 9, larghe: [], terzi: [7, 8, 9], centro: "50% 55%" },
  { id: "appartamento-montevideo", categoria: "residenziale",
    titolo: "Appartamento Montevideo", luogo: "Milano", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredo e home staging per la locazione",
    stato: "Progetto realizzato · Appartamento in affitto",
    descrizione: "Un bilocale in una corte milanese d'epoca, tra glicini e facciate rosa, ripensato per la locazione. Pareti bianche, parquet in rovere a spina francese e accenti in blu notte (velluti, tende e una grande tela materica) costruiscono un'identità riconoscibile e senza tempo.\n\nOttone e legno caldo nei dettagli, dalla lampada ad anello allo specchio organico; in camera la carta da parati con paesaggio di pini diventa una quinta scenografica. Un progetto pensato per valorizzare l'immobile e renderlo immediatamente attrattivo sul mercato degli affitti.",
    foto: 10, larghe: [1], terzi: [8, 9, 10] },
  { id: "villa-gardini", categoria: "residenziale",
    titolo: "Villa Gardini", luogo: "Desenzano del Garda", anno: "", superficie: "",
    prestazioni: "Interior architecture e direzione artistica · Progetto realizzato",
    descrizione: "Direzione artistica per gli spazi esterni di una villa: un moodboard dai toni tropicali, gradoni in pietra con luce LED lungo la piscina e una zona lounge tra le palme.",
    foto: 8, larghe: [1, 7, 8], terzi: [2, 3, 4] },
];

const CATEGORIE = {
  retail:       { nome: "Retail",       num: "01", pagina: "index.html" },
  ristoranti:   { nome: "Ristoranti",   num: "02", pagina: "ristoranti.html" },
  residenziale: { nome: "Residenziale", num: "03", pagina: "residenziale.html" },
};
