{
  /* lingua: le pagine inglesi stanno nella cartella en/ con <html lang="en"> */
  const EN = document.documentElement.lang === "en", BASE = EN ? "../" : "";
  const L = EN ? {
    vuoto: "New projects coming soon.", tutti: "← All projects", nonTrovato: "Project not found.",
    luogo: "Location", anno: "Year", superficie: "Area", prestazioni: "Services", stato: "Status",
    apri: "Open photo", foto: "photo", prima: "Before", primaAlt: "before", apriPrima: "Open before photo",
    prec: "← Previous", succ: "Next →", visore: "Project photos", chiudi: "Close", fPrec: "Previous photo", fSucc: "Next photo",
  } : {
    vuoto: "Nuovi progetti in arrivo.", tutti: "← Tutti i progetti", nonTrovato: "Progetto non trovato.",
    luogo: "Luogo", anno: "Anno", superficie: "Superficie", prestazioni: "Prestazioni", stato: "Stato",
    apri: "Apri foto", foto: "foto", prima: "Prima dell'intervento", primaAlt: "prima dell'intervento", apriPrima: "Apri foto prima",
    prec: "← Precedente", succ: "Successivo →", visore: "Foto del progetto", chiudi: "Chiudi", fPrec: "Foto precedente", fSucc: "Foto successiva",
  };
  /* testi del progetto e della categoria nella lingua della pagina (se manca l'inglese, resta l'italiano) */
  const tr = p => EN && p.en ? { ...p, ...p.en } : p;
  const cat = k => tr(CATEGORIE[k]);

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- immagini segnaposto (finché non ci sono le foto vere) ---------- */
  const TONI = {
    retail:       { muro: "#e8e4dd", pav: "#cbc3b6", arredo: "#8b8377", luce: "#fbf9f5" },
    ristoranti:   { muro: "#e9ded2", pav: "#b89e86", arredo: "#7a5a45", luce: "#fdf7ef" },
    residenziale: { muro: "#e5e6e1", pav: "#c8c1b2", arredo: "#6e7466", luce: "#f9faf6" },
  };
  const seme = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const casuale = n => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  function segnaposto(chiave, categoria) {
    const r = casuale(seme(chiave)), t = TONI[categoria] || TONI.retail;
    const W = 1200, H = 900, oriz = H * (0.56 + r() * 0.12);
    const fx = W * (0.08 + r() * 0.5), fw = W * (0.14 + r() * 0.22), fy = H * 0.12;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.pav}"/><stop offset="1" stop-color="${t.arredo}" stop-opacity=".55"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${t.luce}"/></linearGradient>
<linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.muro}"/><stop offset="1" stop-color="${t.luce}"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#m)"/>
<rect y="${oriz}" width="${W}" height="${H - oriz}" fill="url(#p)"/>
<rect x="${fx}" y="${fy}" width="${fw}" height="${oriz - fy}" fill="url(#f)"/>
<polygon points="${fx},${oriz} ${fx + fw},${oriz} ${fx + fw * 1.9},${H} ${fx - fw * 0.5},${H}" fill="#fff" opacity=".22"/>`;
    const n = 1 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const bw = W * (0.12 + r() * 0.22), bh = H * (0.08 + r() * 0.2), bx = r() * (W - bw);
      const by = oriz + (H - oriz) * (0.15 + r() * 0.45), top = bh * 0.18;
      s += `<ellipse cx="${bx + bw / 2 + 18}" cy="${by + 6}" rx="${bw * 0.6}" ry="${14 + bh * 0.08}" fill="#000" opacity=".12"/>
<rect x="${bx}" y="${by - bh}" width="${bw}" height="${bh}" fill="${t.arredo}" opacity=".85"/>
<polygon points="${bx},${by - bh} ${bx + bw},${by - bh} ${bx + bw - top},${by - bh - top} ${bx + top},${by - bh - top}" fill="${t.luce}" opacity=".7"/>`;
    }
    if (r() > 0.4) for (let x = W * (0.6 + r() * 0.2), k = 0; k < 3; k++, x += W * 0.07)
      s += `<rect x="${x}" y="${H * 0.18}" width="6" height="${oriz - H * 0.18}" fill="${t.arredo}" opacity=".35"/>`;
    s += `</svg>`;
    return "data:image/svg+xml," + encodeURIComponent(s);
  }

  const fotoDi = p => typeof p.foto === "number" && p.foto > 0
    ? Array.from({ length: p.foto }, (_, i) => `${BASE}img/progetti/${p.id}/${String(i + 1).padStart(2, "0")}.jpg`)
    : Array.isArray(p.foto) && p.foto.length ? p.foto
    : [1, 2, 3, 4, 5].map(i => segnaposto(p.id + i, p.categoria));

  /* ---------- pagina di categoria ---------- */
  const griglia = document.querySelector("[data-categoria]");
  if (griglia) {
    const k = griglia.dataset.categoria, elenco = PROGETTI.filter(p => p.categoria === k).map(tr);
    griglia.innerHTML = elenco.length ? elenco.map(p => `
      <a class="card" href="${EN ? "project" : "progetto"}.html#${esc(p.id)}">
        <div class="ph"><img src="${esc(fotoDi(p)[0])}"${p.centro ? ` style="object-position:${esc(p.centro)}"` : ""} alt="${esc(p.titolo)}, ${esc(p.luogo)}" loading="lazy"></div>
        <h2>${esc(p.titolo)}</h2>
        <p>${esc(p.luogo)}${p.anno ? ", " + esc(p.anno) : ""}${p.superficie ? " · " + esc(p.superficie) : ""}</p>
      </a>`).join("") : `<p class="vuoto">${L.vuoto}</p>`;
  }

  /* ---------- pagina del singolo progetto ---------- */
  const scheda = document.getElementById("progetto");
  if (scheda) {
    const mostra = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const orig = PROGETTI.find(x => x.id === id), p = orig && tr(orig);
      const lingua = document.querySelector("nav.menu a.lingua");
      if (lingua) lingua.href = lingua.getAttribute("href").split("#")[0] + location.hash;
      if (!p) {
        scheda.innerHTML = `<a class="indietro" href="index.html">${L.tutti}</a><p class="vuoto">${L.nonTrovato}</p>`;
        return;
      }
      const c = cat(p.categoria), foto = fotoDi(p);
      const fratelli = PROGETTI.filter(x => x.categoria === p.categoria).map(tr), i = fratelli.findIndex(x => x.id === p.id);
      const prec = fratelli[i - 1], succ = fratelli[i + 1];
      document.title = `${p.titolo}, ${p.luogo} · Federica Ruggi Architecture`;
      document.querySelectorAll("nav.menu a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === c.pagina));
      const righe = [[L.luogo, p.luogo], [L.anno, p.anno], [L.superficie, p.superficie], [L.prestazioni, p.prestazioni], [L.stato, p.stato]].filter(r => r[1]);
      scheda.innerHTML = `
        <a class="indietro" href="${c.pagina}">← ${esc(c.nome)}</a>
        <div class="testa">
          <div>
            <div class="etichetta">${c.num} | ${esc(c.nome)}</div>
            <h1>${esc(p.titolo)}</h1>
                        <dl class="scheda">${righe.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
          </div>
          <div class="descr">${String(p.descrizione || "").split(/\n\s*\n/).map(t => `<p>${esc(t)}</p>`).join("")}</div>
        </div>
        <div class="foto">${foto.map((f, n) => `<button type="button" data-n="${n}"${(p.larghe || [1]).includes(n + 1) ? ' class="larga"' : (p.grandi || []).includes(n + 1) ? ' class="grande"' : (p.terzi || []).includes(n + 1) ? ' class="terzo"' : ""} aria-label="${L.apri} ${n + 1}"><img src="${esc(f)}" alt="${esc(p.titolo)}, ${L.foto} ${n + 1}" ${n ? 'loading="lazy"' : ""}></button>`).join("")}</div>
        ${p.prima ? `<div class="prima"><div class="etichetta">${L.prima}</div><div class="foto">${Array.from({ length: p.prima }, (_, n) => `<button type="button" data-p="${n}" aria-label="${L.apriPrima} ${n + 1}"><img src="${BASE}img/progetti/${esc(p.id)}/prima-${String(n + 1).padStart(2, "0")}.jpg" alt="${esc(p.titolo)}, ${L.primaAlt} ${n + 1}" loading="lazy"></button>`).join("")}</div></div>` : ""}
        <div class="altri">
          ${prec ? `<a href="#${esc(prec.id)}">${L.prec}<b>${esc(prec.titolo)}</b></a>` : ""}
          ${succ ? `<a class="succ" href="#${esc(succ.id)}">${L.succ}<b>${esc(succ.titolo)}</b></a>` : ""}
        </div>`;
      scheda.querySelectorAll(".foto button[data-n]").forEach(b => b.addEventListener("click", () => apri(foto, +b.dataset.n)));
      const prima = Array.from({ length: p.prima || 0 }, (_, n) => `${BASE}img/progetti/${p.id}/prima-${String(n + 1).padStart(2, "0")}.jpg`);
      scheda.querySelectorAll(".foto button[data-p]").forEach(b => b.addEventListener("click", () => apri(prima, +b.dataset.p)));
      window.scrollTo(0, 0);
    };

    /* visore a schermo intero */
    const v = document.createElement("div");
    v.className = "visore";
    v.setAttribute("role", "dialog");
    v.setAttribute("aria-label", L.visore);
    v.innerHTML = `<img alt=""><button class="chiudi" aria-label="${L.chiudi}">×</button><button class="prec" aria-label="${L.fPrec}">‹</button><button class="succ" aria-label="${L.fSucc}">›</button><div class="num"></div>`;
    document.body.append(v);
    let lista = [], att = 0;
    const vai = n => { att = (n + lista.length) % lista.length; v.querySelector("img").src = lista[att]; v.querySelector(".num").textContent = `${att + 1} / ${lista.length}`; };
    const apri = (l, n) => { lista = l; vai(n); v.classList.add("aperto"); v.querySelector(".chiudi").focus(); };
    const chiudi = () => v.classList.remove("aperto");
    v.querySelector(".chiudi").onclick = chiudi;
    v.querySelector(".prec").onclick = () => vai(att - 1);
    v.querySelector(".succ").onclick = () => vai(att + 1);
    v.addEventListener("click", e => { if (e.target === v) chiudi(); });
    document.addEventListener("keydown", e => {
      if (!v.classList.contains("aperto")) return;
      if (e.key === "Escape") chiudi();
      if (e.key === "ArrowLeft") vai(att - 1);
      if (e.key === "ArrowRight") vai(att + 1);
    });

    window.addEventListener("hashchange", mostra);
    mostra();
  }

  /* anno nel piè di pagina */
  document.querySelectorAll("[data-anno]").forEach(e => e.textContent = new Date().getFullYear());
}

/* invito a contattarmi, in fondo a ogni pagina (tranne Contatti) */
(() => {
  const piede = document.querySelector("footer.piede");
  if (!piede || document.querySelector(".contatti")) return;
  const s = document.createElement("section");
  s.className = "invito";
  s.innerHTML = document.documentElement.lang === "en" ? `<div class="wrap">
    <div><div class="etichetta">Contact</div>
    <h2>Have a space you want to add value to?</h2>
    <p>Shops, restaurants and homes: projects designed around the experience of the people who use them and the value of the property. Tell me about your project.</p></div>
    <div class="azioni"><a class="bottone" href="contact.html">Get in touch</a>
    <a class="link" href="mailto:federicaruggi@hotmail.it?subject=Project%20enquiry">federicaruggi@hotmail.it</a></div>
  </div>` : `<div class="wrap">
    <div><div class="etichetta">Contatti</div>
    <h2>Hai uno spazio da valorizzare?</h2>
    <p>Negozi, ristoranti e residenze: progetti pensati per l'esperienza di chi li vive e per il valore dell'immobile. Raccontami il tuo progetto.</p></div>
    <div class="azioni"><a class="bottone" href="contatti.html">Contattami</a>
    <a class="link" href="mailto:federicaruggi@hotmail.it?subject=Richiesta%20informazioni%20progetto">federicaruggi@hotmail.it</a></div>
  </div>`;
  piede.before(s);
})();
