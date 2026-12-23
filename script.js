/* Site logic. To add or change artwork, edit artworks.js instead. */


const MODE_CAPTIONS = {
  regular: "Viewing under regular gallery light.",
  blacklight: "Viewing under blacklight — UV-reactive pigments are lit up.",
  nolight: "Viewing with the lights off — only glow-in-the-dark paint shows.",
};

/* -------------------------------------------------------
   Render the gallery
------------------------------------------------------- */

const galleryEl = document.getElementById("gallery");

function esc(text) {
  const d = document.createElement("div");
  d.textContent = text == null ? "" : String(text);
  return d.innerHTML;
}

function renderGallery() {
  galleryEl.innerHTML = "";

  if (typeof ARTWORKS === "undefined" || !ARTWORKS.length) {
    galleryEl.innerHTML = '<p class="empty">No artwork yet. Add pieces in artworks.js.</p>';
    return;
  }

  ARTWORKS.forEach((piece) => {
    if (!piece.img) return;

    const card = document.createElement("figure");
    card.className = "artwork";
    card.tabIndex = 0;

    const title = piece.title || "Untitled";
    const img = document.createElement("img");
    img.src = piece.img;
    img.loading = "lazy";
    img.alt = [title, piece.medium].filter(Boolean).join(", ");
    img.dataset.imgRegular = piece.img;
    if (piece.imgBlacklight) img.dataset.imgBlacklight = piece.imgBlacklight;
    if (piece.imgNoLight) img.dataset.imgNolight = piece.imgNoLight;
    img.addEventListener("error", () => card.classList.add("missing-image"));
    card.appendChild(img);

    const meta = [piece.medium, piece.year].filter(Boolean).map(esc).join(" &middot; ");
    const caption = document.createElement("figcaption");
    caption.className = "artwork-caption";
    caption.innerHTML =
      `<h2>${esc(title)}</h2>` +
      (meta ? `<p class="meta">${meta}</p>` : "") +
      (piece.blurb ? `<p class="blurb">${esc(piece.blurb)}</p>` : "");
    card.appendChild(caption);

    galleryEl.appendChild(card);
  });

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
  modeCaptionEl.textContent = MODE_CAPTIONS[mode];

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

renderGallery();
setMode("regular");

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
