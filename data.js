// =========================================================
// HOPE STORE — Catálogo Maestro (Proveedor: RoseLab) + BCV + Tracking
// =========================================================

const HOPE_DEFAULT_BCV = 939.76; // Respaldo automático de tasa oficial BCV (se sincroniza en vivo al cargar)
const HOPE_WHATSAPP = "584120000000"; // Reemplazar con el número real de Hope Store

const HOPE_DEFAULT_PRODUCTS = [
  {
    id: "rl-ardora",
    sku: "RL-LAB-01",
    name: "Brillo Labial Ardora",
    category: "Labios",
    supplierPrice: 3.65,
    roselabRef: 5.22,
    price: 5.50,
    stock: 11,
    tag: "Bestseller",
    description: "Gloss hidratante efecto espejo con aroma delicado y aplicador de precisión. No pegajoso.",
    image: "https://roselab.com.ve/images/thumbs/0036026_brillo-labial-ardora_450.png",
    swatch: "#d9899a"
  },
  {
    id: "rl-lovelle",
    sku: "RL-LAB-02",
    name: "Tinta para Labios & Mejillas Lovelle",
    category: "Labios",
    supplierPrice: 4.85,
    roselabRef: 6.96,
    price: 7.20,
    stock: 7,
    tag: "2 en 1",
    description: "Tinta refrescante e hidratante para labios y mejillas con efecto rubor natural de larga duración.",
    image: "https://www.roselab.com/images/thumbs/0035717_tinta-para-labios-mejillas-lovelle_260.jpeg",
    swatch: "#c75d73"
  },
  {
    id: "rl-freedom-matte",
    sku: "RL-FAC-01",
    name: "Corrector Mate Freedom Matte",
    category: "Facial",
    supplierPrice: 4.05,
    roselabRef: 5.80,
    price: 6.00,
    stock: 14,
    tag: "Larga duración",
    description: "Corrector de alta cobertura con acabado mate suave que no se cuartea en ojeras ni líneas finas.",
    image: "https://roselab.com/images/thumbs/0035923_corrector-mate-de-larga-duracion-freedom-matte_260.jpeg",
    swatch: "#e1b99a"
  },
  {
    id: "rl-peachy",
    sku: "RL-FAC-02",
    name: "Rubor en Polvo Peachy",
    category: "Facial",
    supplierPrice: 4.45,
    roselabRef: 6.38,
    price: 6.60,
    stock: 4,
    tag: "Últimas 4",
    description: "Aporta un color melocotón luminoso y construible que despierta el rostro al instante.",
    image: "https://roselab.com.ve/images/thumbs/0035229_rubor-en-polvo-peachy_450.jpeg",
    swatch: "#e79984"
  },
  {
    id: "rl-roselune",
    sku: "RL-FAC-03",
    name: "Paleta Iluminadora y Rubor Roselune 01",
    category: "Facial",
    supplierPrice: 9.75,
    roselabRef: 13.92,
    price: 14.50,
    stock: 3,
    tag: "Favorito",
    description: "Dúo de lujo con iluminador satinado y rubor aterciopelado de pigmentación profesional.",
    image: "https://roselab.com.ve/images/thumbs/0035957_paleta-iluminadora-y-rubor-roselune-01_450.png",
    swatch: "#d6a496"
  },
  {
    id: "rl-twilight",
    sku: "RL-FAC-04",
    name: "Base Líquida 101 Twilight",
    category: "Facial",
    supplierPrice: 3.60,
    roselabRef: 5.10,
    price: 5.50,
    stock: 9,
    tag: "Mate Luminoso",
    description: "Base mate luminosa adaptable a todo tipo de piel con cobertura modulable de media a alta.",
    image: "https://www.roselab.com/images/thumbs/0035472_base-liquida-101-twilight_260.jpeg",
    swatch: "#d8ae8d"
  },
  {
    id: "rl-mascara",
    sku: "RL-OJO-01",
    name: "Máscara Definidora de Pestañas",
    category: "Ojos y Cejas",
    supplierPrice: 6.50,
    roselabRef: 9.28,
    price: 9.50,
    stock: 8,
    tag: "Alta definición",
    description: "Cepillo peine de precisión que separa, alarga y define incluso las pestañas más cortas sin grumos.",
    image: "https://roselab.com.ve/images/thumbs/0034952_mascara-definidora-de-pestanas_260.jpeg",
    swatch: "#3a2e33"
  },
  {
    id: "rl-first-look",
    sku: "RL-OJO-02",
    name: "Premiere Sombra Dúo First Look 01",
    category: "Ojos y Cejas",
    supplierPrice: 7.70,
    roselabRef: 11.02,
    price: 11.50,
    stock: 5,
    tag: "Nuevo",
    description: "Dúo compacto de sombras mate y shimmer en tonos neutros versátiles para día y noche.",
    image: "https://www.roselab.com/images/thumbs/0036038_premiere-sombra-duo-first-look-01_260.jpeg",
    swatch: "#b7887d"
  },
  {
    id: "rl-brow-gel",
    sku: "RL-OJO-03",
    name: "Gel de Cejas Dark Brown",
    category: "Ojos y Cejas",
    supplierPrice: 4.85,
    roselabRef: 6.96,
    price: 7.20,
    stock: 6,
    tag: "Fijación 12h",
    description: "Gel con color que aporta volumen natural, cubre espacios y fija cada vello sin acartonar.",
    image: "https://www.roselab.com/images/thumbs/0035726_gel-de-cejas-dark-brown_260.png",
    swatch: "#65493f"
  },
  {
    id: "rl-brush-101",
    sku: "RL-HER-01",
    name: "Brocha 101 Multi-Powder Brush",
    category: "Herramientas",
    supplierPrice: 5.25,
    roselabRef: 7.54,
    price: 7.80,
    stock: 10,
    tag: "Cerdas suaves",
    description: "Brocha multiusos ultra suave ideal para sellar polvos sueltos, compactos y bronceador.",
    image: "https://roselab.com.ve/images/thumbs/0035382_101-multi-powder-brush-brocha-multiusos-para-polvos_260.jpeg",
    swatch: "#c79b72"
  },
  {
    id: "rl-brush-soap",
    sku: "RL-HER-02",
    name: "Jabón Limpiador de Brochas + Pad",
    category: "Herramientas",
    supplierPrice: 4.85,
    roselabRef: 6.96,
    price: 7.20,
    stock: 2,
    tag: "Stock crítico",
    description: "Con pad de silicona integrado para limpieza profunda de brochas y esponjas sin maltratarlas.",
    image: "https://www.roselab.com/images/thumbs/0035757_jabon-limpiador-de-brochas_260.jpeg",
    swatch: "#d9b4a8"
  },
  {
    id: "rl-purelift-oil",
    sku: "RL-SKI-01",
    name: "Aceite Limpiador Purelift",
    category: "Skincare",
    supplierPrice: 6.50,
    roselabRef: 9.28,
    price: 9.60,
    stock: 6,
    tag: "Doble limpieza",
    description: "Derrite maquillaje waterproof y protector solar dejando la piel suave y libre de residuos.",
    image: "https://www.roselab.com/images/thumbs/0035331_aceite-limpiador-purelift_260.jpeg",
    swatch: "#e5c592"
  },
  {
    id: "rl-premier-cream",
    sku: "RL-SKI-02",
    name: "Crema Antienvejecimiento Premier",
    category: "Skincare",
    supplierPrice: 9.35,
    roselabRef: 13.34,
    price: 13.90,
    stock: 4,
    tag: "Colágeno + Ác. Hialurónico",
    description: "Hidrata, reafirma y suaviza líneas de expresión con Vitamina E, Colágeno y Ácido Hialurónico.",
    image: "https://www.roselab.com/images/thumbs/0035541_crema-antienvejecimiento-premier_260.jpeg",
    swatch: "#dfb8b1"
  },
  {
    id: "rl-perfume-3am",
    sku: "RL-COR-01",
    name: "Perfume 3:00 AM Pulse Eau de Parfum",
    category: "Corporal",
    supplierPrice: 6.50,
    roselabRef: 9.28,
    price: 9.80,
    stock: 5,
    tag: "Edición chic",
    description: "Fragancia femenina envolvente con notas florales dulces y fondo cálido de larga fijación.",
    image: "https://www.roselab.com/images/thumbs/0036034_perfume-300-am-pulse-eau-de-parfum_260.png",
    swatch: "#b66886"
  }
];

// =========================================================
// Helpers compartidos (Inventario, Tasa BCV y Customer Journey)
// =========================================================
window.HopeStoreData = {
  getProducts() {
    const saved = localStorage.getItem("hope_products_v1");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (_) {}
    }
    localStorage.setItem("hope_products_v1", JSON.stringify(HOPE_DEFAULT_PRODUCTS));
    return HOPE_DEFAULT_PRODUCTS;
  },

  saveProducts(products) {
    localStorage.setItem("hope_products_v1", JSON.stringify(products));
  },

  getBcvRate() {
    const saved = parseFloat(localStorage.getItem("hope_bcv_rate"));
    return !isNaN(saved) && saved > 0 ? saved : HOPE_DEFAULT_BCV;
  },

  setBcvRate(rate, apiDate) {
    if (rate > 0) {
      localStorage.setItem("hope_bcv_rate", String(rate));
      if (apiDate) {
        localStorage.setItem("hope_bcv_date", apiDate);
      }
      localStorage.setItem("hope_bcv_updated", new Date().toLocaleString("es-VE"));
    }
  },

  getBcvDate() {
    return localStorage.getItem("hope_bcv_date") || "";
  },

  formatUSD(amount) {
    return `$${Number(amount).toFixed(2)}`;
  },

  formatBs(usdAmount, rate) {
    const r = rate || this.getBcvRate();
    const bs = Number(usdAmount) * r;
    return `Bs. ${bs.toLocaleString("es-VE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  },

  async fetchLiveBcvRate() {
    // 1. Fuente principal: DolarApi Venezuela (Tasa Oficial BCV — misma fuente oficial que Al Cambio)
    try {
      const res = await fetch("https://ve.dolarapi.com/v1/dolares/oficial", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const val = parseFloat(data.promedio || data.venta || data.compra);
        if (!isNaN(val) && val > 0) {
          let dateLabel = "";
          if (data.fechaActualizacion) {
            const dt = new Date(data.fechaActualizacion);
            if (!isNaN(dt.getTime())) {
              dateLabel = dt.toLocaleDateString("es-VE", { day: "2-digit", month: "short" });
            }
          }
          this.setBcvRate(val, dateLabel);
          return { rate: val, dateLabel, source: "BCV Oficial (en vivo)" };
        }
      }
    } catch (_) {}

    // 2. Respaldo automático: PyDolarVE monitor BCV
    try {
      const res2 = await fetch("https://pydolarve.org/api/v2/dollar?monitor=bcv", { cache: "no-store" });
      if (res2.ok) {
        const data2 = await res2.json();
        const val2 = parseFloat(data2.price || data2.monitors?.bcv?.price);
        if (!isNaN(val2) && val2 > 0) {
          this.setBcvRate(val2, "Hoy");
          return { rate: val2, dateLabel: "Hoy", source: "BCV Oficial (respaldo)" };
        }
      }
    } catch (_) {}

    return { rate: this.getBcvRate(), dateLabel: this.getBcvDate(), source: "BCV Oficial" };
  },

  // Tracking real del comportamiento del cliente (lo leerá el CRM en Fase 4)
  trackEvent(type, detail) {
    const events = this.getJourneyEvents();
    events.unshift({
      id: "ev-" + Date.now() + "-" + Math.floor(Math.random() * 999),
      type,
      detail,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem("hope_journey_events", JSON.stringify(events.slice(0, 80)));
  },

  getJourneyEvents() {
    try {
      return JSON.parse(localStorage.getItem("hope_journey_events") || "[]");
    } catch (_) {
      return [];
    }
  },

  whatsappNumber: HOPE_WHATSAPP
};
