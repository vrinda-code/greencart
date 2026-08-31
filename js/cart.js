/* ===========================================================
   GreenCart — cart page logic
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

function cartLine(product, qty) {
  const lineTotal = product.price * qty;
  return `
    <div class="cart-item" data-line="${product.id}">
      <div class="cart-thumb" style="background:${mediaColor(product.category)};color:${mediaIconColor(product.category)}">
        ${icon(product.icon)}
      </div>
      <div class="cart-info">
        <h3>${product.name}</h3>
        <span>${product.vendor} · ${formatPrice(product.price)} each</span>
        <div><button class="remove-btn" data-remove="${product.id}">Remove</button></div>
      </div>
      <div class="qty-control" role="group" aria-label="Quantity for ${product.name}">
        <button data-decrease="${product.id}" aria-label="Decrease quantity">−</button>
        <span>${qty}</span>
        <button data-increase="${product.id}" aria-label="Increase quantity">+</button>
      </div>
      <div class="cart-line-total">${formatPrice(lineTotal)}</div>
    </div>`;
}

function renderCart() {
  const wrap = document.getElementById("cart-wrap");
  const cart = readCart();
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);

  if (entries.length === 0) {
    wrap.innerHTML = `
      <div class="cart-empty">
        <span class="seed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2l2.6 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6"/></svg></span>
        <h2>Your cart is empty</h2>
        <p>Browse the catalog and add a few products from local vendors to see them here.</p>
        <a href="index.html" class="btn btn-primary">Browse the catalog</a>
      </div>`;
    return;
  }

  const lines = entries
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter(Boolean);

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const deliveryEstimate = subtotal > 0 ? 49 : 0;
  const total = subtotal + deliveryEstimate;

  wrap.innerHTML = `
    <div class="cart-layout">
      <div class="cart-list">
        ${lines.map((l) => cartLine(l.product, l.qty)).join("")}
      </div>
      <aside class="cart-panel">
        <h3>Order summary</h3>
        <div class="summary-row"><span>Items (${itemCount})</span><span>${formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Estimated delivery</span><span>${formatPrice(deliveryEstimate)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
        <button class="btn btn-primary btn-block" style="margin-top:18px;" disabled>Proceed to checkout</button>
        <p class="summary-note">Checkout is a placeholder in this student prototype — plug in a payment gateway here when GreenCart moves beyond the classroom.</p>
      </aside>
    </div>`;

  wrap.querySelectorAll("[data-increase]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.increase;
      setCartQty(id, (readCart()[id] || 0) + 1);
      renderCart();
    })
  );
  wrap.querySelectorAll("[data-decrease]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.decrease;
      setCartQty(id, (readCart()[id] || 0) - 1);
      renderCart();
    })
  );
  wrap.querySelectorAll("[data-remove]").forEach((btn) =>
    btn.addEventListener("click", () => {
      removeFromCart(btn.dataset.remove);
      renderCart();
    })
  );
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
  renderCart();
  renderFooterVendors();
});
