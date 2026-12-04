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
  en:          (facoltativo) i testi per la versione inglese del sito: titolo, luogo,
               prestazioni, stato, descrizione. Se un campo manca si usa quello italiano.
  Campi vuoti ("") non vengono mostrati.
*/
const PROGETTI = [
  // ---------- RETAIL ----------
  { id: "nuova-ottica", categoria: "retail",
    titolo: "Nuova Ottica", luogo: "Langhirano (Parma)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Il progetto reinterpreta lo spazio commerciale attraverso un design contemporaneo, materiali ricercati e arredi su misura. Il banco ovale diventa il fulcro dell'ambiente, mentre espositori in metallo dorato e noce, specchi e nicchie illuminate valorizzano le collezioni. Un equilibrio tra estetica, funzionalità ed esperienza del cliente.",
    en: { prestazioni: "Interior design · Bespoke furniture",
           stato: "Completed project",
           descrizione: "The project reinterprets the retail space through contemporary design, refined materials and bespoke furniture. The oval counter becomes the focal point of the space, while displays in gold metal and walnut, mirrors and lit niches showcase the collections. A balance of aesthetics, functionality and customer experience." },
    foto: 15, larghe: [1, 6, 11] },
  { id: "nuova-ottica-maranello", categoria: "retail",
    titolo: "Nuova Ottica", luogo: "Maranello (Modena)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Uno spazio luminoso e ordinato, pensato per accompagnare il cliente dalla vetrina alla consulenza. Le quinte in metallo dorato filtrano la luce delle vetrine, mentre le nicchie in noce con ripiani retroilluminati mettono in scena le collezioni.\n\nSotto i ripiani, cassetti con vassoi su misura custodiscono e presentano gli occhiali; l'area private consulting, segnata dalla luce scultorea a spirale, completa un percorso chiaro che valorizza il prodotto e l'esperienza d'acquisto.",
    en: { prestazioni: "Interior design · Bespoke furniture",
           stato: "Completed project",
           descrizione: "A bright, orderly space designed to guide the customer from the shop window to the consultation. Gold metal screens filter the light from the windows, while walnut niches with backlit shelves stage the collections.\n\nBeneath the shelves, drawers with bespoke trays store and present the eyewear; the private consulting area, marked by a sculptural spiral light, completes a clear journey that enhances both the product and the shopping experience." },
    foto: 14, larghe: [1, 4, 14], terzi: [9, 10, 11], centro: "50% 60%" },

  { id: "nuova-ottica-san-secondo", categoria: "retail",
    titolo: "Nuova Ottica", luogo: "San Secondo Parmense (Parma)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Un ambiente caldo e accogliente, costruito attorno a un ritmo di nicchie ad arco. Ogni arco accoglie ripiani retroilluminati e mobili sospesi in legno, alternati a grandi specchi ovali scanditi da profili dorati.\n\nAl centro, il banco circolare con piano in pietra e base in ottone e il lampadario scultoreo diventano il punto di riferimento dello spazio; l'area vision care, con il banco in travertino, completa un percorso chiaro ed elegante.",
    en: { prestazioni: "Interior design · Bespoke furniture",
           stato: "Completed project",
           descrizione: "A warm, welcoming space built around a rhythm of arched niches. Each arch holds backlit shelves and floating wooden cabinets, alternating with large oval mirrors framed by gold profiles.\n\nAt the centre, the round counter with its stone top and brass base and the sculptural chandelier anchor the space; the vision care area, with its travertine counter, completes a clear and elegant journey." },
    foto: 10, larghe: [1, 4, 7, 10] },

  { id: "ottica-zambrelli-sorbolo", categoria: "retail",
    titolo: "Ottica Zambrelli", luogo: "Sorbolo (Parma)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "La trasformazione di un negozio esistente in uno spazio dal carattere riconoscibile. Una carta da parati botanica fa da sfondo alle esposizioni, mentre teche sospese con cornice dorata e luce integrata, alternate a specchi, mettono in scena le collezioni sopra cassettiere in legno scuro.\n\nIl banco in verde bosco con la scritta dorata accoglie il cliente all'ingresso; il pavimento a spina di pesce, i dettagli in velluto verde e l'area optometrica dedicata completano un ambiente caldo, elegante e su misura.",
    en: { prestazioni: "Interior design · Bespoke furniture",
           stato: "Completed project",
           descrizione: "The transformation of an existing shop into a space with a recognisable character. A botanical wallpaper forms the backdrop to the displays, while suspended gold-framed showcases with integrated lighting, alternating with mirrors, stage the collections above dark wood drawer units.\n\nThe forest green counter with gold lettering welcomes customers at the entrance; the herringbone floor, green velvet details and a dedicated optometry area complete a warm, elegant, bespoke interior." },
    foto: 10, larghe: [1, 4] },

  { id: "nuova-ottica-salsomaggiore", categoria: "retail",
    titolo: "Nuova Ottica", luogo: "Salsomaggiore Terme (Parma)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Un negozio luminoso e contemporaneo, affacciato su un nuovo spazio commerciale. Il pavimento in graniglia chiara continua sui banchi e su una parete materica, mentre profili in legno chiaro scandiscono le pareti e incorniciano le esposizioni.\n\nGrandi dischi retroilluminati mettono in scena i marchi, specchi tondi incassati e cassettiere sospese con fronte arancio ritmano le collezioni; l'area vision care, con il banco in graniglia, completa un ambiente fresco e riconoscibile.",
    en: { prestazioni: "Interior design · Bespoke furniture",
           stato: "Completed project",
           descrizione: "A bright, contemporary shop opening onto a new retail space. The pale terrazzo floor continues onto the counters and a textured wall, while light wood profiles punctuate the walls and frame the displays.\n\nLarge backlit discs showcase the brands, while recessed round mirrors and floating drawer units with orange fronts give rhythm to the collections; the vision care area, with its terrazzo counter, completes a fresh and recognisable interior." },
    foto: 8, larghe: [1, 4] },

  // ---------- RISTORANTI ----------
  { id: "ristorante-rose-sapori", categoria: "ristoranti",
    titolo: "Ristorante Rose & Sapori", luogo: "Desenzano del Garda (Brescia)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "Un ristorante dall'atmosfera calda e raccolta, dove l'accoglienza inizia dall'ingresso: il banco reception in onice retroilluminato, le pareti rivestite in fibra naturale e la teca con profili dorati che, sopra una base in noce, espone una scultura e introduce alla sala.\n\nI tavoli su misura in noce, con il disegno delle venature a cornice e l'inserto in onice verde, dialogano con le sedute imbottite nei toni del grigio, le tende leggere e una luce d'accento studiata per la sera; le vetrine per i vini completano la sala.\n\nAll'esterno, la terrazza affacciata sul lago e il lounge tra le palme prolungano l'esperienza dell'ospite, in uno spazio elegante pensato anche per il valore del locale.",
    en: { titolo: "Rose & Sapori Restaurant",
           prestazioni: "Interior design · Bespoke furniture",
           stato: "Completed project",
           descrizione: "A restaurant with a warm, intimate atmosphere, where hospitality begins at the entrance: the backlit onyx reception desk, walls clad in natural fibre and a gold-framed showcase on a walnut base that displays a sculpture and leads into the dining room.\n\nThe bespoke walnut tables, with a framed grain pattern and a green onyx inlay, pair with upholstered seating in shades of grey, light curtains and accent lighting designed for the evening; the wine cabinets complete the room.\n\nOutside, the terrace overlooking the lake and the lounge among the palms extend the guest experience, in an elegant setting designed with the value of the venue in mind." },
    foto: 13, larghe: [1, 6], terzi: [11, 12, 13] },

  // ---------- RESIDENZIALE ----------
  { id: "villa-desenzano", categoria: "archivio",  // archiviato: per rimetterlo scrivi "residenziale"
    titolo: "Villa", luogo: "Desenzano del Garda", anno: "", superficie: "",
    prestazioni: "Concept, layout d'arredo 2D, immagini 3D, disegni tecnici",
    descrizione: "Progetto d'interni per una villa sul lago: layout d'arredo in scala 1:100 e 1:50, immagini 3D fotorealistiche e sezioni di cucina e soggiorno.\n\nToni chiari, legno e marmo, con la luce integrata nei soffitti a travi e nelle boiserie.",
    en: { prestazioni: "Concept, 2D furniture layout, 3D visuals, technical drawings",
           descrizione: "Interior design for a lakeside villa: furniture layouts at 1:100 and 1:50, photorealistic 3D visuals and sections of the kitchen and living room.\n\nLight tones, wood and marble, with lighting integrated into the beamed ceilings and the wall panelling." },
    foto: 14 },
  { id: "villa-como", categoria: "residenziale",
    titolo: "Villa", luogo: "Como", anno: "", superficie: "",
    prestazioni: "Arredi su misura, selezione arredi e illuminazione",
    descrizione: "Arredi su misura e selezione di arredi e luci per una villa a doppia altezza: la scala a sbalzo in legno, l'isola della cucina con fronte dorato, il camino sospeso e la piscina illuminata.",
    en: { prestazioni: "Bespoke furniture, furniture and lighting selection",
           descrizione: "Bespoke furniture and a selection of furniture and lighting for a double-height villa: the cantilevered wooden staircase, the kitchen island with its gold front, the suspended fireplace and the illuminated pool." },
    foto: 6, larghe: [1, 4], centro: "50% 62%" },
  { id: "appartamento-cernobbio", categoria: "residenziale",
    titolo: "Appartamento", luogo: "Cernobbio (Como)", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredo e home staging",
    stato: "Progetto realizzato",
    descrizione: "Un appartamento affacciato sul lago di Como, ripensato per valorizzare la luce e la vista. Pareti chiare, parquet in rovere e tessuti naturali creano una base neutra e luminosa, su cui dialogano pezzi d'antiquariato in noce, lampade scultoree e accenti in nero.\n\nLe camere giocano su testate imbottite in tonalità diverse, i bagni su superfici in pietra chiara e lavabi d'appoggio; la terrazza, arredata come un soggiorno all'aperto, completa una residenza pensata per essere vissuta e per esprimere al meglio il proprio valore.",
    en: { titolo: "Apartment",
           prestazioni: "Interior design · Furnishing and home staging",
           stato: "Completed project",
           descrizione: "An apartment overlooking Lake Como, redesigned to make the most of the light and the view. Pale walls, oak parquet and natural fabrics create a neutral, luminous base, set against antique walnut pieces, sculptural lamps and black accents.\n\nThe bedrooms play with upholstered headboards in different tones, the bathrooms with pale stone surfaces and countertop basins; the terrace, furnished as an outdoor living room, completes a home designed to be lived in and to express its full value." },
    foto: 16, larghe: [1, 16] },
  { id: "appartamento-milano", categoria: "residenziale",
    titolo: "Appartamento", luogo: "Milano", anno: "", superficie: "",
    prestazioni: "Sviluppo concept · Moodboard, palette e materiali",
    stato: "Concept di progetto",
    descrizione: "Lo sviluppo del concept per un appartamento milanese, costruito attorno a una palette calda e tonale di avorio, greige e taupe. Boiserie a riquadri su tutte le pareti, parquet in rovere a spina francese continuo tra le zone e ottone spazzolato per applique, maniglie e rubinetteria diventano il filo conduttore del progetto.\n\nIl living resta morbido e tonale, la cucina porta il calore del legno, della paglia di Vienna e del marmo venato; la camera padronale e il bagno riprendono gli stessi materiali, con travertino, marmo e una luce calda e radente che accompagna ogni ambiente.",
    en: { titolo: "Apartment",
           luogo: "Milan",
           prestazioni: "Concept development · Moodboard, palette and materials",
           stato: "Design concept",
           descrizione: "The concept for a Milan apartment, built around a warm, tonal palette of ivory, greige and taupe. Panelled boiserie on every wall, French herringbone oak parquet running through all the rooms and brushed brass for wall lights, handles and taps become the common thread of the project.\n\nThe living room stays soft and tonal, the kitchen brings the warmth of wood, Vienna straw and veined marble; the master bedroom and bathroom echo the same materials, with travertine, marble and a warm, grazing light in every room." },
    foto: 14, larghe: [], terzi: [9, 10, 11, 12, 13, 14], centro: "50% 62%" },
  { id: "appartamento-piacenza", categoria: "residenziale",
    titolo: "Appartamento", luogo: "Piacenza", anno: "", superficie: "",
    prestazioni: "Progettazione d'interni · Arredi su misura",
    stato: "Progetto realizzato",
    descrizione: "La riqualificazione di un appartamento in un palazzo storico, ripensato come un unico grande open space tra soggiorno, zona pranzo e cucina. Il parquet in rovere a spina di pesce unisce gli ambienti, mentre pareti nei toni del greige, tende leggere in lino e luce naturale creano un'atmosfera calma e luminosa.\n\nIl tavolo in legno massello, sotto tre sospensioni lineari, diventa il centro della casa; la nicchia studio con mensole su misura in rovere valorizza il capitello originale, e la cucina con isola dal piano nero completa uno spazio contemporaneo, pensato per essere vissuto e per accrescere il valore dell'immobile.",
    en: { titolo: "Apartment",
           prestazioni: "Interior design · Bespoke furniture",
           stato: "Completed project",
           descrizione: "The renovation of an apartment in a historic building, reimagined as a single open space for living, dining and cooking. Herringbone oak parquet unites the rooms, while greige walls, light linen curtains and natural light create a calm, luminous atmosphere.\n\nThe solid wood table, beneath three linear pendants, becomes the heart of the home; the study niche with bespoke oak shelving frames the original capital, and the kitchen with its black-topped island completes a contemporary space, designed to be lived in and to increase the value of the property." },
    foto: 9, larghe: [], terzi: [7, 8, 9], centro: "50% 55%" },
  { id: "villa-desenzano-giardino", categoria: "residenziale",
    titolo: "Villa", luogo: "Desenzano del Garda", anno: "", superficie: "",
    prestazioni: "Interior architecture e direzione artistica · Progetto realizzato",
    descrizione: "Direzione artistica per gli spazi esterni di una villa: un moodboard dai toni tropicali, gradoni in pietra con luce LED lungo la piscina e una zona lounge tra le palme.",
    en: { prestazioni: "Interior architecture and art direction · Completed project",
           descrizione: "Art direction for the outdoor spaces of a villa: a tropical-toned moodboard, stone steps with LED lighting along the pool and a lounge area among the palms." },
    foto: 6, larghe: [1, 5, 6], terzi: [2, 3, 4] },
];

const CATEGORIE = {
  retail:       { nome: "Retail",       num: "01", pagina: "index.html",        en: { nome: "Retail",      pagina: "index.html" } },
  ristoranti:   { nome: "Ristoranti",   num: "02", pagina: "ristoranti.html",   en: { nome: "Restaurants", pagina: "restaurants.html" } },
  residenziale: { nome: "Residenziale", num: "03", pagina: "residenziale.html", en: { nome: "Residential", pagina: "residential.html" } },
};
