/* ==========================================================================
   SHUBH CHAUDHARY | PORTFOLIO SCRIPT (Beginner-Friendly)

   To add or change a project, just edit the ARTWORKS list below.
   Leave viewport out (or set it to "") if a scene doesn't have one yet.
   ========================================================================== */

const ARTWORKS = [
  {
    title: "悪魔 EAU DE PARFUM (50 ml)",
    tools: "Blender, Ps",
    file: "images/akuma-render.jpg",
    viewport: "images/akuma-viewport.jpg",
    description: "3D fragrance bottle render on draped fabric with moody studio lighting."
  },
  {
    title: "TÉNDEROUS SKINCARE LINE",
    tools: "Blender, Ps",
    file: "images/tenderous-render.jpg",
    viewport: "images/tenderous-viewport.jpg",
    description: "Face Mask, Face Oil, and Retinoid Cream product visualization set."
  },
  {
    title: "KUSHAN'S APARTMENT",
    tools: "Blender, Ps",
    file: "images/kushans-apartment-render.jpg",
    viewport: "images/kushans-apartment-viewport.jpg",
    description: "Atmospheric interior environment with volumetric light and neon Exit sign."
  },
  {
    title: "DETECTIVE ROOM",
    tools: "Blender, Ps",
    file: "images/detective-room-render.jpg",
    viewport: "images/detective-room-viewport.jpg",
    description: "Interior storytelling scene with pinboard, vintage TV, map, and desk props."
  },
  {
    title: "DESK SHOT",
    tools: "Blender, Ps",
    file: "images/desk-shot-render.jpg",
    viewport: "images/desk-shot-viewport.jpg",
    description: "Stylized bedroom desk scene pairing bright daylight with a low poly character."
  },
  {
    title: "SKATER",
    tools: "Blender, Ps",
    file: "images/skater-render.jpg",
    viewport: "images/skater-viewport.jpg",
    description: "Stylized halftone character action shot set over a graffiti stair rail."
  },
  {
    title: "RETRO GAME ROOM",
    tools: "Blender, Ps",
    file: "images/retro-game-room-render.jpg",
    viewport: "images/retro-game-room-viewport.jpg",
    description: "Isometric diorama room with vintage hardware, warm wood tones, and soft lighting."
  },
  {
    title: "TOON VENDING MACHINE",
    tools: "Blender, Ps",
    file: "images/toon-vending-machine-render.jpg",
    viewport: "images/toon-vending-machine-viewport.jpg",
    description: "Stylized cel shaded vending machine prop with grease pencil linework."
  },
  {
    title: "CROWN",
    tools: "Blender, Ps",
    file: "images/crown-render.jpg",
    viewport: "",
    description: "Editorial lounge composition with low poly figures and dramatic contrast lighting."
  },
  {
    title: "SATELLITE",
    tools: "Blender, Ps",
    file: "images/satellite-render.jpg",
    viewport: "",
    description: "Sci fi orbital station render with glowing solar arrays and planetary backdrop."
  },
  {
    title: "SPACESHIP",
    tools: "Blender, Ps",
    file: "images/spaceship-render.jpg",
    viewport: "",
    description: "Monochrome hard surface megastructure and fleet composition."
  },
  {
    title: "PROJECT 1",
    tools: "Blender, Ps",
    file: "images/sample-2-render.jpg",
    viewport: "",
    description: "Monochrome character lighting and depth of field study."
  },
  {
    title: "PROJECT 2",
    tools: "Blender, Ps",
    file: "images/sample-3-render.jpg",
    viewport: "",
    description: "Interior lounge lighting study featuring a minimalist figure."
  }
];

/* ---- Below this line controls only the image viewer ---- */

let currentSlide = 0;        // Which artwork is showing (0 is the first one)
let currentMode = "render";  // "render" or "viewport"

// Pick the right image file for Render or Viewport
function getActiveImage(item) {
  if (currentMode === "viewport" && item.viewport) return item.viewport;
  return item.file;
}


// Keep preloaded images in memory so switching artworks and Render/Viewport is instant
const preloadedImages = new Map();

function preloadUrl(url) {
  if (!url || preloadedImages.has(url)) return;
  const img = new Image();
  img.decoding = "async";
  img.src = url;
  preloadedImages.set(url, img);
}

// Preload the current viewport plus nearby slides right away
function preloadNeighbors() {
  const current = ARTWORKS[currentSlide];
  const prev = ARTWORKS[(currentSlide - 1 + ARTWORKS.length) % ARTWORKS.length];
  const next = ARTWORKS[(currentSlide + 1) % ARTWORKS.length];
  [current, prev, next].forEach((item) => {
    preloadUrl(item.file);
    if (item.viewport) preloadUrl(item.viewport);
  });
}

// Quietly preload all remaining artworks in the background once the page has loaded
function preloadAllImages() {
  ARTWORKS.forEach((item) => {
    preloadUrl(item.file);
    if (item.viewport) preloadUrl(item.viewport);
  });
}

// Update the title, image, description, and active buttons in the Work window
function renderSlide() {
  const item = ARTWORKS[currentSlide];
  const hasViewport = Boolean(item.viewport);

  if (!hasViewport && currentMode === "viewport") {
    currentMode = "render";
  }

  const modeBar = document.querySelector(".view-modes");
  if (modeBar) {
    modeBar.style.visibility = hasViewport ? "visible" : "hidden";
  }

  const modeLabel = currentMode === "viewport" ? " (Viewport)" : "";
  document.getElementById("viewer-window-title").textContent = item.title + modeLabel;
  document.getElementById("viewer-img").src = getActiveImage(item);
  document.getElementById("viewer-img").alt = item.title + modeLabel;
  document.getElementById("viewer-title").textContent = item.title;
  document.getElementById("viewer-desc").textContent = item.description + " (" + item.tools + ")";

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-view-mode") === currentMode);
  });

  document.querySelectorAll(".page-btn").forEach((btn, idx) => {
    btn.setAttribute("aria-current", idx === currentSlide ? "true" : "false");
  });

  preloadNeighbors();
}

// Automatically build the 01, 02, 03... buttons from your ARTWORKS list
function buildPageButtons() {
  const strip = document.getElementById("page-strip");
  strip.innerHTML = "";

  ARTWORKS.forEach((art, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "page-btn";
    btn.textContent = String(idx + 1).padStart(2, "0");
    btn.addEventListener("click", () => {
      currentSlide = idx;
      currentMode = "render";
      renderSlide();
    });
    strip.appendChild(btn);
  });
}

// Run once the page loads and connect all viewer buttons
document.addEventListener("DOMContentLoaded", () => {
  buildPageButtons();
  renderSlide();

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMode = btn.getAttribute("data-view-mode");
      renderSlide();
    });
  });

  document.getElementById("viewer-prev").addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + ARTWORKS.length) % ARTWORKS.length;
    currentMode = "render";
    renderSlide();
  });

  document.getElementById("viewer-next").addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % ARTWORKS.length;
    currentMode = "render";
    renderSlide();
  });
});

window.addEventListener("load", preloadAllImages);
