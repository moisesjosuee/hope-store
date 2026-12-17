// =========================================================
// HOPE STORE — Mapa Interactivo de Delivery (Estado Aragua)
// Zona Gratuita: C.C. Galería Plaza ↔ Colegio República de México
// =========================================================

(function () {
  if (typeof L === "undefined") return;
  const Data = window.HopeStoreData;

  // Coordenadas reales verificadas en Maracay, Edo. Aragua
  const GALERIA_PLAZA = [10.25219, -67.60662];
  const COLEGIO_MEXICO = [10.25195, -67.60521];
  const FREE_CENTER = [10.25207, -67.60592];

  // Polígono del corredor estratégico gratuito (Galería Plaza -> Colegio República de México, Av. Bolívar)
  const FREE_ZONE_POLYGON = [
    [10.25355, -67.60785],
    [10.25345, -67.60410],
    [10.25060, -67.60410],
    [10.25070, -67.60785]
  ];

  // Lugares / puntos de referencia exactos muy buscados en Maracay y Aragua
  const ARAGUA_LANDMARKS = [
    { name: "C.C. Las Américas / Parque Las Américas (Las Delicias)", lat: 10.2738, lng: -67.5792, zone: "Las Delicias" },
    { name: "C.C. Paseo Las Delicias I y II", lat: 10.2775, lng: -67.5778, zone: "Las Delicias" },
    { name: "C.C. Hyper Jumbo Mall", lat: 10.2496, lng: -67.5892, zone: "Centro / Av. Casanova Godoy" },
    { name: "C.C. Parque Aragua", lat: 10.2478, lng: -67.5955, zone: "Parque Aragua" },
    { name: "C.C. Maracay Plaza", lat: 10.2415, lng: -67.5894, zone: "Av. Bermúdez" },
    { name: "C.C. Global", lat: 10.2580, lng: -67.5931, zone: "Av. Bolívar Este" },
    { name: "C.C. Unicentro Maracay", lat: 10.2512, lng: -67.5908, zone: "Av. Bolívar" },
    { name: "C.C. Parque Los Aviadores (Palo Negro)", lat: 10.1895, lng: -67.5471, zone: "Palo Negro" },
    { name: "C.C. La Morita / Diga Center", lat: 10.2289, lng: -67.5295, zone: "La Morita" },
    { name: "Hospital Central de Maracay (HCM)", lat: 10.2646, lng: -67.5829, zone: "La Floresta / Soledad" },
    { name: "UCV Campus Maracay (Agronomía / Veterinaria)", lat: 10.2722, lng: -67.6114, zone: "El Limón / Av. Universidad" },
    { name: "Terminal Central de Maracay", lat: 10.2412, lng: -67.5973, zone: "Centro Sur" },
    { name: "Plaza Bolívar de Maracay", lat: 10.2528, lng: -67.6004, zone: "Centro de Maracay" },
    { name: "C.C. Galería Plaza (Zona Gratuita)", lat: 10.25219, lng: -67.60662, zone: "Zona Gratuita" },
    { name: "Colegio República de México (Zona Gratuita)", lat: 10.25195, lng: -67.60521, zone: "Zona Gratuita" },
    { name: "C.C. Mariño Plaza (Turmero)", lat: 10.2292, lng: -67.4735, zone: "Turmero" },
    { name: "C.C. Star Center (Cagua)", lat: 10.1887, lng: -67.4565, zone: "Cagua" },
    { name: "C.C. Palma Center (La Victoria)", lat: 10.2266, lng: -67.3358, zone: "La Victoria" }
  ];

  // Zonas clave de todo el Estado Aragua con coordenadas reales
  const ARAGUA_ZONES = [
    { name: "C.C. Galería Plaza (Gratis)", lat: 10.25219, lng: -67.60662, free: true, group: "Gratis" },
    { name: "Colegio República de México (Gratis)", lat: 10.25195, lng: -67.60521, free: true, group: "Gratis" },
    { name: "Parque Aragua / Centro", lat: 10.2478, lng: -67.5955, group: "Maracay" },
    { name: "La Soledad", lat: 10.2641, lng: -67.5898, group: "Maracay" },
    { name: "Base Aragua", lat: 10.2588, lng: -67.5822, group: "Maracay" },
    { name: "Las Delicias", lat: 10.2815, lng: -67.5754, group: "Maracay" },
    { name: "San Jacinto", lat: 10.2564, lng: -67.5720, group: "Maracay" },
    { name: "El Limón", lat: 10.3035, lng: -67.6305, group: "Maracay" },
    { name: "Caña de Azúcar", lat: 10.2852, lng: -67.6382, group: "Maracay" },
    { name: "La Morita", lat: 10.2295, lng: -67.5358, group: "Maracay" },
    { name: "Santa Rita", lat: 10.2072, lng: -67.5568, group: "Aragua" },
    { name: "Palo Negro", lat: 10.1735, lng: -67.5419, group: "Aragua" },
    { name: "Turmero", lat: 10.2286, lng: -67.4742, group: "Aragua" },
    { name: "Cagua", lat: 10.1863, lng: -67.4593, group: "Aragua" },
    { name: "Santa Cruz de Aragua", lat: 10.1820, lng: -67.5085, group: "Aragua" },
    { name: "San Mateo", lat: 10.2131, lng: -67.4236, group: "Aragua" },
    { name: "La Victoria", lat: 10.2278, lng: -67.3312, group: "Aragua" },
    { name: "Villa de Cura", lat: 10.0386, lng: -67.4894, group: "Aragua" },
    { name: "Choroní", lat: 10.4872, lng: -67.6114, group: "Costa / Montaña" },
    { name: "Colonia Tovar", lat: 10.4063, lng: -67.2896, group: "Costa / Montaña" }
  ];

  const mapContainer = document.getElementById("araguaMap");
  if (!mapContainer) return;

  // Límites del Estado Aragua
  const araguaBounds = L.latLngBounds([9.80, -67.95], [10.58, -66.95]);

  const map = L.map("araguaMap", {
    center: FREE_CENTER,
    zoom: 15,
    minZoom: 9,
    maxZoom: 18,
    maxBounds: araguaBounds,
    maxBoundsViscosity: 0.75
  });

  // Capas de mapa compatibles con file:// y producción (sin bloqueo 403 de OSM)
  const streetsLayer = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    {
      subdomains: "abcd",
      maxZoom: 20,
      attribution: "&copy; OpenStreetMap &copy; CARTO · Hope Store Aragua"
    }
  ).addTo(map);

  const satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri · Hope Store Aragua"
    }
  );

  L.control
    .layers(
      { "Mapa Calles": streetsLayer, "Vista Satélite": satelliteLayer },
      null,
      { position: "topright" }
    )
    .addTo(map);

  // Dibujar zona estratégica GRATUITA (Galería Plaza <-> Colegio República de México)
  const freePolygon = L.polygon(FREE_ZONE_POLYGON, {
    color: "#1f7a53",
    weight: 2.5,
    fillColor: "#22c55e",
    fillOpacity: 0.24
  })
    .addTo(map)
    .bindPopup(
      "<strong>✨ Zona de Entrega GRATUITA ($0.00)</strong><br/>Corredor C.C. Galería Plaza ↔ Colegio República de México (Av. Bolívar, Maracay)."
    );

  // Línea resaltando el corredor Av. Bolívar entre ambos puntos
  L.polyline([GALERIA_PLAZA, COLEGIO_MEXICO], {
    color: "#15803d",
    weight: 5,
    dashArray: "6, 6"
  }).addTo(map);

  // Marcadores fijos de los 2 puntos estratégicos
  const greenDotIcon = (label) =>
    L.divIcon({
      className: "hope-pin-wrapper",
      html: `<div class="hope-pin free-pin"><span>${label}</span></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

  L.marker(GALERIA_PLAZA, { icon: greenDotIcon("GP") })
    .addTo(map)
    .bindPopup("<strong>C.C. Galería Plaza</strong><br/>Punto A de entrega gratuita ($0.00).");

  L.marker(COLEGIO_MEXICO, { icon: greenDotIcon("RM") })
    .addTo(map)
    .bindPopup("<strong>Colegio República de México</strong><br/>Punto B de entrega gratuita ($0.00).");

  // Marcador dinámico del cliente
  let clientMarker = null;
  let routeLine = null;
  let currentQuote = {
    isFree: true,
    zoneName: "C.C. Galería Plaza ↔ Colegio República de México",
    distanceKm: 0,
    costUsd: 0,
    coords: FREE_CENTER
  };

  // Distancia Haversine en km
  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  // Verificar si el punto cae dentro del rectángulo/corredor gratuito
  function isInsideFreeZone(lat, lng) {
    const inBox = lat >= 10.2506 && lat <= 10.25355 && lng >= -67.60785 && lng <= -67.6041;
    const distGP = haversineKm(lat, lng, GALERIA_PLAZA[0], GALERIA_PLAZA[1]);
    const distRM = haversineKm(lat, lng, COLEGIO_MEXICO[0], COLEGIO_MEXICO[1]);
    return inBox || distGP <= 0.22 || distRM <= 0.22;
  }

  // Buscar nombre de la zona de Aragua más cercana
  function findNearestZoneName(lat, lng) {
    let best = null;
    let minD = Infinity;
    for (const z of ARAGUA_ZONES) {
      const d = haversineKm(lat, lng, z.lat, z.lng);
      if (d < minD) {
        minD = d;
        best = z;
      }
    }
    if (best && minD < 4.5) return best.name;
    return `Punto en Aragua (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  }

  // Tarifa escalonada realista para todo el Estado Aragua
  function calculateAraguaQuote(lat, lng, customName) {
    if (isInsideFreeZone(lat, lng)) {
      return {
        isFree: true,
        zoneName: customName || "Corredor Gratuito (Galería Plaza ↔ Col. Rep. México)",
        distanceKm: 0,
        costUsd: 0,
        eta: "Entrega coordinada en el centro",
        coords: [lat, lng]
      };
    }

    const straightKm = haversineKm(lat, lng, FREE_CENTER[0], FREE_CENTER[1]);
    const roadKm = Number((straightKm * 1.28).toFixed(1));

    let costUsd = 2.0;
    let eta = "25–40 min (motorizado)";

    if (roadKm <= 2.0) {
      costUsd = 1.5;
      eta = "15–25 min (centro cercano)";
    } else if (roadKm <= 5.5) {
      costUsd = 2.0;
      eta = "20–35 min (Maracay urbano)";
    } else if (roadKm <= 10.5) {
      costUsd = 2.5;
      eta = "30–45 min (Gran Maracay)";
    } else if (roadKm <= 17.5) {
      costUsd = 3.5;
      eta = "40–60 min (Turmero / Palo Negro / Santa Rita)";
    } else if (roadKm <= 26.0) {
      costUsd = 4.5;
      eta = "50–75 min (Cagua / San Mateo / Santa Cruz)";
    } else if (roadKm <= 45.0) {
      costUsd = 6.0;
      eta = "Mismo día / encomienda (La Victoria / Villa de Cura)";
    } else {
      costUsd = 8.5;
      eta = "Envío programado / MRW (Costa o Montaña Aragua)";
    }

    return {
      isFree: false,
      zoneName: customName || findNearestZoneName(lat, lng),
      distanceKm: roadKm,
      costUsd,
      eta,
      coords: [lat, lng]
    };
  }

  // Elementos UI del cotizador
  const zoneStatusBadge = document.getElementById("mapZoneStatus");
  const mapLocationName = document.getElementById("mapLocationName");
  const mapDistanceText = document.getElementById("mapDistanceText");
  const mapDeliveryUsd = document.getElementById("mapDeliveryUsd");
  const mapDeliveryBs = document.getElementById("mapDeliveryBs");
  const mapPickupTotalUsd = document.getElementById("mapPickupTotalUsd");
  const mapPickupTotalBs = document.getElementById("mapPickupTotalBs");
  const mapWithDeliveryUsd = document.getElementById("mapWithDeliveryUsd");
  const mapWithDeliveryBs = document.getElementById("mapWithDeliveryBs");
  const applyMapQuoteBtn = document.getElementById("applyMapQuoteBtn");
  const quickAraguaSelect = document.getElementById("quickAraguaSelect");
  const btnFocusFree = document.getElementById("btnFocusFree");
  const btnFocusAragua = document.getElementById("btnFocusAragua");
  const addressSearchInput = document.getElementById("araguaAddressSearch");
  const btnSearchPlace = document.getElementById("btnSearchPlace");
  const suggestionsBox = document.getElementById("mapSearchSuggestions");
  const exactReferenceInput = document.getElementById("exactReferenceInput");
  const mapsLinkHint = document.getElementById("mapsLinkHint");

  function getCartSubtotal() {
    const cart = JSON.parse(localStorage.getItem("hope_cart_v1") || "[]");
    const products = Data.getProducts();
    return cart.reduce((sum, item) => {
      const p = products.find((x) => x.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  function renderQuotePanel() {
    const bcv = Data.getBcvRate();
    const subtotal = getCartSubtotal();
    const withDelivery = subtotal + currentQuote.costUsd;

    if (currentQuote.isFree) {
      zoneStatusBadge.textContent = "✓ DENTRO DE LA ZONA GRATUITA ($0.00)";
      zoneStatusBadge.className = "map-status-badge free";
      mapDistanceText.textContent = "0 km · Punto estratégico Galería Plaza ↔ Colegio República de México";
    } else {
      zoneStatusBadge.textContent = `🛵 FUERA DEL RANGO GRATUITO · DELIVERY ${Data.formatUSD(currentQuote.costUsd)}`;
      zoneStatusBadge.className = "map-status-badge paid";
      mapDistanceText.textContent = `≈ ${currentQuote.distanceKm} km desde Galería Plaza · ${currentQuote.eta}`;
    }

    mapLocationName.textContent = currentQuote.zoneName;
    mapDeliveryUsd.textContent = Data.formatUSD(currentQuote.costUsd);
    mapDeliveryBs.textContent = `${Data.formatBs(currentQuote.costUsd, bcv)} BCV`;

    mapPickupTotalUsd.textContent = Data.formatUSD(subtotal);
    mapPickupTotalBs.textContent = `${Data.formatBs(subtotal, bcv)} BCV`;

    mapWithDeliveryUsd.textContent = Data.formatUSD(withDelivery);
    mapWithDeliveryBs.textContent = `${Data.formatBs(withDelivery, bcv)} BCV`;

    if (mapsLinkHint && currentQuote.coords) {
      const [lat, lng] = currentQuote.coords;
      const gmaps = `https://www.google.com/maps?q=${lat.toFixed(5)},${lng.toFixed(5)}`;
      mapsLinkHint.innerHTML = `Pin exacto listo: <a href="${gmaps}" target="_blank" rel="noopener noreferrer">Ver en Google Maps ↗</a>`;
    }
  }

  function selectLocation(lat, lng, customName, flyZoom) {
    currentQuote = calculateAraguaQuote(lat, lng, customName);

    if (clientMarker) map.removeLayer(clientMarker);
    if (routeLine) map.removeLayer(routeLine);

    const pinClass = currentQuote.isFree ? "free-pin" : "paid-pin";
    clientMarker = L.marker([lat, lng], {
      draggable: true,
      icon: L.divIcon({
        className: "hope-pin-wrapper",
        html: `<div class="hope-pin ${pinClass}"><span>📍</span></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      })
    }).addTo(map);

    clientMarker.on("dragend", (ev) => {
      const pos = ev.target.getLatLng();
      selectLocation(pos.lat, pos.lng, null);
    });

    if (!currentQuote.isFree) {
      routeLine = L.polyline([FREE_CENTER, [lat, lng]], {
        color: "#9e4761",
        weight: 3,
        dashArray: "8, 8",
        opacity: 0.85
      }).addTo(map);
    }

    if (flyZoom) {
      map.flyTo([lat, lng], flyZoom, { duration: 0.7 });
    }

    Data.trackEvent(
      "quote_delivery",
      `Cotizó en mapa: ${currentQuote.zoneName} (${currentQuote.isFree ? "Gratis $0" : Data.formatUSD(currentQuote.costUsd)})`
    );

    renderQuotePanel();
  }

  // Poblar selector rápido de todo Aragua
  if (quickAraguaSelect) {
    quickAraguaSelect.innerHTML =
      `<option value="">— Elegir zona o municipio de Aragua —</option>` +
      ARAGUA_ZONES.map(
        (z, idx) => `<option value="${idx}">${z.group}: ${z.name}</option>`
      ).join("");

    quickAraguaSelect.addEventListener("change", () => {
      const idx = quickAraguaSelect.value;
      if (idx === "") return;
      const z = ARAGUA_ZONES[Number(idx)];
      selectLocation(z.lat, z.lng, z.name, z.free ? 16 : 13);
    });
  }

  // Clic directo en cualquier parte del mapa de Aragua
  map.on("click", (e) => {
    selectLocation(e.latlng.lat, e.latlng.lng, null);
  });

  // Botones de enfoque
  if (btnFocusFree) {
    btnFocusFree.addEventListener("click", () => {
      map.flyTo(FREE_CENTER, 16, { duration: 0.7 });
      freePolygon.openPopup();
    });
  }

  if (btnFocusAragua) {
    btnFocusAragua.addEventListener("click", () => {
      map.flyTo([10.22, -67.51], 10, { duration: 0.8 });
    });
  }

  // Buscador de ubicaciones exactas (Landmarks locales + Geocoding Nominatim en Aragua)
  function renderSuggestions(items) {
    if (!suggestionsBox) return;
    if (!items.length) {
      suggestionsBox.hidden = true;
      suggestionsBox.innerHTML = "";
      return;
    }
    suggestionsBox.innerHTML = items
      .map(
        (item, idx) => `
          <button type="button" class="map-suggestion-item" data-sidx="${idx}">
            <strong>📍 ${item.name}</strong>
            <span>${item.zone || "Estado Aragua"}</span>
          </button>
        `
      )
      .join("");
    suggestionsBox.hidden = false;

    suggestionsBox.querySelectorAll(".map-suggestion-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = items[Number(btn.dataset.sidx)];
        suggestionsBox.hidden = true;
        addressSearchInput.value = picked.name;
        if (exactReferenceInput) {
          exactReferenceInput.value = picked.name;
        }
        selectLocation(picked.lat, picked.lng, picked.name, 16);
      });
    });
  }

  function findLocalMatches(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const fromLandmarks = ARAGUA_LANDMARKS.filter(
      (l) => l.name.toLowerCase().includes(q) || l.zone.toLowerCase().includes(q)
    );
    const fromZones = ARAGUA_ZONES.filter((z) => z.name.toLowerCase().includes(q)).map((z) => ({
      name: z.name,
      lat: z.lat,
      lng: z.lng,
      zone: z.group
    }));
    return [...fromLandmarks, ...fromZones].slice(0, 6);
  }

  async function searchAraguaPlace() {
    if (!addressSearchInput) return;
    const q = addressSearchInput.value.trim();
    if (!q) return;

    const local = findLocalMatches(q);
    if (local.length > 0) {
      renderSuggestions(local);
    }

    // Buscar también vía Nominatim limitado al Estado Aragua
    try {
      btnSearchPlace.textContent = "…";
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=ve&viewbox=-67.95,10.58,-66.95,9.80&bounded=1&q=${encodeURIComponent(
        q + ", Aragua, Venezuela"
      )}`;
      const res = await fetch(url, { headers: { "Accept-Language": "es" } });
      if (res.ok) {
        const data = await res.json();
        const remote = data.map((d) => ({
          name: d.display_name.split(",").slice(0, 2).join(", "),
          lat: parseFloat(d.lat),
          lng: parseFloat(d.lon),
          zone: "Ubicación exacta en Aragua"
        }));
        const merged = [...local, ...remote].slice(0, 6);
        if (merged.length > 0) {
          renderSuggestions(merged);
        } else {
          suggestionsBox.innerHTML = `<div class="map-suggestion-empty">No hallamos "${q}" automáticamente. Haz clic directo en el mapa y escríbelo como punto de referencia abajo.</div>`;
          suggestionsBox.hidden = false;
        }
      }
    } catch (_) {
      if (local.length === 0 && suggestionsBox) {
        suggestionsBox.innerHTML = `<div class="map-suggestion-empty">Haz clic en tu zona del mapa y escribe "${q}" en el campo de punto exacto.</div>`;
        suggestionsBox.hidden = false;
      }
    } finally {
      btnSearchPlace.textContent = "Buscar";
    }
  }

  if (addressSearchInput) {
    addressSearchInput.addEventListener("input", () => {
      const q = addressSearchInput.value.trim();
      if (q.length < 2) {
        suggestionsBox.hidden = true;
        return;
      }
      renderSuggestions(findLocalMatches(q));
    });

    addressSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        searchAraguaPlace();
      }
    });
  }

  if (btnSearchPlace) {
    btnSearchPlace.addEventListener("click", searchAraguaPlace);
  }

  // Conectar cotización del mapa directamente con la Bolsa de Compras
  if (applyMapQuoteBtn) {
    applyMapQuoteBtn.addEventListener("click", () => {
      const refText = exactReferenceInput ? exactReferenceInput.value.trim() : "";
      const [lat, lng] = currentQuote.coords || FREE_CENTER;
      const mapsUrl = `https://www.google.com/maps?q=${lat.toFixed(5)},${lng.toFixed(5)}`;
      const refSuffix = refText ? ` — Punto exacto: ${refText}` : "";

      window.HopeMapQuote = {
        mode: currentQuote.isFree ? "pickup" : "delivery",
        cost: currentQuote.costUsd,
        reference: refText,
        mapsUrl,
        label: currentQuote.isFree
          ? `Sin Delivery (Galería Plaza ↔ Col. Rep. México)${refSuffix}`
          : `Delivery: ${currentQuote.zoneName} (${currentQuote.distanceKm} km)${refSuffix}`
      };

      Data.trackEvent(
        "quote_delivery",
        `Aplicó ubicación: ${currentQuote.zoneName}${refSuffix} (${currentQuote.isFree ? "Gratis" : Data.formatUSD(currentQuote.costUsd)})`
      );
      window.dispatchEvent(new CustomEvent("hope:mapQuoteApplied", { detail: window.HopeMapQuote }));
    });
  }

  // Re-renderizar cuando cambie el carrito o la tasa BCV
  window.addEventListener("hope:stateUpdated", renderQuotePanel);

  // Estado inicial en la zona gratuita
  renderQuotePanel();
})();
