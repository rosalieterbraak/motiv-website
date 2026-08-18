// MOT!V — productdata en rendering
// Bronnen: Gall & Gall (verkoop), De Grote Hamersma (score + quote, live pagina), Betterlow.nl (specificaties)

const WINES = [
  {
    id: "chardonnay",
    naam: "Chardonnay",
    categorie: "Wit",
    tagline: "Rijp fruit, een vleug vanille",
    image: "assets/flessen/chardonnay.png",
    score: "8,26",
    badge: "8plus",
    quote: "Nee, niet de milde, romige weelde van gulle, wulpse ongecastreerde chardonnay - maar deze van z'n alcohol ontdane versie komt indrukwekkend dicht in de buurt. We ruiken en proeven chardonnay, er is mooi rijp fruit, er is wat wijnkenners van vroeger zo verlekkerd 'rondeur' noemden, er is een vleug vanille. Indrukwekkend goed.",
    druif: "Chardonnay",
    land: "Pfalz, Duitsland",
    houtgerijpt: true,
    alcohol: "0,0%",
    servetemp: "8–10 °C",
    tasting: "Rijp fruit, een klassieke chardonnay-rondeur en een subtiele vleug vanille door bescheiden houtlagering.",
    foodpairing: null,
    award: null,
    gallUrl: "https://www.gall.nl/leitz-motiv-chardonnay-wit-75cl-441457.html"
  },
  {
    id: "cabernet-sauvignon",
    naam: "Cabernet Sauvignon",
    categorie: "Rood",
    tagline: "Zwartbessenfruit met een lange afdronk",
    image: "assets/flessen/cabernet-sauvignon.png",
    score: "7,75",
    badge: "8minus",
    quote: "Het blijft natuurlijk alcoholvrij. Kortom, de 'echte' wijndrinker mist wat maar wie per se rood zonder die levensbedreigende component wenst te drinken hoeft bij deze cabernet sauvignon niet bang te zijn dat zijn of haar op hun beurt smaakpapillen bedreigd worden. Aardige, roodfruitige, sappige, licht gespicede rotwein met zelfs wat houvast.",
    druif: "Cabernet Sauvignon",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,5%",
    servetemp: "15–18 °C",
    tasting: "Zwartbessenfruit, mooie zuren en zachte tannines, met een prettige en behoorlijk lange afdronk.",
    foodpairing: "Barbecue, stevige vleesgerechten of donkere chocolade.",
    award: null,
    gallUrl: "https://www.gall.nl/leitz-motiv-cabernet-sauvignon-rood-75cl-404276.html"
  },
  {
    id: "rose",
    naam: "Rosé",
    categorie: "Rosé",
    tagline: "Zomerkoninkjes en rode appels",
    image: "assets/flessen/rose.png",
    score: "7,75",
    badge: "8minus",
    quote: "We hebben wel rosés geproefd met alcohol die minder te vertellen hadden. Mooi slank, goed droog, veel sappig fruit. Deze verklaart luidkeels over zomerkoninkjes, rode appels, curieus genoeg over wat geflambeerde kersen en enigszins zonnige kruiderij.",
    druif: "Merlot, Pinot Noir, Portugieser, Dornfelder",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,0%",
    servetemp: "8–10 °C",
    tasting: "Slank en droog, met veel sappig fruit: zomerkoninkjes, rode appels en een vleugje geflambeerde kersen.",
    foodpairing: "Zomerse salades, pasta's of gevogelte.",
    award: null,
    gallUrl: "https://www.gall.nl/leitz-motiv-rose-rose-75cl-411779.html"
  },
  {
    id: "riesling",
    naam: "Riesling",
    categorie: "Wit",
    tagline: "Fris, zuiver en energiek",
    image: "assets/flessen/riesling.png",
    score: "8,00",
    badge: "8",
    quote: "Net als de chardonnay van Leitz: je proeft dat je met alcoholloze wijn te maken hebt, maar ook deze riesling komt toch heel dicht in de buurt van goede Duitse riesling met alcohol. Zacht appelig, lekker druivig, vieve zuren. Rieslingrokerigheid. Fris, zuiver en energiek.",
    druif: "Riesling",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,0%",
    servetemp: "8–10 °C",
    tasting: "Zacht appelig en druivig met levendige zuren en de karakteristieke rieslingrokerigheid — fris, zuiver en energiek.",
    foodpairing: "Gegratineerde crostini, bloemkool met geitenkaas of een Aziatisch kipgerecht.",
    award: null,
    gallUrl: "https://www.gall.nl/leitz-motiv-riesling-wit-75cl-404268.html"
  },
  {
    id: "pinot-noir",
    naam: "Pinot Noir",
    categorie: "Rood",
    tagline: "Zachte, rijpe kersen",
    image: "assets/flessen/pinot-noir.png",
    score: "8,00",
    badge: "8",
    quote: "Wie ter rechterzijde minder alcohol wil drinken vanwege 'ik moet nog rijden', 'alcoholvrije dag' of 'gewoon' die treft met deze pinot noir een heel fatsoenlijke uitvoering. Eentje die zelfs nog een beetje het karakter van de druif wenst prijs te geven. Zachte, rijpe kersen, wat gewelde pruim, iets specerij en milde zuren.",
    druif: "Pinot Noir (Spätburgunder)",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,5%",
    servetemp: "13–15 °C, licht gekoeld",
    tasting: "Zachte, rijpe kersen, wat gewelde pruim en een lichte specerigheid, met milde zuren.",
    foodpairing: null,
    award: null,
    gallUrl: "https://www.gall.nl/leitz-motiv-pinot-noir-rood-75cl-404284.html"
  },
  {
    id: "sauvignon-blanc",
    naam: "Sauvignon Blanc",
    categorie: "Wit",
    tagline: "Fris van zin",
    image: "assets/flessen/sauvignon-blanc.png",
    score: "7,75",
    badge: "8minus",
    quote: "Sauvignon blanc met z'n frisse groene geuren, het hoofd vol voorjaar, is ook in alcoholvrije versie duidelijk aanwezig. Niet zo onstuimig en baldadig als de uitvoeringen mét alcohol, maar hij is er, fris van zin.",
    druif: "Sauvignon Blanc",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,5%",
    servetemp: "8–10 °C",
    tasting: "Kruisbes en tropisch fruit met verse appel — dankzij een aroma-terugwinsysteem blijft de karakteristieke sauvignon-geur goed bewaard.",
    foodpairing: null,
    award: "95 punten en goud, International Non-Alcoholic Wine Competition",
    gallUrl: "https://www.gall.nl/leitz-motiv-sauvignon-blanc--wit-75cl-458953.html"
  },
  {
    id: "sparkling-rose",
    naam: "Sparkling Rosé",
    categorie: "Mousserend",
    tagline: "Niet zoet, wél gezond rood fruit",
    image: "assets/flessen/sparkling-rose.png",
    score: "8,00",
    badge: "8",
    quote: "Drie wijndruiven. En toch 0 procent alcohol. Verademing nummer één: niet zoet. En nummer twee: gezond rood fruit en een frisse citrusfinale plus een van vertrouwen bulkende mousse. De verse versie bevalt beter dan de vorige. Pluspuntje. Zodoende werd de 7,5 een 8.",
    druif: "Merlot, Pinot Noir, Portugieser",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,0%",
    servetemp: "8–10 °C",
    tasting: "Framboos en rozenbottel, een aangename droogheid en een fijne, aanhoudende mousse.",
    foodpairing: "Lichte salades of zomerse visgerechten.",
    award: null,
    gallUrl: "https://www.gall.nl/leitz-motiv-sparkling-rose-rose-75cl-404241.html"
  },
  {
    id: "sparkling-riesling",
    naam: "Sparkling Riesling",
    categorie: "Mousserend",
    tagline: "Strak, energiek, zuiver",
    image: "assets/flessen/sparkling-riesling.png",
    score: "8,00",
    badge: "8",
    quote: "Leitz kenden we al van hun goede 'gewone' rieslings. En het lijkt er inmiddels op dat als de basis deugt ook een alcoholvrije editie goed smaakt. Limoen, abrikoos, wat appeltjes. Strak, energiek, zuiver. Nergens geknoei. Nergens gekunsteld. Beter bovendien dan de vorige versie.",
    druif: "Riesling",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,0%",
    servetemp: "8–10 °C",
    tasting: "Limoen, abrikoos en appel — strak, energiek en zuiver, zonder geknoei of kunstmatigheid.",
    foodpairing: "Als aperitief of bij het eten.",
    award: "96 punten en dubbel goud, International Non-Alcoholic Wine Competition 2024",
    gallUrl: "https://www.gall.nl/leitz-motiv-sparkling-riesling-wit-75cl-404608.html"
  },
  {
    id: "pinot-noir-reserve",
    naam: "Pinot Noir Reserve",
    categorie: "Rood — Reserve",
    tagline: "Het paradepaardje van de lijn",
    image: "assets/flessen/pinot-noir-reserve.png",
    score: "8,50",
    badge: "8plus",
    quote: "Na 'm licht gekoeld te hebben treffen we kleine blauwe pruimen, sappige zure kersen, een verkwikkende bessigheid, een zweem laurier, het discrete vanille zoet van een luxe eiken behandeling en een zuivere afdronk. Kost een paar centen maar dan heb je ook wat. Serieuze pinot noir met smaak, met diepgang, met karakter maar zonder alcohol.",
    druif: "100% Pinot Noir",
    land: "Duitsland",
    houtgerijpt: true,
    alcohol: "0,5%",
    servetemp: "14–16 °C",
    tasting: "Blend van de jaargangen 2021 en 2022, achttien maanden gerijpt op eikenhouten vaten: blauwe pruim, sappige zure kers, een zweem laurier en een discreet vanillezoet.",
    foodpairing: null,
    award: null,
    note: "Limited edition — de hoogst beoordeelde wijn in de Motiv-lijn.",
    gallUrl: "https://www.gall.nl/leitz-motiv-pinot-noir-reserve-rood-75cl-457167.html"
  },
  {
    id: "blanc-de-blancs",
    naam: "Blanc de Blancs",
    categorie: "Wit",
    tagline: "De droogste van de lijn",
    image: "assets/flessen/blanc-de-blancs.png",
    score: "8,00",
    badge: "8",
    quote: "Is wat molliger, milder en wat droger dan de riesling van Leitz waarin ook de nuloptie is gelicht. Gedroogde appel en toch sappig en fris. Partje perzik, zest van zoute citroen en witte besjes. Heeft wat rokerigs ook deze editie. Fraaie zuren, complex van smaak, geeft oprecht plezier.",
    druif: "Chardonnay, Grüner Silvaner, Pinot Blanc (Weissburgunder)",
    land: "Duitsland",
    houtgerijpt: false,
    alcohol: "0,0%",
    servetemp: "8–10 °C",
    tasting: "Gedroogde appel, sappig en fris, met een partje perzik en een vleugje rokerigheid — de droogste wijn van de lijn.",
    foodpairing: "Lichte gerechten of een eenvoudige borrel.",
    award: null,
    gallUrl: "https://www.gall.nl/leitz-motiv-blanc-de-blancs-wit-75cl-404292.html"
  }
];

const badgeImg = (badge) => `assets/badges/hamersma-${badge}.png`;

function renderGrid() {
  const grid = document.getElementById("wine-grid");
  grid.innerHTML = WINES.map(w => `
    <article class="wine-card reveal" data-id="${w.id}">
      <div class="wine-card-image">
        <img src="${w.image}" alt="MOT!V ${w.naam}" loading="lazy">
        <span class="wine-badge"><img src="${badgeImg(w.badge)}" alt="Hamersma score ${w.score}"><em>${w.score}</em></span>
      </div>
      <div class="wine-card-body">
        <span class="wine-category">${w.categorie}</span>
        <h3>${w.naam}</h3>
        <p>${w.tagline}</p>
        <div class="wine-card-actions">
          <button class="btn-link" data-open-pdp="${w.id}">Bekijk details</button>
          <a href="${w.gallUrl}" target="_blank" rel="noopener" class="btn btn-outline-dark btn-small">Bestel bij Gall &amp; Gall</a>
        </div>
      </div>
    </article>
  `).join("");
}

// Picks a short, verbatim highlight sentence from a full Hamersma quote
// (never rewrites wording — just selects the punchiest complete sentence).
function pickHighlight(quote) {
  const sentences = quote.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  for (let i = sentences.length - 1; i >= 0; i--) {
    if (sentences[i].length >= 25 && sentences[i].length <= 170) return sentences[i];
  }
  const first = sentences[0] || quote;
  return first.length > 170 ? first.slice(0, 167).trim() + "…" : first;
}

function renderNotes() {
  const track = document.getElementById("notes-track");
  if (!track) return;
  const items = WINES.filter(w => w.id !== "pinot-noir-reserve");
  track.innerHTML = items.map(w => `
    <article class="note-card reveal">
      <span class="note-score">${w.score}<small> / 10</small></span>
      <blockquote>"${pickHighlight(w.quote)}"</blockquote>
      <cite>${w.naam} — Harold Hamersma</cite>
    </article>
  `).join("");
}

function initNotesNav() {
  const wrap = document.querySelector(".notes-track-wrap");
  const prev = document.getElementById("notes-prev");
  const next = document.getElementById("notes-next");
  if (!wrap || !prev || !next) return;
  prev.addEventListener("click", () => wrap.scrollBy({ left: -320, behavior: "smooth" }));
  next.addEventListener("click", () => wrap.scrollBy({ left: 320, behavior: "smooth" }));
}

// Vanilla port of a scroll-driven clip-path "reveal" hero: the background
// image starts zoomed-in and clipped to a small inset window, then expands
// to full-bleed as the user scrolls past the hero.
function initHero() {
  const wrap = document.getElementById("hero-scroll");
  const bg = document.getElementById("hero-bg");
  if (!wrap || !bg) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const isMobile = window.matchMedia("(max-width: 640px)").matches;
  const scrollHeight = isMobile ? 380 : 650;
  const initialClip = 18;
  const finalClip = 82;

  wrap.style.height = `calc(${scrollHeight}px + 100vh)`;
  wrap.classList.add("hero-scroll-active");

  let ticking = false;
  function update() {
    const rect = wrap.getBoundingClientRect();
    const scrolled = Math.min(Math.max(-rect.top, 0), scrollHeight);
    const p = scrolled / scrollHeight;
    const clipStart = initialClip - initialClip * p;
    const clipEnd = finalClip + (100 - finalClip) * p;
    bg.style.clipPath = `inset(${clipStart}% ${100 - clipEnd}% ${100 - clipEnd}% ${clipStart}%)`;

    const p2 = Math.min(Math.max(-rect.top, 0), scrollHeight + 300) / (scrollHeight + 300);
    bg.style.backgroundSize = `${170 - 70 * p2}%`;
    ticking = false;
  }
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", update);
  update();
}

// Fades/slides elements marked ".reveal" into view as they enter the
// viewport, with a light stagger for siblings (e.g. cards in a grid).
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("visible"));
    return;
  }
  const seen = new Map();
  items.forEach(el => {
    const parent = el.parentElement;
    const idx = seen.get(parent) || 0;
    el.style.transitionDelay = `${Math.min(idx, 5) * 80}ms`;
    seen.set(parent, idx + 1);
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  items.forEach(el => observer.observe(el));
}

function renderPdp(wine) {
  const inner = document.getElementById("pdp-inner");
  inner.innerHTML = `
    <div class="pdp-grid">
      <div class="pdp-image">
        <img src="${wine.image}" alt="MOT!V ${wine.naam}">
      </div>
      <div class="pdp-content">
        <span class="wine-category">${wine.categorie}</span>
        <h2>${wine.naam}</h2>
        <div class="pdp-badge-row">
          <img src="${badgeImg(wine.badge)}" alt="Hamersma score" class="pdp-badge-img">
          <span class="pdp-score">${wine.score} <small>/ 10 — De Grote Hamersma</small></span>
        </div>
        <blockquote class="pdp-quote">"${wine.quote}"<cite>Harold Hamersma, De Grote Hamersma</cite></blockquote>
        <p class="pdp-tasting">${wine.tasting}</p>
        ${wine.foodpairing ? `<p class="pdp-food"><strong>Bij het eten:</strong> ${wine.foodpairing}</p>` : ""}
        ${wine.award ? `<p class="pdp-award">${wine.award}</p>` : ""}
        ${wine.note ? `<p class="pdp-note">${wine.note}</p>` : ""}

        <details class="pdp-specs">
          <summary>Specificaties</summary>
          <dl>
            <dt>Druif</dt><dd>${wine.druif}</dd>
            <dt>Land van herkomst</dt><dd>${wine.land}</dd>
            <dt>Alcohol</dt><dd>${wine.alcohol}</dd>
            <dt>Serveertemperatuur</dt><dd>${wine.servetemp}</dd>
            <dt>Houtgerijpt</dt><dd>${wine.houtgerijpt ? "Ja" : "Nee"}</dd>
          </dl>
        </details>

        <a href="${wine.gallUrl}" target="_blank" rel="noopener" class="btn btn-gold pdp-cta">Bestel bij Gall &amp; Gall</a>
      </div>
    </div>
  `;
}

function openPdp(id) {
  const wine = WINES.find(w => w.id === id);
  if (!wine) return;
  renderPdp(wine);
  document.getElementById("pdp-overlay").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closePdp() {
  document.getElementById("pdp-overlay").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

document.addEventListener("click", (e) => {
  const openTrigger = e.target.closest("[data-open-pdp]");
  if (openTrigger) {
    e.preventDefault();
    openPdp(openTrigger.getAttribute("data-open-pdp"));
    return;
  }
  if (e.target.id === "pdp-close" || e.target.id === "pdp-overlay") {
    closePdp();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePdp();
});

renderGrid();
renderNotes();
initNotesNav();
initHero();
initReveal();
