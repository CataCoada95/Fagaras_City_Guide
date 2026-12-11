const places = [
  {
    id: "citadel",
    name: "Făgăraș Citadel",
    mapLabel: "Făgăraș City",
    category: "Landmark",
    location: "Central Făgăraș",
    cost: "Approx. 40 RON",
    difficulty: "Easy",
    bestTime: "Year-round",
    image: "../Images/Panoramica Cetatea Fagarasului - 1.jpg",
    gallery: [
      "../Images/Panoramica Cetatea Fagarasului - 2.jpg",
      "../Images/Sala Tronului.webp",
      "../Images/New church.jpg"
    ],
    shortDesc: "14th-century unconquered fortress surrounded by a moat and swans.",
    fullDesc: "Built in 1310, Făgăraș Citadel is the historic heart of the city. Walk the stone courtyards, visit the Throne Hall and Valeriu Literat Museum, and see the nearby cathedral.",
    tips: "Arrive before midday on weekends for quieter museum halls. Free parking is available nearby.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cetatea+Fagaras+Romania",
    mapPos: { x: 52, y: 49 },
    video: "../Media/fagaras-citadel.mp4"
  },
  {
    id: "olt-river",
    name: "Olt River Kayaking",
    mapLabel: "Olt River",
    category: "Water & Outdoor",
    location: "North Edge of Făgăraș",
    cost: "Rental / Free own gear",
    difficulty: "Easy to Moderate",
    bestTime: "May – September",
    image: "../Images/Olt Kayaking - 2.jpg",
    gallery: [
      "../Images/Olt Kayaking - 1.webp",
      "../Images/Olt Kayaking.webp"
    ],
    shortDesc: "Calm river paddling with open mountain views just north of town.",
    fullDesc: "The Olt River skirts the northern edge of Făgăraș, offering peaceful water routes ideal for beginner kayaking, paddleboarding, and riverside picnics.",
    tips: "Bring a dry bag, sun protection, and check local river flow after heavy mountain rain.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Olt+River+Fagaras+Romania",
    mapPos: { x: 44, y: 34 }
  },
  {
    id: "mountains",
    name: "Făgăraș Mountains",
    mapLabel: "Făgăraș Mountains",
    category: "Hiking & Mountains",
    location: "South of Făgăraș",
    cost: "Free access",
    difficulty: "Moderate to Challenging",
    bestTime: "June – September",
    image: "../Images/Muntii Fagaras.jpg",
    gallery: [
      "../Images/Muntii Fagaras si Balea Lac.jpg",
      "../Images/Transfagarasan way 1.jpg"
    ],
    shortDesc: "Home to Moldoveanu Peak (2,544 m) and dramatic alpine ridges.",
    fullDesc: "Known as the Transylvanian Alps, the Făgăraș Mountains rise directly south of the city with glacial valleys, ridge trails, and sweeping views.",
    tips: "Pack windproof layers and sturdy boots; mountain weather changes quickly even in summer.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Fagaras+Mountains+Romania",
    mapPos: { x: 56, y: 86 },
    video: "../Media/fagaras-mountains.mp4"
  },
  {
    id: "balea-lake",
    name: "Bâlea Lake & Transfăgărașan",
    mapLabel: "Bâlea Lake",
    category: "Hiking & Mountains",
    location: "DN7C, 45 km SW of Făgăraș",
    cost: "Free (Telecabin paid)",
    difficulty: "Easy (drive) / Moderate (walk)",
    bestTime: "July – October (road open)",
    image: "../Images/Muntii Fagaras si Balea Lac.jpg",
    gallery: [
      "../Images/Transfagarasan way 1.jpg",
      "../Images/Transfagarasan way.png",
      "../Images/transfagarasan-telecabina-alternativa.jpg",
      "../Images/Bears Transfagarasan 1.jpg",
      "../Images/Bears Transfagarasan 2.jpg"
    ],
    shortDesc: "Iconic glacial lake at 2,034 m along Romania's most famous mountain road.",
    fullDesc: "Reach Bâlea Lake via the sweeping switchbacks of the Transfăgărașan highway in summer or by the Bâlea Cascadă cable car in winter.",
    tips: "Wild brown bears are common along the road—always stay inside your car and never feed them.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Balea+Lake+Romania",
    mapPos: { x: 20, y: 84 }
  },
  {
    id: "sheepfold",
    name: "Hills & Sheepfold Walk",
    mapLabel: "Sheepfold Hills",
    category: "Heritage & Villages",
    location: "Foothills near Făgăraș",
    cost: "Free",
    difficulty: "Easy",
    bestTime: "May – October",
    image: "../Images/Tara-Fagarasului - stana de Oi.webp",
    gallery: [
      "../Images/Muntii Fagaras.jpg",
      "../Images/Transilvania Church.jpg"
    ],
    shortDesc: "Gentle hillside trails past traditional shepherds and grazing meadows.",
    fullDesc: "Explore the rolling hills of Țara Făgărașului on foot, passing meadows, wooden barns, and traditional pastoral life with the peaks behind you.",
    tips: "Keep a polite distance from shepherd dogs and stay on marked footpaths.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tara+Fagarasului+Romania",
    mapPos: { x: 75, y: 66 }
  },
  {
    id: "viscri",
    name: "Viscri Saxon Village",
    mapLabel: "Viscri Village",
    category: "Heritage & Villages",
    location: "40 km North of Făgăraș",
    cost: "Small church entry fee",
    difficulty: "Easy",
    bestTime: "April – October",
    image: "../Images/King Charles House in Viscri front view.jpg",
    gallery: [
      "../Images/King Charles House in Viscri - 2.jpg",
      "../Images/King Charles House in Viscri - 3.jpg",
      "../Images/King Charles House in Viscri - 4 open for public.jpg",
      "../Images/King Charles House in Viscri.webp",
      "../Images/Biserici Fortificate 1.jpg",
      "../Images/Biserici Fortificate 2.jpg",
      "../Images/Biserici Fortificate 3.jpg",
      "../Images/Transilvania Church.jpg"
    ],
    shortDesc: "UNESCO-listed fortified church, pastel houses, and timeless village lanes.",
    fullDesc: "Viscri is one of Transylvania's best-preserved Saxon villages, famous for its white fortified church, King Charles's traditional guesthouse, and artisan workshops.",
    tips: "Park in the designated visitor lot at the village entrance and explore on foot.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Viscri+Brasov+Romania",
    mapPos: { x: 76, y: 18 }
  }
];

const mapPlaces = [
  ...places,
  {
    id: "laguna",
    name: "Laguna Albastră & Dining",
    mapLabel: "Laguna Albastră",
    location: "Edge of Făgăraș",
    shortDesc: "Outdoor summer swimming pools, fishing lakes, and local restaurants.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Laguna+Albastra+Fagaras+Romania",
    detailsUrl: "leisure-dining.html",
    mapPos: { x: 28, y: 54 }
  }
];

const FAV_KEY = "fagaras_favourites";

function loadFavs() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY)) || [];
  } catch {
    return [];
  }
}

function saveFavs(list) {
  localStorage.setItem(FAV_KEY, JSON.stringify(list));
}

function updateFavCount() {
  const count = loadFavs().length;
  document.querySelectorAll("#nav-fav-count, #favourites-total").forEach((el) => {
    el.textContent = count;
  });
}

function toggleFav(id, btn) {
  let favs = loadFavs();
  const exists = favs.includes(id);
  favs = exists ? favs.filter((item) => item !== id) : [...favs, id];
  saveFavs(favs);
  updateFavCount();

  if (btn) {
    const isNowSaved = !exists;
    btn.classList.toggle("saved", isNowSaved);
    btn.textContent = isNowSaved ? "Saved ✓" : "Save Place";
  }

  if (document.getElementById("favourites-grid")) {
    renderFavourites();
  }
}

function buildCard(place) {
  const isSaved = loadFavs().includes(place.id);
  const article = document.createElement("article");
  article.className = "card";
  article.innerHTML = `
    <img src="${place.image}" alt="${place.name} in ${place.location}">
    <div class="card-body">
      <span class="badge">${place.category}</span>
      <h3 class="card-title">${place.name}</h3>
      <p class="card-location">${place.location}</p>
      <p class="card-desc">${place.shortDesc}</p>
      <div class="card-actions">
        <a href="attraction-details.html?id=${place.id}" class="btn btn-primary">View Details</a>
        <button type="button" class="btn btn-outline ${isSaved ? "saved" : ""}" data-fav="${place.id}">
          ${isSaved ? "Saved ✓" : "Save Place"}
        </button>
      </div>
    </div>
  `;

  const favBtn = article.querySelector("[data-fav]");
  favBtn.addEventListener("click", () => toggleFav(place.id, favBtn));
  return article;
}

function initInteractiveMaps() {
  document.querySelectorAll(".js-interactive-map").forEach((mapBox) => {
    const overlay = mapBox.querySelector(".map-pins-overlay");
    const preview = mapBox.querySelector(".map-preview-bar");
    if (!overlay || !preview) return;

    function selectPlace(place) {
      overlay.querySelectorAll(".map-pin").forEach((p) => {
        p.classList.toggle("active", p.dataset.id === place.id);
      });
      const detailLink = place.detailsUrl || `attraction-details.html?id=${place.id}`;
      preview.innerHTML = `
        <div class="map-preview-text">
          <strong>${place.name}</strong>
          <span>${place.location} &bull; ${place.shortDesc}</span>
        </div>
        <div class="map-preview-actions">
          <a href="${detailLink}" class="btn btn-primary">View Details</a>
          <a href="${place.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Google Maps</a>
        </div>
      `;
    }

    overlay.innerHTML = "";
    mapPlaces.forEach((place, idx) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "map-pin" + (idx === 0 ? " active" : "");
      pin.dataset.id = place.id;
      pin.style.left = place.mapPos.x + "%";
      pin.style.top = place.mapPos.y + "%";
      pin.textContent = place.mapLabel;
      pin.title = `${place.name} (${place.location})`;
      pin.addEventListener("click", () => selectPlace(place));
      overlay.appendChild(pin);
    });

    selectPlace(mapPlaces[0]);
  });
}

function initHome() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;

  grid.innerHTML = "";
  places.forEach((place) => grid.appendChild(buildCard(place)));

  const diningCard = document.createElement("article");
  diningCard.className = "card";
  diningCard.innerHTML = `
    <img src="../Images/republicii-market-live-fagaras.png" alt="Piața Republicii central square in Făgăraș">
    <div class="card-body">
      <span class="badge">Dining &amp; Leisure</span>
      <h3 class="card-title">Dining, Pools &amp; Piața Republicii</h3>
      <p class="card-location">Făgăraș Town &amp; Surroundings</p>
      <p class="card-desc">Laguna Albastră pools, fishing lakes, local restaurants, and live town square views.</p>
      <div class="card-actions">
        <a href="leisure-dining.html" class="btn btn-secondary">Explore Dining &amp; Leisure</a>
      </div>
    </div>
  `;
  grid.appendChild(diningCard);
}

function initAttractions() {
  const grid = document.getElementById("attractions-grid");
  const searchInput = document.getElementById("search-input");
  const resultsCount = document.getElementById("results-count");
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (!grid) return;

  let activeCategory = "All";
  let query = "";

  function render() {
    const filtered = places.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const text = `${p.name} ${p.category} ${p.location} ${p.shortDesc} ${p.cost}`.toLowerCase();
      return matchCat && text.includes(query);
    });

    grid.innerHTML = "";
    filtered.forEach((p) => grid.appendChild(buildCard(p)));
    if (resultsCount) {
      resultsCount.textContent = `Showing ${filtered.length} of ${places.length} attractions`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      render();
    });
  }

  render();
}

function renderFavourites() {
  const grid = document.getElementById("favourites-grid");
  const clearBtn = document.getElementById("clear-favs-btn");
  if (!grid) return;

  const favIds = loadFavs();
  const favPlaces = places.filter((p) => favIds.includes(p.id));
  grid.innerHTML = "";

  if (clearBtn) {
    clearBtn.hidden = favPlaces.length === 0;
  }

  if (favPlaces.length === 0) {
    grid.innerHTML = `<div class="info-card"><p>No saved places yet. Click <strong>Save Place</strong> on any attraction to build your trip list.</p><a href="attractions.html" class="btn btn-primary">Browse Attractions</a></div>`;
    return;
  }

  favPlaces.forEach((p) => grid.appendChild(buildCard(p)));
}

function initFavourites() {
  const clearBtn = document.getElementById("clear-favs-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      saveFavs([]);
      updateFavCount();
      renderFavourites();
    });
  }
  renderFavourites();
}

function setupLightbox() {
  const box = document.createElement("div");
  box.id = "image-lightbox";
  box.className = "lightbox";
  box.hidden = true;
  box.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close image">&times;</button>
    <img src="" alt="">
    <p class="lightbox-caption"></p>
  `;
  document.body.appendChild(box);

  const imgEl = box.querySelector("img");
  const capEl = box.querySelector(".lightbox-caption");

  function close() {
    box.hidden = true;
  }

  box.querySelector(".lightbox-close").addEventListener("click", close);
  box.addEventListener("click", (e) => {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  document.querySelectorAll(".detail-hero-img, .detail-gallery img").forEach((img) => {
    img.addEventListener("click", () => {
      imgEl.src = img.src;
      imgEl.alt = img.alt;
      capEl.textContent = img.alt;
      box.hidden = false;
    });
  });
}

function setupCornerVideo(videoSrc, title) {
  if (!videoSrc) return;
  const wrap = document.createElement("aside");
  wrap.className = "corner-video";
  wrap.innerHTML = `
    <video id="corner-vid" src="${videoSrc}" muted loop playsinline controls aria-label="${title} preview video"></video>
    <div class="corner-video-controls">
      <button type="button" id="vid-toggle-btn">Hide Video</button>
    </div>
  `;
  document.body.appendChild(wrap);

  const vid = wrap.querySelector("#corner-vid");
  const btn = wrap.querySelector("#vid-toggle-btn");
  btn.addEventListener("click", () => {
    const isHidden = vid.hidden;
    vid.hidden = !isHidden;
    if (!isHidden) vid.pause();
    btn.textContent = isHidden ? "Hide Video" : "Show Video";
  });
}

function initDetails() {
  const container = document.getElementById("attraction-detail-container");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const place = places.find((p) => p.id === params.get("id")) || places[0];
  const isSaved = loadFavs().includes(place.id);
  const galleryHtml = place.gallery && place.gallery.length
    ? `<div class="detail-gallery">${place.gallery.map((src) => `<img src="${src}" alt="${place.name} gallery photo">`).join("")}</div>`
    : "";

  container.innerHTML = `
    <img class="detail-hero-img" src="${place.image}" alt="${place.name} in ${place.location}">
    <span class="badge">${place.category}</span>
    <h1>${place.name}</h1>
    <p class="card-location">${place.location}</p>
    <p style="margin-bottom: 1rem;">${place.fullDesc}</p>

    <div class="detail-meta-grid">
      <div class="detail-meta-item"><strong>Cost</strong>${place.cost}</div>
      <div class="detail-meta-item"><strong>Difficulty</strong>${place.difficulty}</div>
      <div class="detail-meta-item"><strong>Best Time</strong>${place.bestTime}</div>
    </div>

    <div class="card-actions" style="margin-top: 1rem;">
      <button type="button" id="detail-fav-btn" class="btn btn-outline ${isSaved ? "saved" : ""}">
        ${isSaved ? "Saved ✓" : "Save Place"}
      </button>
      <button type="button" id="tips-toggle-btn" class="btn btn-secondary" aria-expanded="false">
        Show Visitor Tips
      </button>
      <a href="${place.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open in Google Maps</a>
    </div>

    <div id="visitor-tips-panel" class="tips-panel" hidden>
      <strong>Practical Tip:</strong> ${place.tips}
    </div>

    ${galleryHtml}
  `;

  const favBtn = document.getElementById("detail-fav-btn");
  favBtn.addEventListener("click", () => toggleFav(place.id, favBtn));

  const tipsBtn = document.getElementById("tips-toggle-btn");
  const tipsPanel = document.getElementById("visitor-tips-panel");
  tipsBtn.addEventListener("click", () => {
    const opening = tipsPanel.hidden;
    tipsPanel.hidden = !opening;
    tipsBtn.setAttribute("aria-expanded", String(opening));
    tipsBtn.textContent = opening ? "Hide Visitor Tips" : "Show Visitor Tips";
  });

  setupLightbox();
  setupCornerVideo(place.video, place.name);
}

function initContact() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();

    const nameErr = document.getElementById("name-error");
    const emailErr = document.getElementById("email-error");
    const msgErr = document.getElementById("message-error");
    const feedback = document.getElementById("form-feedback");

    nameErr.textContent = name.length < 2 ? "Please enter your name." : "";
    emailErr.textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Please enter a valid email address." : "";
    msgErr.textContent = msg.length < 15 ? "Please write at least 15 characters." : "";

    if (!nameErr.textContent && !emailErr.textContent && !msgErr.textContent) {
      feedback.className = "form-feedback success";
      feedback.textContent = "Thank you! Your enquiry has been recorded.";
      form.reset();
    } else {
      feedback.className = "form-feedback";
      feedback.textContent = "";
    }
  });
}

function initMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  const stripLinks = document.querySelectorAll(".places-strip a");
  if (stripLinks.length && !nav.querySelector(".mobile-places-menu")) {
    const mobilePlaces = document.createElement("div");
    mobilePlaces.className = "mobile-places-menu";
    mobilePlaces.innerHTML = `<span class="mobile-places-title">All Places</span><div class="mobile-places-links"></div>`;
    const linksWrap = mobilePlaces.querySelector(".mobile-places-links");
    stripLinks.forEach((link) => {
      linksWrap.appendChild(link.cloneNode(true));
    });
    nav.appendChild(mobilePlaces);
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  updateFavCount();
  initInteractiveMaps();
  initHome();
  initAttractions();
  initFavourites();
  initDetails();
  initContact();
});

document.addEventListener("DOMContentLoaded", function () {
  const bgColors = [
    "#c7e2d7", // Fresh mountain mint
    "#cde2f3", // Clear Olt river blue
    "#dbd0bc", // Warm stone sand
    "#d4e2c5"  // Soft meadow sage
  ];

  let currentBgIndex = 0;

  setInterval(function () {
    currentBgIndex = (currentBgIndex + 1) % bgColors.length;
    const nextColor = bgColors[currentBgIndex];
    document.documentElement.style.setProperty("--bg-page", nextColor);
    document.body.style.backgroundColor = nextColor;
  }, 5000);
});