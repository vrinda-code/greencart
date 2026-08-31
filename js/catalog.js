/* ===========================================================
   GreenCart — catalog page logic
   =========================================================== */

const state = {
  query: "",
  category: "All",
};

function renderChips() {
  const row = document.getElementById("category-chips");
  const cats = ["All", ...CATEGORIES];
  row.innerHTML = cats
    .map(
      (c) =>
        `<button class="chip${c === state.category ? " active" : ""}" data-category="${c}">${c}</button>`
    )
    .join("");
  row.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      renderChips();
      renderGrid();
    });
  });
}

function productCard(p) {
  return `
    <article class="product-card">
      <div class="product-media" style="background:${mediaColor(p.category)}">
        <span class="product-tag">${p.category}</span>
        <div style="color:${mediaIconColor(p.category)}">${icon(p.icon)}</div>
      </div>
      <div class="product-body">
        <span class="product-vendor">${p.vendor}</span>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          <span class="product-price">${formatPrice(p.price)} <span>/ item</span></span>
          <button class="btn btn-primary btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}

function mediaColor(category) {
  const map = {
    Produce: "#E4EFE2",
    Home: "#EAF1EE",
    "Personal Care": "#EEF2E9",
    Crafts: "#F1EEE6",
  };
  return map[category] || "var(--card)";
}
function mediaIconColor(category) {
  const map = {
    Produce: "#4C8A5A",
    Home: "#3E6B62",
    "Personal Care": "#5E9282",
    Crafts: "#96552F",
  };
  return map[category] || "var(--slate)";
}

function renderGrid() {
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("empty-state");
  const count = document.getElementById("result-count");

  const q = state.query.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = state.category === "All" || p.category === state.category;
    const matchesQuery =
      !q || p.name.toLowerCase().includes(q) || p.vendor.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  count.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
  } else {
    empty.hidden = true;
    grid.innerHTML = filtered.map(productCard).join("");
  }

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.add);
      addToCart(product.id, 1);
      showToast(`Added ${product.name} to your cart`);
    });
  });
}

function renderFooterVendors() {
  const list = document.getElementById("footer-vendor-links");
  if (!list) return;
  list.innerHTML = Object.keys(VENDORS)
    .slice(0, 4)
    .map((name) => `<li><a href="vendor.html?v=${encodeURIComponent(name)}">${name}</a></li>`)
    .join("");
}

function renderHeroStats() {
  const vendorsEl = document.getElementById("stat-vendors");
  const productsEl = document.getElementById("stat-products");
  if (vendorsEl) vendorsEl.textContent = Object.keys(VENDORS).length;
  if (productsEl) productsEl.textContent = PRODUCTS.length;
}

document.addEventListener("DOMContentLoaded", () => {
  renderChips();
  renderGrid();
  renderFooterVendors();
  renderHeroStats();

  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderGrid();
  });
});
