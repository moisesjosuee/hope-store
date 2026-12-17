// =========================================================
// HOPE STORE CRM — Bandeja Omnicanal + Stock RoseLab + Comportamiento
// =========================================================

(function () {
  const Data = window.HopeStoreData;
  let products = Data.getProducts();
  let bcvRate = Data.getBcvRate();
  let activeChannel = "all";
  let searchFilter = "";

  // Conversaciones omnicanal realistas (WhatsApp, Instagram y Facebook) + Lead en vivo de la web
  const DEFAULT_CONVERSATIONS = [
    {
      id: "lead-live",
      name: "Visitante Web Actual (En Vivo)",
      handle: "Sesión de tu navegador",
      channel: "whatsapp",
      stage: "Navegando en tiempo real",
      unread: 1,
      zone: "Detectando en tienda...",
      firstSearch: "Sin búsquedas aún",
      searches: [],
      stoppedAt: [],
      decision: "Aún en exploración",
      messages: [
        {
          dir: "in",
          text: "👋 Este lead refleja EN VIVO lo que buscas, abres y agregas al carrito en index.html.",
          time: "Ahora"
        }
      ]
    },
    {
      id: "lead-wa-1",
      name: "Valentina Rojas",
      handle: "+58 412-4589012",
      channel: "whatsapp",
      stage: "Listo para pagar",
      unread: 2,
      zone: "Las Delicias (C.C. Las Américas · Delivery $2.00)",
      firstSearch: "brillo labial",
      searches: ["brillo labial", "rubor peachy", "corrector matte"],
      stoppedAt: ["Brillo Labial Ardora ($5.50)", "Rubor en Polvo Peachy ($6.60)"],
      decision: "Brillo Labial Ardora + Rubor Peachy · Total $14.10 con delivery a C.C. Las Américas",
      messages: [
        { dir: "in", text: "Hola! Tienen disponible el Brillo Labial Ardora y el Rubor Peachy?", time: "10:14 a.m." },
        { dir: "out", text: "Hola Valentina ✨ ¡Sí! Ambos disponibles en Maracay. ¿Retiras gratis en Galería Plaza o prefieres delivery?", time: "10:15 a.m." },
        { dir: "in", text: "Delivery al C.C. Las Américas en Las Delicias porfa, pago por Pago Móvil al BCV", time: "10:17 a.m." }
      ]
    },
    {
      id: "lead-ig-1",
      name: "Camila Mendoza",
      handle: "@camilam.beauty",
      channel: "instagram",
      stage: "Cotizando",
      unread: 1,
      zone: "Zona Gratuita (Colegio República de México · $0.00)",
      firstSearch: "paleta roselune",
      searches: ["paleta roselune", "brocha polvos"],
      stoppedAt: ["Paleta Iluminadora y Rubor Roselune 01 ($14.50)", "Brocha 101 Multi-Powder ($7.80)"],
      decision: "Paleta Roselune 01 ($14.50) · Retiro gratis en Colegio República de México",
      messages: [
        { dir: "in", text: "Hola chicas! Vi la paleta Roselune 01 😍 cuánto sale en bolívares hoy?", time: "11:02 a.m." },
        { dir: "in", text: "Y si paso por el Colegio República de México no cobran delivery cierto?", time: "11:03 a.m." }
      ]
    },
    {
      id: "lead-fb-1",
      name: "Mariana Castillo",
      handle: "Facebook Messenger · Turmero",
      channel: "facebook",
      stage: "Nuevo",
      unread: 1,
      zone: "Turmero (C.C. Mariño Plaza · Delivery $3.50)",
      firstSearch: "base liquida",
      searches: ["base liquida", "corrector freedom", "aceite purelift"],
      stoppedAt: ["Base Líquida 101 Twilight ($5.50)", "Corrector Mate Freedom Matte ($6.00)"],
      decision: "Evaluando combo Base Twilight + Corrector Freedom Matte ($11.50 + $3.50 delivery Turmero)",
      messages: [
        { dir: "in", text: "Buenas tardes! Hacen entregas hasta Turmero? Me interesa la base 101 Twilight y el corrector matte.", time: "1:20 p.m." }
      ]
    },
    {
      id: "lead-wa-2",
      name: "Sofía Herrera",
      handle: "+58 424-3912204",
      channel: "whatsapp",
      stage: "Cerrado ✓",
      unread: 0,
      zone: "Zona Gratuita (C.C. Galería Plaza · $0.00)",
      firstSearch: "jabon brochas",
      searches: ["jabon brochas", "tinta lovelle"],
      stoppedAt: ["Jabón Limpiador de Brochas + Pad ($7.20)", "Tinta Lovelle ($7.20)"],
      decision: "Compró Jabón de Brochas + Tinta Lovelle ($14.40) · Entregado en Galería Plaza",
      messages: [
        { dir: "in", text: "Ya hice el Pago Móvil por los dos productos, paso por Galería Plaza a las 3pm!", time: "2:40 p.m." },
        { dir: "out", text: "Confirmado Sofía 💖 Te esperamos en la entrada principal de Galería Plaza.", time: "2:42 p.m." }
      ]
    },
    {
      id: "lead-ig-2",
      name: "Andrea Pérez",
      handle: "@andreaperez_vzla",
      channel: "instagram",
      stage: "Cotizando",
      unread: 0,
      zone: "Palo Negro (Parque Los Aviadores · Delivery $3.50)",
      firstSearch: "perfume 3am",
      searches: ["perfume 3am", "crema premier", "mascara pestanas"],
      stoppedAt: ["Perfume 3:00 AM Pulse ($9.80)", "Máscara Definidora de Pestañas ($9.50)"],
      decision: "Perfume 3:00 AM Pulse ($9.80) · Cotizando entrega en Parque Los Aviadores",
      messages: [
        { dir: "in", text: "Hola! El perfume 3:00 AM Pulse es dulce? Llegan hasta Parque Los Aviadores?", time: "3:12 p.m." },
        { dir: "out", text: "Sí Andrea ✨ Es floral dulce súper duradero. Hasta Los Aviadores el delivery es $3.50.", time: "3:15 p.m." }
      ]
    }
  ];

  let conversations = JSON.parse(localStorage.getItem("hope_crm_convs_v1") || "null") || DEFAULT_CONVERSATIONS;
  let activeConvId = conversations[0].id;

  // Sincronizar el Lead en Vivo con eventos reales de index.html
  function hydrateLiveLead() {
    const events = Data.getJourneyEvents();
    const cart = JSON.parse(localStorage.getItem("hope_cart_v1") || "[]");
    const liveLead = conversations.find((c) => c.id === "lead-live");
    if (!liveLead) return;

    const searches = events
      .filter((e) => e.type === "search")
      .map((e) => e.detail.replace('Buscó: "', "").replace('"', ""))
      .reverse();

    const views = events
      .filter((e) => e.type === "product_view" || e.type === "category_click")
      .map((e) => e.detail)
      .slice(0, 5);

    const quoteEv = events.find((e) => e.type === "quote_delivery");
    const checkoutEv = events.find((e) => e.type === "checkout_whatsapp");

    liveLead.firstSearch = searches[0] || "Aún sin búsquedas (prueba buscar en la tienda)";
    liveLead.searches = [...new Set(searches)];
    liveLead.stoppedAt = views.length ? views : ["Abre algún producto en index.html para verlo aquí"];
    liveLead.zone = quoteEv ? quoteEv.detail : "Sin cotizar delivery todavía";

    if (checkoutEv) {
      liveLead.decision = checkoutEv.detail;
      liveLead.stage = "Confirmó por WhatsApp";
    } else if (cart.length > 0) {
      const names = cart.map((item) => {
        const p = products.find((x) => x.id === item.id);
        return p ? `${item.qty}x ${p.name}` : item.id;
      });
      liveLead.decision = `En bolsa: ${names.join(", ")}`;
      liveLead.stage = "Con productos en bolsa";
    } else {
      liveLead.decision = "Explorando catálogo";
    }
  }

  function saveConversations() {
    localStorage.setItem("hope_crm_convs_v1", JSON.stringify(conversations));
  }

  // Navegación entre las 3 vistas del CRM
  const navBtns = document.querySelectorAll(".crm-nav-btn");
  const views = document.querySelectorAll(".crm-view");
  const viewTitle = document.getElementById("viewTitle");
  const viewSubtitle = document.getElementById("viewSubtitle");

  const VIEW_META = {
    inbox: [
      "Bandeja Omnicanal Unificada",
      "Filtra y responde mensajes de WhatsApp, Instagram y Facebook con el recorrido exacto de cada clienta."
    ],
    inventory: [
      "Stock & Rentabilidad del Proveedor (RoseLab)",
      "Controla existencias en tiempo real, precio proveedor vs precio venta y ganancia neta en USD y Bs. BCV."
    ],
    analytics: [
      "Comportamiento del Cliente & Búsquedas en Vivo",
      "Descubre qué buscan primero, dónde se detienen y qué terminan decidiendo comprar."
    ]
  };

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.view;
      navBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      views.forEach((v) => v.classList.toggle("active", v.id === `view-${target}`));
      viewTitle.textContent = VIEW_META[target][0];
      viewSubtitle.textContent = VIEW_META[target][1];
      if (target === "analytics") renderAnalytics();
      if (target === "inventory") renderInventory();
    });
  });

  // KPIs y BCV
  function updateHeaderMetrics() {
    const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);
    const potentialProfit = products.reduce((sum, p) => sum + (p.price - p.supplierPrice) * p.stock, 0);
    const lowCount = products.filter((p) => p.stock <= 4).length;
    const unreadTotal = conversations.reduce((sum, c) => sum + (c.unread || 0), 0);
    const liveEvents = Data.getJourneyEvents().length;

    document.getElementById("kpiLeads").textContent = conversations.length;
    document.getElementById("kpiStockUnits").textContent = totalUnits;
    document.getElementById("kpiPotentialProfit").textContent = Data.formatUSD(potentialProfit);
    document.getElementById("lowStockBadge").textContent = lowCount;
    document.getElementById("totalUnreadBadge").textContent = unreadTotal;
    document.getElementById("liveEventsBadge").textContent = liveEvents;

    document.getElementById("crmBcvValue").textContent = `Bs. ${bcvRate.toLocaleString("es-VE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
    const d = Data.getBcvDate();
    document.getElementById("crmBcvDate").textContent = d ? `Oficial BCV · ${d}` : "Sincronizada en vivo";
  }

  // BANDEJA OMNICANAL
  function renderChannelCounts() {
    document.getElementById("count-all").textContent = conversations.length;
    document.getElementById("count-whatsapp").textContent = conversations.filter((c) => c.channel === "whatsapp").length;
    document.getElementById("count-instagram").textContent = conversations.filter((c) => c.channel === "instagram").length;
    document.getElementById("count-facebook").textContent = conversations.filter((c) => c.channel === "facebook").length;
  }

  function renderConversations() {
    hydrateLiveLead();
    renderChannelCounts();

    const listEl = document.getElementById("conversationsList");
    const filtered = conversations.filter((c) => {
      const matchCh = activeChannel === "all" || c.channel === activeChannel;
      const q = searchFilter.trim().toLowerCase();
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.zone.toLowerCase().includes(q) ||
        c.decision.toLowerCase().includes(q) ||
        c.firstSearch.toLowerCase().includes(q);
      return matchCh && matchQ;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding:24px;text-align:center;color:#6f5d64;font-size:.85rem;">No hay conversaciones en este canal con ese filtro.</div>`;
      return;
    }

    if (!filtered.some((c) => c.id === activeConvId)) {
      activeConvId = filtered[0].id;
    }

    listEl.innerHTML = filtered
      .map((c) => {
        const lastMsg = c.messages[c.messages.length - 1]?.text || "";
        return `
          <div class="conv-card ${c.id === activeConvId ? "active" : ""}" data-cid="${c.id}">
            <div class="conv-top">
              <span class="conv-name">${c.name}</span>
              <span class="channel-pill ${c.channel}">${c.channel}</span>
            </div>
            <p class="conv-preview">${lastMsg}</p>
            <div class="conv-meta">
              <span class="stage-tag">${c.stage}</span>
              <span>${c.unread ? `● ${c.unread} nuevo` : "Leído"}</span>
            </div>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll(".conv-card").forEach((card) => {
      card.addEventListener("click", () => {
        activeConvId = card.dataset.cid;
        const found = conversations.find((x) => x.id === activeConvId);
        if (found) found.unread = 0;
        saveConversations();
        renderConversations();
        renderActiveChat();
        updateHeaderMetrics();
      });
    });

    renderActiveChat();
  }

  function renderActiveChat() {
    const conv = conversations.find((c) => c.id === activeConvId);
    if (!conv) return;

    document.getElementById("chatHeader").innerHTML = `
      <div>
        <h3>${conv.name}</h3>
        <span>${conv.handle} · Canal: <strong>${conv.channel.toUpperCase()}</strong></span>
      </div>
      <span class="channel-pill ${conv.channel}">${conv.stage}</span>
    `;

    const msgBox = document.getElementById("chatMessages");
    msgBox.innerHTML = conv.messages
      .map(
        (m) => `
        <div class="msg-bubble ${m.dir}">
          ${m.text}
          <span class="msg-time">${m.time}</span>
        </div>
      `
      )
      .join("");
    msgBox.scrollTop = msgBox.scrollHeight;

    // Panel derecho: Recorrido completo del cliente
    const searchesHtml = conv.searches.length
      ? conv.searches.map((s) => `<span class="mini-chip">🔍 ${s}</span>`).join("")
      : `<span class="mini-chip">Sin búsquedas registradas</span>`;

    const stoppedHtml = conv.stoppedAt.length
      ? conv.stoppedAt.map((s) => `<div class="intel-row">• ${s}</div>`).join("")
      : `<div class="intel-row">Sin productos abiertos todavía</div>`;

    document.getElementById("customerIntel").innerHTML = `
      <div class="intel-block">
        <h4>📍 Ubicación &amp; Delivery</h4>
        <div class="intel-row"><strong>${conv.zone}</strong></div>
      </div>

      <div class="intel-block">
        <h4>🥇 Qué buscó de primero</h4>
        <div class="intel-row"><strong>"${conv.firstSearch}"</strong></div>
        <h4 style="margin-top:10px;">Todas sus búsquedas</h4>
        <div class="chip-list">${searchesHtml}</div>
      </div>

      <div class="intel-block">
        <h4>👀 Dónde se paró a ver</h4>
        ${stoppedHtml}
      </div>

      <div class="intel-block">
        <h4>💖 En qué se decidió</h4>
        <div class="decision-box">
          <strong>${conv.decision}</strong>
        </div>
      </div>
    `;
  }

  // Filtros de canal
  document.querySelectorAll(".channel-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeChannel = tab.dataset.channel;
      document.querySelectorAll(".channel-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderConversations();
    });
  });

  document.getElementById("inboxSearch").addEventListener("input", (e) => {
    searchFilter = e.target.value;
    renderConversations();
  });

  // Enviar mensaje en el chat del CRM
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  function sendReply(text) {
    const conv = conversations.find((c) => c.id === activeConvId);
    if (!conv || !text.trim()) return;
    conv.messages.push({
      dir: "out",
      text: text.trim(),
      time: new Date().toLocaleTimeString("es-VE", { hour: "2-digit", minute: "2-digit" })
    });
    conv.unread = 0;
    saveConversations();
    renderConversations();
    updateHeaderMetrics();
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendReply(chatInput.value);
    chatInput.value = "";
  });

  document.querySelectorAll(".qr-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.qr;
      if (k === "free") {
        sendReply("✨ Recuerda que tenemos entrega GRATIS en todo el corredor desde C.C. Galería Plaza hasta el Colegio República de México.");
      } else if (k === "bcv") {
        sendReply(`💱 La tasa oficial BCV de hoy es Bs. ${bcvRate.toFixed(2)} por USD. Aceptamos Pago Móvil y Divisas.`);
      } else if (k === "stock") {
        sendReply("✅ ¡Sí lo tenemos disponible en stock en Maracay para entrega hoy mismo! ¿Deseas retirarlo o cotizamos delivery?");
      }
    });
  });

  // VISTA 2: INVENTARIO Y PROVEEDOR ROSELAB
  function renderInventory() {
    products = Data.getProducts();
    const tbody = document.getElementById("inventoryTableBody");

    tbody.innerHTML = products
      .map((p) => {
        const profit = p.price - p.supplierPrice;
        const marginPct = ((profit / p.price) * 100).toFixed(0);
        let stClass = "ok";
        let stLabel = "Óptimo";
        if (p.stock <= 3) {
          stClass = "critical";
          stLabel = "Crítico — Reponer";
        } else if (p.stock <= 5) {
          stClass = "low";
          stLabel = "Stock Bajo";
        }

        return `
          <tr>
            <td><strong>${p.name}</strong><br/><small style="color:#6f5d64">${p.sku}</small></td>
            <td>${p.category}</td>
            <td>
              <div class="stock-stepper">
                <button type="button" class="step-btn" data-st="-1" data-pid="${p.id}">−</button>
                <strong>${p.stock}</strong>
                <button type="button" class="step-btn" data-st="1" data-pid="${p.id}">+</button>
              </div>
            </td>
            <td>${Data.formatUSD(p.supplierPrice)}<br/><small>${Data.formatBs(p.supplierPrice, bcvRate)}</small></td>
            <td>${Data.formatUSD(p.roselabRef)}</td>
            <td><strong>${Data.formatUSD(p.price)}</strong><br/><small>${Data.formatBs(p.price, bcvRate)}</small></td>
            <td style="color:#166534;font-weight:700;">+${Data.formatUSD(profit)} (${marginPct}%)</td>
            <td><span class="status-badge ${stClass}">${stLabel}</span></td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = Number(btn.dataset.st);
        const target = products.find((x) => x.id === btn.dataset.pid);
        if (!target) return;
        target.stock = Math.max(0, target.stock + delta);
        Data.saveProducts(products);
        renderInventory();
        updateHeaderMetrics();
      });
    });
  }

  document.getElementById("restockOrderBtn").addEventListener("click", () => {
    const lowItems = products.filter((p) => p.stock <= 5);
    if (!lowItems.length) {
      alert("¡Todo tu inventario tiene stock saludable (>5 unidades)!");
      return;
    }
    const summary = lowItems
      .map((p) => `• ${p.name} (Quedan ${p.stock} — Costo unitario: ${Data.formatUSD(p.supplierPrice)})`)
      .join("\n");
    alert(`📋 Pedido sugerido al proveedor RoseLab:\n\n${summary}`);
  });

  // VISTA 3: ANALYTICS & COMPORTAMIENTO EN VIVO
  function renderAnalytics() {
    hydrateLiveLead();
    const events = Data.getJourneyEvents();

    // Contar búsquedas (reales + leads)
    const searchCounts = {};
    conversations.forEach((c) => {
      c.searches.forEach((s) => {
        const key = s.toLowerCase();
        searchCounts[key] = (searchCounts[key] || 0) + 1;
      });
    });

    const sortedSearches = Object.entries(searchCounts).sort((a, b) => b[1] - a[1]);
    document.getElementById("topSearchesBox").innerHTML = sortedSearches.length
      ? sortedSearches
          .map(
            ([term, count], i) => `
          <div class="rank-item">
            <span><strong>#${i + 1}</strong> "${term}"</span>
            <strong>${count} búsqueda(s)</strong>
          </div>`
          )
          .join("")
      : `<p style="color:#6f5d64;font-size:.85rem;">Aún no hay búsquedas registradas.</p>`;

    // Productos donde más se detuvieron
    const viewCounts = {};
    conversations.forEach((c) => {
      c.stoppedAt.forEach((item) => {
        if (item.includes("index.html")) return;
        viewCounts[item] = (viewCounts[item] || 0) + 1;
      });
    });
    const sortedViews = Object.entries(viewCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    document.getElementById("topViewedBox").innerHTML = sortedViews
      .map(
        ([label, count]) => `
        <div class="rank-item">
          <span>${label}</span>
          <strong>${count} vista(s)</strong>
        </div>`
      )
      .join("");

    // Feed real de eventos de localStorage
    const feedEl = document.getElementById("liveEventsFeed");
    if (!events.length) {
      feedEl.innerHTML = `<p style="color:#6f5d64;font-size:.86rem;">Aún no hay eventos en tu sesión. Abre <strong>index.html</strong>, busca un labial, abre un producto o cotiza en el mapa, y vuelve aquí para verlo en vivo.</p>`;
    } else {
      feedEl.innerHTML = events
        .map(
          (ev) => `
          <div class="feed-row">
            <div>
              <span class="feed-type">${ev.type}</span>
              <span style="margin-left:8px;">${ev.detail}</span>
            </div>
            <small style="color:#6f5d64;">${new Date(ev.timestamp).toLocaleTimeString("es-VE")}</small>
          </div>`
        )
        .join("");
    }
  }

  document.getElementById("refreshLiveBtn").addEventListener("click", () => {
    renderAnalytics();
    renderConversations();
    updateHeaderMetrics();
  });

  // Inicializar todo + sincronizar BCV en vivo
  async function init() {
    renderConversations();
    renderInventory();
    renderAnalytics();
    updateHeaderMetrics();

    const live = await Data.fetchLiveBcvRate();
    bcvRate = live.rate;
    updateHeaderMetrics();
    renderInventory();
  }

  init();
})();
