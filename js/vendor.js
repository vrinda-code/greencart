/* ===========================================================
   GreenCart — vendor profile page logic
   Reads the vendor name from the ?v= query parameter.
   =========================================================== */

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

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function renderVendor() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("v");
  const vendor = name ? VENDORS[name] : null;
  const target = document.getElementById("vendor-content");

  if (!vendor) {
    target.appendChild(document.getElementById("vendor-not-found-tpl").content.cloneNode(true));
    return;
  }

  const products = getVendorProducts(name);

  target.innerHTML = `
    <header class="vendor-hero">
      <div class="wrap">
        <div class="vendor-avatar">${initials(name)}</div>
        <div>
          <h1>${name}</h1>
          <p class="location">${vendor.location}</p>
          <div class="badge-row">
            ${vendor.badges
              .map(
                (b) =>
                  `<span class="badge">${icon("badge")}${b}</span>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </header>

    <div class="wrap">
      <div class="vendor-about">
        <h3 style="margin-bottom:10px;">${vendor.tagline}</h3>
        <p>${vendor.about}</p>
      </div>
    </div>

    <section class="section section-tight">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="kicker">From this vendor</span>
            <h2>${products.length} listing${products.length === 1 ? "" : "s"}</h2>
          </div>
          <a href="index.html" class="btn btn-outline">Back to full catalog</a>
        </div>
        <div class="grid">
          ${products.map(productCard).join("")}
        </div>
      </div>
    </section>
  `;

  target.querySelectorAll("[data-add]").forEach((btn) => {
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
    .map((n) => `<li><a href="vendor.html?v=${encodeURIComponent(n)}">${n}</a></li>`)
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderVendor();
  renderFooterVendors();
});
