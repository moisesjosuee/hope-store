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

  // Centros Comerciales y Puntos de Interés visibles en el mapa (estilo Google Maps)
  const ARAGUA_LANDMARKS = [
    // Centros Comerciales de Maracay
    { name: "C.C. Galería Plaza (Zona Gratuita)", lat: 10.25219, lng: -67.60662, zone: "Centro de Maracay · Zona Gratuita", kind: "mall", free: true },
    { name: "C.C. Las Américas / Parque Las Américas", lat: 10.2738, lng: -67.5792, zone: "Maracay · Av. Las Delicias", kind: "mall" },
    { name: "C.C. Hyper Jumbo Mall", lat: 10.2496, lng: -67.5892, zone: "Maracay · Av. Casanova Godoy / Fuerzas Aéreas", kind: "mall" },
    { name: "C.C. Parque Aragua", lat: 10.2478, lng: -67.5955, zone: "Maracay · Av. Bolívar / Parque Aragua", kind: "mall" },
    { name: "Gran Bazar Maracay", lat: 10.2489, lng: -67.6068, zone: "Maracay · Av. Constitución (Centro)", kind: "mall" },
    { name: "C.C. Global", lat: 10.2580, lng: -67.5931, zone: "Maracay · Base Aragua / Av. Bolívar", kind: "mall" },
    { name: "C.C. Maracay Plaza", lat: 10.2415, lng: -67.5894, zone: "Maracay · Av. Bermúdez", kind: "mall" },
    { name: "C.C. Los Próceres (IPSFA)", lat: 10.2554, lng: -67.5784, zone: "Maracay · La Placera / Av. Casanova Godoy", kind: "mall" },
    { name: "C.C. Paseo Las Delicias I y II", lat: 10.2775, lng: -67.5778, zone: "Maracay · Av. Las Delicias", kind: "mall" },
    { name: "C.C. Unicentro Maracay", lat: 10.2512, lng: -67.5908, zone: "Maracay · Av. Bolívar", kind: "mall" },
    { name: "C.C. Estación Central", lat: 10.2517, lng: -67.6036, zone: "Maracay · Centro", kind: "mall" },
    { name: "C.C. Pacífico", lat: 10.2529, lng: -67.6048, zone: "Maracay · Av. Bolívar Centro", kind: "mall" },
    { name: "C.C. Regional", lat: 10.2498, lng: -67.5752, zone: "Maracay · Av. Casanova Godoy", kind: "mall" },
    { name: "C.C. Paseo El Limón", lat: 10.3018, lng: -67.6285, zone: "El Limón · Av. Caracas", kind: "mall" },

    // Centros Comerciales de Palo Negro, La Morita, Turmero, Cagua y La Victoria
    { name: "C.C. Parque Los Aviadores", lat: 10.1895, lng: -67.5471, zone: "Palo Negro · Autopista Los Aviadores", kind: "mall" },
    { name: "C.C. Adonai Plaza", lat: 10.1758, lng: -67.5432, zone: "Palo Negro · Centro", kind: "mall" },
    { name: "C.C. Diga Center / La Morita", lat: 10.2289, lng: -67.5295, zone: "La Morita · Av. Intercomunal", kind: "mall" },
    { name: "C.C. Mariño Plaza", lat: 10.2292, lng: -67.4735, zone: "Turmero · Centro", kind: "mall" },
    { name: "C.C. Sigo Turmero", lat: 10.2268, lng: -67.4820, zone: "Turmero · Av. Intercomunal", kind: "mall" },
    { name: "C.C. Star Center", lat: 10.1887, lng: -67.4565, zone: "Cagua · Calle Cajigal / Sabana Larga", kind: "mall" },
    { name: "C.C. Cagua / Plaza Sucre", lat: 10.1863, lng: -67.4593, zone: "Cagua · Centro", kind: "mall" },
    { name: "C.C. Central Madeirense / MultiMax Cagua", lat: 10.1945, lng: -67.4538, zone: "Cagua · Zona Industrial Santa Rosalía", kind: "mall" },
    { name: "C.C. Morichal", lat: 10.2248, lng: -67.3315, zone: "La Victoria · Centro", kind: "mall" },
    { name: "C.C. Palma Center", lat: 10.2266, lng: -67.3358, zone: "La Victoria · Av. Francisco de Loreto", kind: "mall" },
    { name: "C.C. La Victoria", lat: 10.2279, lng: -67.3302, zone: "La Victoria · Centro", kind: "mall" },

    // Puntos de Referencia, Hospitales, Universidades y Terminales
    { name: "Colegio República de México (Zona Gratuita)", lat: 10.25195, lng: -67.60521, zone: "Centro de Maracay · Zona Gratuita", kind: "landmark", free: true },
    { name: "Hospital Central de Maracay (HCM)", lat: 10.2646, lng: -67.5829, zone: "Maracay · La Floresta", kind: "health" },
    { name: "Clínica Lugo", lat: 10.2624, lng: -67.5905, zone: "Maracay · La Soledad / Av. 19 de Abril", kind: "health" },
    { name: "UCV Campus Maracay", lat: 10.2722, lng: -67.6114, zone: "El Limón · Av. Universidad", kind: "edu" },
    { name: "UBA (Univ. Bicentenaria de Aragua)", lat: 10.2278, lng: -67.5152, zone: "San Joaquín de Turmero", kind: "edu" },
    { name: "Terminal Central de Maracay", lat: 10.2412, lng: -67.5973, zone: "Maracay · Centro Sur", kind: "transit" },
    { name: "Plaza Bolívar de Maracay", lat: 10.2528, lng: -67.6004, zone: "Maracay · Centro", kind: "landmark" },
    { name: "Encrucijada de Turmero / Cagua", lat: 10.2055, lng: -67.4628, zone: "Eje Turmero–Cagua", kind: "transit" }
  ];

  // Base geográfica completa de los 18 municipios, parroquias y urbanizaciones del Estado Aragua
  const ARAGUA_ZONES = [
    // 1. ZONA GRATUITA
    { name: "C.C. Galería Plaza (Entrega Gratis)", lat: 10.25219, lng: -67.60662, free: true, group: "✨ Zona Gratuita ($0.00)" },
    { name: "Colegio República de México (Entrega Gratis)", lat: 10.25195, lng: -67.60521, free: true, group: "✨ Zona Gratuita ($0.00)" },

    // 2. MARACAY NORTE — LAS DELICIAS (Mun. Girardot)
    { name: "Las Delicias (Av. Principal)", lat: 10.2815, lng: -67.5754, group: "Maracay Norte · Las Delicias" },
    { name: "Base Aragua", lat: 10.2588, lng: -67.5822, group: "Maracay Norte · Las Delicias" },
    { name: "La Floresta", lat: 10.2642, lng: -67.5855, group: "Maracay Norte · Las Delicias" },
    { name: "La Soledad", lat: 10.2641, lng: -67.5898, group: "Maracay Norte · Las Delicias" },
    { name: "El Castaño", lat: 10.3042, lng: -67.5625, group: "Maracay Norte · Las Delicias" },
    { name: "Palmarito", lat: 10.3118, lng: -67.5610, group: "Maracay Norte · Las Delicias" },
    { name: "Urb. Andrés Bello", lat: 10.2736, lng: -67.5825, group: "Maracay Norte · Las Delicias" },
    { name: "Cantarrana", lat: 10.2855, lng: -67.5821, group: "Maracay Norte · Las Delicias" },
    { name: "El Toro", lat: 10.2882, lng: -67.5759, group: "Maracay Norte · Las Delicias" },
    { name: "Los Naranjos", lat: 10.2920, lng: -67.5720, group: "Maracay Norte · Las Delicias" },
    { name: "La Cooperativa", lat: 10.2768, lng: -67.5685, group: "Maracay Norte · Las Delicias" },
    { name: "Ciudad Jardín", lat: 10.2708, lng: -67.5742, group: "Maracay Norte · Las Delicias" },
    { name: "La Pedrera", lat: 10.2818, lng: -67.5628, group: "Maracay Norte · Las Delicias" },
    { name: "Barrio Sucre", lat: 10.2742, lng: -67.5751, group: "Maracay Norte · Las Delicias" },
    { name: "Camoruco / Colinas de Camburito", lat: 10.2968, lng: -67.5665, group: "Maracay Norte · Las Delicias" },
    { name: "Ojo de Agua / Corozal", lat: 10.3185, lng: -67.5582, group: "Maracay Norte · Las Delicias" },

    // 3. MARACAY CENTRO Y ESTE (Mun. Girardot)
    { name: "Casco Central de Maracay", lat: 10.2512, lng: -67.6012, group: "Maracay Centro y Este" },
    { name: "Calicanto", lat: 10.2590, lng: -67.5985, group: "Maracay Centro y Este" },
    { name: "San Jacinto", lat: 10.2564, lng: -67.5720, group: "Maracay Centro y Este" },
    { name: "Parque Aragua", lat: 10.2478, lng: -67.5955, group: "Maracay Centro y Este" },
    { name: "San José", lat: 10.2475, lng: -67.5845, group: "Maracay Centro y Este" },
    { name: "Piñonal (Sectores I–IV)", lat: 10.2430, lng: -67.5750, group: "Maracay Centro y Este" },
    { name: "Las Acacias", lat: 10.2422, lng: -67.5818, group: "Maracay Centro y Este" },
    { name: "Urb. Girardot / El Trébol", lat: 10.2535, lng: -67.5872, group: "Maracay Centro y Este" },
    { name: "Montaña Fresca", lat: 10.2525, lng: -67.5565, group: "Maracay Centro y Este" },
    { name: "San Carlos", lat: 10.2392, lng: -67.5662, group: "Maracay Centro y Este" },
    { name: "La Esmeralda", lat: 10.2470, lng: -67.5648, group: "Maracay Centro y Este" },
    { name: "Los Samanes", lat: 10.2285, lng: -67.5862, group: "Maracay Centro y Este" },

    // 4. MARACAY SUR Y OESTE (Mun. Girardot)
    { name: "Fundación Mendoza", lat: 10.2312, lng: -67.5878, group: "Maracay Sur y Oeste" },
    { name: "Santa Ana", lat: 10.2410, lng: -67.6032, group: "Maracay Sur y Oeste" },
    { name: "Santa Rosa", lat: 10.2462, lng: -67.6085, group: "Maracay Sur y Oeste" },
    { name: "Los Caobos", lat: 10.2485, lng: -67.6145, group: "Maracay Sur y Oeste" },
    { name: "La Esperanza", lat: 10.2528, lng: -67.6168, group: "Maracay Sur y Oeste" },
    { name: "La Democracia", lat: 10.2562, lng: -67.6185, group: "Maracay Sur y Oeste" },
    { name: "San Miguel", lat: 10.2508, lng: -67.6212, group: "Maracay Sur y Oeste" },
    { name: "Alayón / El Milagro", lat: 10.2448, lng: -67.6152, group: "Maracay Sur y Oeste" },
    { name: "Barrio El Carmen / Lourdes / Libertad", lat: 10.2375, lng: -67.5965, group: "Maracay Sur y Oeste" },
    { name: "Campo Alegre / Las Vegas", lat: 10.2305, lng: -67.6005, group: "Maracay Sur y Oeste" },
    { name: "Aguacatal I y II", lat: 10.2248, lng: -67.6052, group: "Maracay Sur y Oeste" },
    { name: "Brisas del Lago", lat: 10.2355, lng: -67.6190, group: "Maracay Sur y Oeste" },
    { name: "San Vicente / Los Tubos", lat: 10.2442, lng: -67.6415, group: "Maracay Sur y Oeste" },
    { name: "La Cabrera (Raúl Leoni)", lat: 10.2540, lng: -67.6695, group: "Maracay Sur y Oeste" },

    // 5. EL LIMÓN Y CAÑA DE AZÚCAR (Mun. Mario Briceño Iragorry)
    { name: "El Limón (Casco Central)", lat: 10.3035, lng: -67.6305, group: "Mun. Mario Briceño Iragorry" },
    { name: "Caña de Azúcar (Sectores 1–10)", lat: 10.2852, lng: -67.6382, group: "Mun. Mario Briceño Iragorry" },
    { name: "El Paseo", lat: 10.2962, lng: -67.6258, group: "Mun. Mario Briceño Iragorry" },
    { name: "Mata Seca", lat: 10.3095, lng: -67.6352, group: "Mun. Mario Briceño Iragorry" },
    { name: "El Piñal (Norte y Sur)", lat: 10.3125, lng: -67.6265, group: "Mun. Mario Briceño Iragorry" },
    { name: "Arias Blanco / La Cruz", lat: 10.2995, lng: -67.6340, group: "Mun. Mario Briceño Iragorry" },
    { name: "Valle Verde / Brisas del Limón", lat: 10.3065, lng: -67.6215, group: "Mun. Mario Briceño Iragorry" },
    { name: "La Coromoto / José Félix Ribas (MBI)", lat: 10.2785, lng: -67.6355, group: "Mun. Mario Briceño Iragorry" },

    // 6. SANTA RITA Y PARAPARAL (Mun. Francisco Linares Alcántara)
    { name: "Santa Rita (Centro)", lat: 10.2072, lng: -67.5568, group: "Mun. Francisco Linares Alcántara" },
    { name: "Paraparal (Mons. Feliciano González)", lat: 10.2015, lng: -67.5712, group: "Mun. Francisco Linares Alcántara" },
    { name: "Francisco de Miranda", lat: 10.2145, lng: -67.5622, group: "Mun. Francisco Linares Alcántara" },
    { name: "Coropo / La Morita II", lat: 10.2165, lng: -67.5425, group: "Mun. Francisco Linares Alcántara" },

    // 7. PALO NEGRO (Mun. Libertador)
    { name: "Palo Negro (Centro)", lat: 10.1735, lng: -67.5419, group: "Mun. Libertador · Palo Negro" },
    { name: "San Martín de Porres", lat: 10.1815, lng: -67.5495, group: "Mun. Libertador · Palo Negro" },
    { name: "La Pica / Los Hornos", lat: 10.1652, lng: -67.5345, group: "Mun. Libertador · Palo Negro" },
    { name: "La Ovallera / Los Aviadores", lat: 10.1920, lng: -67.5512, group: "Mun. Libertador · Palo Negro" },

    // 8. TURMERO (Mun. Santiago Mariño)
    { name: "Turmero (Centro)", lat: 10.2286, lng: -67.4742, group: "Mun. Santiago Mariño · Turmero" },
    { name: "La Morita I", lat: 10.2295, lng: -67.5358, group: "Mun. Santiago Mariño · Turmero" },
    { name: "Samán de Güere", lat: 10.2275, lng: -67.5082, group: "Mun. Santiago Mariño · Turmero" },
    { name: "Rosario de Paya / Payita", lat: 10.2485, lng: -67.4725, group: "Mun. Santiago Mariño · Turmero" },
    { name: "Arévalo Aponte / La Julia", lat: 10.2242, lng: -67.4935, group: "Mun. Santiago Mariño · Turmero" },
    { name: "Valle Lindo (Turmero)", lat: 10.2335, lng: -67.4685, group: "Mun. Santiago Mariño · Turmero" },
    { name: "Chuao (Pueblo Costero)", lat: 10.4935, lng: -67.5275, group: "Mun. Santiago Mariño · Turmero" },

    // 9. CAGUA Y SANTA CRUZ (Mun. Sucre y Mun. José Ángel Lamas)
    { name: "Cagua (Centro)", lat: 10.1863, lng: -67.4593, group: "Mun. Sucre (Cagua) y Lamas (Sta. Cruz)" },
    { name: "Corinsa / Prados de la Encrucijada", lat: 10.1982, lng: -67.4565, group: "Mun. Sucre (Cagua) y Lamas (Sta. Cruz)" },
    { name: "La Ciudadela / Tamborito (Cagua)", lat: 10.1795, lng: -67.4525, group: "Mun. Sucre (Cagua) y Lamas (Sta. Cruz)" },
    { name: "Bella Vista (Cagua)", lat: 10.1558, lng: -67.4685, group: "Mun. Sucre (Cagua) y Lamas (Sta. Cruz)" },
    { name: "Santa Cruz de Aragua (Centro)", lat: 10.1820, lng: -67.5085, group: "Mun. Sucre (Cagua) y Lamas (Sta. Cruz)" },
    { name: "Corocito (Santa Cruz)", lat: 10.1755, lng: -67.5150, group: "Mun. Sucre (Cagua) y Lamas (Sta. Cruz)" },

    // 10. EJE ESTE (Bolívar, José Félix Ribas, Revenga, Santos Michelena)
    { name: "San Mateo (Mun. Bolívar)", lat: 10.2131, lng: -67.4236, group: "Eje Este de Aragua" },
    { name: "La Victoria Centro (Mun. Ribas)", lat: 10.2278, lng: -67.3312, group: "Eje Este de Aragua" },
    { name: "La Mora / Las Mercedes (La Victoria)", lat: 10.2385, lng: -67.3375, group: "Eje Este de Aragua" },
    { name: "Zuata (La Victoria)", lat: 10.1935, lng: -67.3925, group: "Eje Este de Aragua" },
    { name: "Las Guacamayas / Pao de Zárate", lat: 10.1765, lng: -67.3145, group: "Eje Este de Aragua" },
    { name: "El Consejo (Mun. Revenga)", lat: 10.2386, lng: -67.2728, group: "Eje Este de Aragua" },
    { name: "Las Tejerías (Mun. Santos Michelena)", lat: 10.2333, lng: -67.1833, group: "Eje Este de Aragua" },
    { name: "Tiara (Mun. Santos Michelena)", lat: 10.1365, lng: -67.1520, group: "Eje Este de Aragua" },

    // 11. VILLA DE CURA Y SUR DE ARAGUA (Zamora, San Sebastián, San Casimiro, Camatagua, Urdaneta)
    { name: "Villa de Cura (Mun. Zamora)", lat: 10.0386, lng: -67.4894, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "Magdaleno (Mun. Zamora)", lat: 10.1195, lng: -67.6145, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "San Francisco de Asís (Zamora)", lat: 10.0725, lng: -67.5375, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "Valles de Tucutunemo", lat: 10.0485, lng: -67.4325, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "San Sebastián de los Reyes", lat: 9.9406, lng: -67.1692, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "San Casimiro", lat: 9.9964, lng: -67.0139, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "Güiripa / Valle Morín (San Casimiro)", lat: 9.9780, lng: -66.9685, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "Camatagua", lat: 9.8194, lng: -66.8642, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "Carmen de Cura (Camatagua)", lat: 9.7580, lng: -66.9210, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "Barbacoas (Mun. Urdaneta)", lat: 9.4822, lng: -66.9761, group: "Sur de Aragua (Zamora y Sur)" },
    { name: "Taguay / San Francisco de Cara", lat: 9.6120, lng: -66.9125, group: "Sur de Aragua (Zamora y Sur)" },

    // 12. COSTA Y MONTAÑA (Choroní, Ocumare de la Costa de Oro, Colonia Tovar)
    { name: "Choroní (Pueblo)", lat: 10.4872, lng: -67.6114, group: "Costa y Montaña de Aragua" },
    { name: "Puerto Colombia / Playa Grande", lat: 10.5065, lng: -67.6062, group: "Costa y Montaña de Aragua" },
    { name: "Ocumare de la Costa", lat: 10.4861, lng: -67.7725, group: "Costa y Montaña de Aragua" },
    { name: "El Playón / Bahía de Cata", lat: 10.4935, lng: -67.7435, group: "Costa y Montaña de Aragua" },
    { name: "Cuyagua", lat: 10.4895, lng: -67.7055, group: "Costa y Montaña de Aragua" },
    { name: "La Colonia Tovar (Mun. Tovar)", lat: 10.4063, lng: -67.2896, group: "Costa y Montaña de Aragua" }
  ];

  const mapContainer = document.getElementById("araguaMap");
  if (!mapContainer) return;

  // Límites completos de los 18 municipios del Estado Aragua (desde Barbacoas al sur hasta Choroní/Ocumare al norte y Las Tejerías al este)
  const araguaBounds = L.latLngBounds([9.35, -67.95], [10.60, -66.70]);

  const map = L.map("araguaMap", {
    center: FREE_CENTER,
    zoom: 15,
    minZoom: 8,
    maxZoom: 18,
    maxBounds: araguaBounds,
    maxBoundsViscosity: 0.75
  });

  // Capas de mapa estilo Google Maps (Calles + Comercios, Voyager y Satélite Híbrido con etiquetas)
  const detailedStreetsLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri · Hope Store Aragua"
    }
  ).addTo(map);

  const voyagerLayer = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    {
      subdomains: "abcd",
      maxZoom: 20,
      attribution: "&copy; OpenStreetMap &copy; CARTO · Hope Store Aragua"
    }
  );

  const satelliteHybridLayer = L.layerGroup([
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19, attribution: "Tiles &copy; Esri" }
    ),
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19 }
    )
  ]);

  // Capa interactiva de Centros Comerciales y Puntos Clave de Aragua directamente sobre el mapa
  const poiLayer = L.layerGroup().addTo(map);

  const POI_ICONS = {
    mall: "🛍️",
    health: "🏥",
    edu: "🎓",
    transit: "🚌",
    landmark: "⭐"
  };

  ARAGUA_LANDMARKS.forEach((place) => {
    if (place.free) return; // Galería Plaza y Colegio Rep. de México ya tienen sus pines verdes GP y RM
    const emoji = POI_ICONS[place.kind] || "📍";
    const marker = L.marker([place.lat, place.lng], {
      icon: L.divIcon({
        className: "poi-marker-wrap",
        html: `<div class="poi-pill" title="${place.name}"><span>${emoji}</span><em>${place.name.replace("C.C. ", "")}</em></div>`,
        iconSize: [140, 26],
        iconAnchor: [14, 13]
      })
    });

    marker.on("click", (ev) => {
      L.DomEvent.stopPropagation(ev);
      if (exactReferenceInput) exactReferenceInput.value = place.name;
      selectLocation(place.lat, place.lng, place.name, 16);
    });

    marker.addTo(poiLayer);
  });

  L.control
    .layers(
      {
        "🗺️ Mapa Detallado (Calles y POIs)": detailedStreetsLayer,
        "✨ Mapa Minimalista": voyagerLayer,
        "🛰️ Satélite + Etiquetas": satelliteHybridLayer
      },
      {
        "🛍️ Centros Comerciales y Puntos": poiLayer
      },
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
      eta = "Mismo día / encomienda (La Victoria / Villa de Cura / El Consejo)";
    } else if (roadKm <= 75.0) {
      costUsd = 8.0;
      eta = "Envío programado o MRW (Las Tejerías / Choroní / Ocumare / Colonia Tovar)";
    } else {
      costUsd = 9.5;
      eta = "Encomienda regional / MRW (Sur de Aragua: San Sebastián / San Casimiro / Camatagua / Barbacoas)";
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

  // Poblar selector rápido agrupado por Centros Comerciales + los 18 municipios de Aragua
  if (quickAraguaSelect) {
    const mallsOpts = ARAGUA_LANDMARKS.filter((l) => l.kind === "mall")
      .map((m, idx) => `<option value="mall:${idx}">${m.name} — ${m.zone}</option>`)
      .join("");

    const groups = [...new Set(ARAGUA_ZONES.map((z) => z.group))];
    const groupedHtml = groups
      .map((g) => {
        const opts = ARAGUA_ZONES.map((z, idx) => ({ z, idx }))
          .filter((x) => x.z.group === g)
          .map((x) => `<option value="zone:${x.idx}">${x.z.name}</option>`)
          .join("");
        return `<optgroup label="${g}">${opts}</optgroup>`;
      })
      .join("");

    quickAraguaSelect.innerHTML =
      `<option value="">— Elegir Centro Comercial o zona de los 18 municipios —</option>` +
      `<optgroup label="🛍️ Centros Comerciales de Aragua">${mallsOpts}</optgroup>` +
      groupedHtml;

    quickAraguaSelect.addEventListener("change", () => {
      const val = quickAraguaSelect.value;
      if (!val) return;
      const [type, rawIdx] = val.split(":");
      const idx = Number(rawIdx);
      if (type === "mall") {
        const malls = ARAGUA_LANDMARKS.filter((l) => l.kind === "mall");
        const m = malls[idx];
        if (m) {
          if (exactReferenceInput) exactReferenceInput.value = m.name;
          selectLocation(m.lat, m.lng, m.name, 16);
        }
      } else {
        const z = ARAGUA_ZONES[idx];
        if (z) selectLocation(z.lat, z.lng, z.name, z.free ? 16 : 13);
      }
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
      map.flyTo([10.06, -67.35], 9, { duration: 0.8 });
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
