// =========================================================
// HOPE STORE — Lógica Storefront v1 (Catálogo + BCV + Carrito + Tracking)
// =========================================================

(function () {
  const Data = window.HopeStoreData;
  let products = Data.getProducts();
  let bcvRate = Data.getBcvRate();
  let activeCategory = "Todos";
  let searchQuery = "";
  let cart = JSON.parse(localStorage.getItem("hope_cart_v1") || "[]");
  let selectedModalProduct = null;

  // Elementos DOM
  const bcvRateDisplay = document.getElementById("bcvRateDisplay");
  const footerBcvNote = document.getElementById("footerBcvNote");
  const drawerBcvLabel = document.getElementById("drawerBcvLabel");
  const editBcvBtn = document.getElementById("editBcvBtn");
  const syncBcvBtn = document.getElementById("syncBcvBtn");

  const searchInput = document.getElementById("searchInput");
  const categoryPills = document.getElementById("categoryPills");
  const productsGrid = document.getElementById("productsGrid");

  const openCartBtn = document.getElementById("openCartBtn");
  const mobileOpenCartBtn = document.getElementById("mobileOpenCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartCount = document.getElementById("cartCount");
  const mobileCartCount = document.getElementById("mobileCartCount");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const quickZoneSelect = document.getElementById("quickZoneSelect");
  const checkoutWaBtn = document.getElementById("checkoutWaBtn");

  const subtotalUsd = document.getElementById("subtotalUsd");
  const subtotalBs = document.getElementById("subtotalBs");
  const deliveryLabelRow = document.getElementById("deliveryLabelRow");
  const deliveryUsd = document.getElementById("deliveryUsd");
  const deliveryBs = document.getElementById("deliveryBs");
  const grandTotalUsd = document.getElementById("grandTotalUsd");
  const grandTotalBs = document.getElementById("grandTotalBs");

  const modalBackdrop = document.getElementById("productModalBackdrop");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalImgWrap = document.getElementById("modalImgWrap");
  const modalProductCat = document.getElementById("modalProductCat");
  const modalProductTitle = document.getElementById("modalProductTitle");
  const modalProductDesc = document.getElementById("modalProductDesc");
  const modalProductUsd = document.getElementById("modalProductUsd");
  const modalProductBs = document.getElementById("modalProductBs");
  const modalProductStock = document.getElementById("modalProductStock");
  const modalAddBtn = document.getElementById("modalAddBtn");

  // 1. Tasa BCV
  function updateBcvUI() {
    const formatted = bcvRate.toLocaleString("es-VE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    bcvRateDisplay.textContent = `Bs. ${formatted}`;
    footerBcvNote.textContent = `Tasa BCV activa: Bs. ${formatted}`;
    drawerBcvLabel.textContent = `Tasa BCV: Bs. ${formatted} / USD`;
    renderProducts();
    renderCart();
    window.dispatchEvent(new CustomEvent("hope:stateUpdated"));
  }

  async function syncBcv() {
    syncBcvBtn.textContent = "…";
    const result = await Data.fetchLiveBcvRate();
    bcvRate = result.rate;
    syncBcvBtn.textContent = "↻";
    updateBcvUI();
  }

  editBcvBtn.addEventListener("click", () => {
    const input = prompt("Ingresa la tasa oficial BCV del día (Bs. por 1 USD):", bcvRate.toFixed(2));
    if (!input) return;
    const parsed = parseFloat(input.replace(",", "."));
    if (!isNaN(parsed) && parsed > 0) {
      bcvRate = parsed;
      Data.setBcvRate(bcvRate);
      updateBcvUI();
    }
  });

  syncBcvBtn.addEventListener("click", syncBcv);

  // 2. Categorías
  function renderCategories() {
    const cats = ["Todos", ...new Set(products.map((p) => p.category))];
    categoryPills.innerHTML = cats
      .map(
        (cat) =>
          `<button type="button" class="cat-pill ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`
      )
      .join("");

    categoryPills.querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        Data.trackEvent("category_click", `Exploró categoría: ${activeCategory}`);
        renderCategories();
        renderProducts();
      });
    });
  }

  // 3. Productos
  function renderProducts() {
    const filtered = products.filter((p) => {
      const matchCat = activeCategory === "Todos" || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      productsGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#6d5b62;padding:30px 0;">No encontramos productos para "${searchQuery}". Prueba con labial, corrector, rubor o brocha.</p>`;
      return;
    }

    productsGrid.innerHTML = filtered
      .map((p) => {
        const lowClass = p.stock <= 4 ? "low" : "";
        return `
          <article class="product-card" data-id="${p.id}">
            <div class="product-media" data-open-modal="${p.id}">
              <span class="product-tag">${p.tag}</span>
              <span class="stock-chip ${lowClass}">${p.stock} disp.</span>
              <img
                src="${p.image}"
                alt="${p.name}"
                loading="lazy"
                onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'product-fallback',style:'background:linear-gradient(135deg,${p.swatch},#9e4761)',innerText:'${p.name}'}))"
              />
            </div>
            <div class="product-body">
              <span class="product-cat">${p.category}</span>
              <h3 class="product-title" data-open-modal="${p.id}">${p.name}</h3>
              <p class="product-desc">${p.description}</p>
              <div class="product-price-row">
                <div>
                  <span class="price-usd">${Data.formatUSD(p.price)}</span>
                  <span class="price-bs">${Data.formatBs(p.price, bcvRate)} BCV</span>
                </div>
              </div>
              <button type="button" class="btn-add-card" data-add="${p.id}">
                + Agregar a mi bolsa
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    productsGrid.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.add));
    });

    productsGrid.querySelectorAll("[data-open-modal]").forEach((el) => {
      el.addEventListener("click", () => openProductModal(el.dataset.openModal));
    });
  }

  // Búsqueda con debounce y tracking para el CRM
  let searchTimer = null;
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
    clearTimeout(searchTimer);
    if (searchQuery.trim().length >= 3) {
      searchTimer = setTimeout(() => {
        Data.trackEvent("search", `Buscó: "${searchQuery.trim()}"`);
      }, 650);
    }
  });

  // 4. Modal de producto
  function openProductModal(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;
    selectedModalProduct = p;
    Data.trackEvent("product_view", `Se detuvo a ver: ${p.name} (${Data.formatUSD(p.price)})`);

    modalImgWrap.innerHTML = `<img src="${p.image}" alt="${p.name}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'product-fallback',style:'background:linear-gradient(135deg,${p.swatch},#9e4761);min-height:220px',innerText:'${p.name}'}))" />`;
    modalProductCat.textContent = p.category;
    modalProductTitle.textContent = p.name;
    modalProductDesc.textContent = p.description;
    modalProductUsd.textContent = Data.formatUSD(p.price);
    modalProductBs.textContent = Data.formatBs(p.price, bcvRate);
    modalProductStock.textContent = `✓ ${p.stock} unidades disponibles en Maracay`;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    selectedModalProduct = null;
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalAddBtn.addEventListener("click", () => {
    if (selectedModalProduct) {
      addToCart(selectedModalProduct.id);
      closeModal();
    }
  });

  // 5. Carrito + Cotizador Sin Delivery / Con Delivery
  function saveCart() {
    localStorage.setItem("hope_cart_v1", JSON.stringify(cart));
  }

  function addToCart(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;
    const existing = cart.find((c) => c.id === productId);
    if (existing) {
      if (existing.qty < p.stock) existing.qty += 1;
    } else {
      cart.push({ id: p.id, qty: 1 });
    }
    Data.trackEvent("cart_add", `Eligió: ${p.name} (${Data.formatUSD(p.price)})`);
    saveCart();
    renderCart();
    openCart();
  }

  function updateQty(productId, delta) {
    const idx = cart.findIndex((c) => c.id === productId);
    if (idx === -1) return;
    const p = products.find((item) => item.id === productId);
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    } else if (p && cart[idx].qty > p.stock) {
      cart[idx].qty = p.stock;
    }
    saveCart();
    renderCart();
  }

  function getDeliveryQuote() {
    const mode = document.querySelector('input[name="deliveryMode"]:checked')?.value || "pickup";
    if (mode === "pickup" || cart.length === 0) {
      return {
        mode: "pickup",
        cost: 0,
        label: "Sin Delivery (Galería Plaza ↔ Col. Rep. México)"
      };
    }
    if (window.HopeMapQuote && window.HopeMapQuote.mode === "delivery") {
      return window.HopeMapQuote;
    }
    const opt = quickZoneSelect.options[quickZoneSelect.selectedIndex];
    return {
      mode: "delivery",
      cost: parseFloat(quickZoneSelect.value) || 2,
      label: `Delivery: ${opt.dataset.zone}`
    };
  }

  function renderCart() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    cartCount.textContent = totalQty;
    if (mobileCartCount) {
      mobileCartCount.textContent = totalQty;
      mobileCartCount.style.display = totalQty > 0 ? "inline-grid" : "none";
    }

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<div class="empty-cart">Tu bolsa está vacía ✨<br/>Agrega tus productos favoritos para cotizar en USD y Bolívares (BCV).</div>`;
    } else {
      cartItemsContainer.innerHTML = cart
        .map((item) => {
          const p = products.find((prod) => prod.id === item.id);
          if (!p) return "";
          const lineUsd = p.price * item.qty;
          return `
            <div class="cart-item">
              <div class="cart-item-info">
                <strong>${p.name}</strong>
                <span>${Data.formatUSD(lineUsd)} · ${Data.formatBs(lineUsd, bcvRate)}</span>
              </div>
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-dec="${p.id}">−</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" data-inc="${p.id}">+</button>
              </div>
            </div>
          `;
        })
        .join("");

      cartItemsContainer.querySelectorAll("[data-dec]").forEach((b) =>
        b.addEventListener("click", () => updateQty(b.dataset.dec, -1))
      );
      cartItemsContainer.querySelectorAll("[data-inc]").forEach((b) =>
        b.addEventListener("click", () => updateQty(b.dataset.inc, 1))
      );
    }

    const sub = cart.reduce((acc, item) => {
      const p = products.find((prod) => prod.id === item.id);
      return acc + (p ? p.price * item.qty : 0);
    }, 0);

    const quote = getDeliveryQuote();
    const grand = sub + quote.cost;

    subtotalUsd.textContent = Data.formatUSD(sub);
    subtotalBs.textContent = Data.formatBs(sub, bcvRate);
    deliveryLabelRow.textContent = quote.label;
    deliveryUsd.textContent = Data.formatUSD(quote.cost);
    deliveryBs.textContent = Data.formatBs(quote.cost, bcvRate);
    grandTotalUsd.textContent = Data.formatUSD(grand);
    grandTotalBs.textContent = Data.formatBs(grand, bcvRate);
    window.dispatchEvent(new CustomEvent("hope:stateUpdated"));
  }

  function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartBackdrop.hidden = false;
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.hidden = true;
  }

  openCartBtn.addEventListener("click", openCart);
  if (mobileOpenCartBtn) mobileOpenCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  // Resaltar pestaña activa en la barra inferior móvil
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-item[data-mob-nav]");
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileNavLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  document.querySelectorAll('input[name="deliveryMode"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const q = getDeliveryQuote();
      Data.trackEvent("quote_delivery", `Cotizó: ${q.label} (${Data.formatUSD(q.cost)})`);
      renderCart();
    });
  });

  quickZoneSelect.addEventListener("change", () => {
    window.HopeMapQuote = null;
    document.querySelector('input[name="deliveryMode"][value="delivery"]').checked = true;
    const q = getDeliveryQuote();
    Data.trackEvent("quote_delivery", `Cotizó: ${q.label} (${Data.formatUSD(q.cost)})`);
    renderCart();
  });

  window.addEventListener("hope:mapQuoteApplied", (e) => {
    const quote = e.detail;
    const radioVal = quote.mode === "pickup" ? "pickup" : "delivery";
    const radio = document.querySelector(`input[name="deliveryMode"][value="${radioVal}"]`);
    if (radio) radio.checked = true;
    renderCart();
    openCart();
  });

  checkoutWaBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Agrega al menos un producto para cotizar tu pedido.");
      return;
    }
    const sub = cart.reduce((acc, item) => {
      const p = products.find((prod) => prod.id === item.id);
      return acc + (p ? p.price * item.qty : 0);
    }, 0);
    const quote = getDeliveryQuote();
    const grand = sub + quote.cost;

    const lines = cart.map((item) => {
      const p = products.find((prod) => prod.id === item.id);
      return `• ${item.qty}x ${p.name} (${Data.formatUSD(p.price * item.qty)})`;
    });

    const msg = [
      "Hola Hope Store ✨ Quiero confirmar este pedido:",
      "",
      ...lines,
      "",
      `Entrega: ${quote.label} (${Data.formatUSD(quote.cost)})`,
      quote.mapsUrl ? `Google Maps: ${quote.mapsUrl}` : null,
      `Total USD: ${Data.formatUSD(grand)}`,
      `Total Bs (BCV ${bcvRate.toFixed(2)}): ${Data.formatBs(grand, bcvRate)}`
    ]
      .filter(Boolean)
      .join("\n");

    Data.trackEvent("checkout_whatsapp", `Confirmó cotización por ${Data.formatUSD(grand)} (${quote.label})`);
    window.open(`https://wa.me/${Data.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // Inicialización
  renderCategories();
  updateBcvUI();
  syncBcv();
})();
