/* Site logic. To add or change artwork, edit artworks.js instead. */


/* -------------------------------------------------------
   Language (English / Polish)
------------------------------------------------------- */

const LANGS = ["en", "pl"];
let currentLang = "en";

try {
  const saved = localStorage.getItem("lang");
  if (LANGS.includes(saved)) currentLang = saved;
} catch (e) { /* storage blocked: just use English */ }

// Text on the page itself (from site-text.js). Falls back to English if blank.
function ui(key) {
  const own = SITE_TEXT[currentLang] && SITE_TEXT[currentLang][key];
  return own || SITE_TEXT.en[key] || "";
}

// Artwork text from artworks.js. A field can be plain text, or
// { en: "...", pl: "..." }. Falls back to English, then to anything filled in.
function tr(value) {
  if (value == null) return "";
  if (typeof value !== "object") return String(value);
  return value[currentLang] || value.en || Object.values(value).find(Boolean) || "";
}

function applyLanguageToPage() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = ui(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", ui(el.dataset.i18nAria));
  });

  const toggle = document.querySelector(".lang-toggle");
  toggle.setAttribute("aria-checked", String(currentLang === "pl"));
  document.querySelectorAll(".lang-opt").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === currentLang);
  });
}

function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  currentLang = lang;
  try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
  applyLanguageToPage();
  setMode(currentMode);   // refreshes the lighting caption
  renderGallery();        // refreshes artwork captions
}

document.querySelectorAll(".lang-opt").forEach((b) => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});
document.querySelector(".lang-toggle").addEventListener("click", () => {
  setLang(currentLang === "en" ? "pl" : "en");
});

/* -------------------------------------------------------
   Render the gallery
------------------------------------------------------- */

const galleryEl = document.getElementById("gallery");

function esc(text) {
  const d = document.createElement("div");
  d.textContent = text == null ? "" : String(text);
  return d.innerHTML;
}

function buildCard(piece, onRatio) {
  const card = document.createElement("figure");
  card.className = "artwork";
  card.tabIndex = 0;
  card.style.setProperty("--r", "0.8");

  const title = tr(piece.title) || "Untitled";
  const medium = tr(piece.medium);
  const blurb = tr(piece.blurb);
  const img = document.createElement("img");
  img.src = piece.img;
  img.decoding = "async";
  img.alt = [title, medium].filter(Boolean).join(", ");
  img.dataset.imgRegular = piece.img;
  if (piece.imgBlacklight) img.dataset.imgBlacklight = piece.imgBlacklight;
  if (piece.imgNoLight) img.dataset.imgNolight = piece.imgNoLight;
  img.addEventListener("error", () => card.classList.add("missing-image"));

  // Size each card to its image's own shape (wide, tall or square).
  const useRatio = () => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const r = Math.min(3, Math.max(0.4, img.naturalWidth / img.naturalHeight));
    card.style.setProperty("--r", r.toFixed(4));
    onRatio();
  };
  img.addEventListener("load", useRatio, { once: true });
  card.appendChild(img);
  if (img.complete) useRatio();

  const meta = [medium, piece.year].filter(Boolean).map(esc).join(" &middot; ");
  const caption = document.createElement("figcaption");
  caption.className = "artwork-caption";
  caption.innerHTML =
    `<h2>${esc(title)}</h2>` +
    (meta ? `<p class="meta">${meta}</p>` : "") +
    (blurb ? `<p class="blurb">${esc(blurb)}</p>` : "");
  card.appendChild(caption);
  return card;
}

function renderGallery() {
  galleryEl.innerHTML = "";

  if (typeof ARTWORKS === "undefined" || !ARTWORKS.length) {
    galleryEl.innerHTML = `<p class="empty">${esc(ui("empty"))}</p>`;
    return;
  }

  const pieces = ARTWORKS.filter((p) => p.img);

  for (let i = 0; i < pieces.length; i++) {
    const piece = pieces[i];
    const next = pieces[i + 1];

    if (piece.pair && next) {
      // Two pieces side by side on their own row, almost touching.
      const row = document.createElement("div");
      row.className = "pair";
      const update = () => {
        if (row.children.length < 2) return;
        const [a, b] = row.children;
        const sum = parseFloat(a.style.getPropertyValue("--r")) + parseFloat(b.style.getPropertyValue("--r"));
        row.style.setProperty("--sum", sum.toFixed(4));
      };
      row.appendChild(buildCard(piece, update));
      row.appendChild(buildCard(next, update));
      update();
      galleryEl.appendChild(row);
      i++;
    } else {
      galleryEl.appendChild(buildCard(piece, () => {}));
    }
  }

  applyModeToImages(currentMode);
}

/* -------------------------------------------------------
   Lighting switch
------------------------------------------------------- */

const rockers = document.querySelectorAll(".rocker");
const modeCaptionEl = document.getElementById("mode-caption");
let currentMode = "regular";

function applyModeToImages(mode) {
  document.querySelectorAll(".artwork img").forEach((img) => {
    let src = img.dataset.imgRegular;
    let usingFallback = true;

    if (mode === "blacklight" && img.dataset.imgBlacklight) {
      src = img.dataset.imgBlacklight;
      usingFallback = false;
    } else if (mode === "nolight" && img.dataset.imgNolight) {
      src = img.dataset.imgNolight;
      usingFallback = false;
    }

    if (img.getAttribute("src") !== src) img.setAttribute("src", src);

    if (usingFallback) {
      img.setAttribute("data-using-fallback", "");
    } else {
      img.removeAttribute("data-using-fallback");
    }
  });
}

function setMode(mode) {
  currentMode = mode;
  document.documentElement.setAttribute("data-mode", mode);
  modeCaptionEl.textContent = ui("caption_" + mode);

  rockers.forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.setAttribute("aria-checked", String(active));
  });

  applyModeToImages(mode);
}

rockers.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

/* -------------------------------------------------------
   Init
------------------------------------------------------- */

applyLanguageToPage();
renderGallery();
setMode("regular");

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
