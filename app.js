const products = [
  { id: "morning-mug", name: "Morning Mug", price: 649, category: "Kitchen", visual: "☕", color: "#f2cfac" },
  { id: "citrus-candle", name: "Citrus Candle", price: 899, category: "Home", visual: "◒", color: "#f6d77a" },
  { id: "daily-planner", name: "Daily Planner", price: 499, category: "Desk", visual: "▤", color: "#d7e3ce" },
  { id: "bloom-vase", name: "Bloom Vase", price: 1199, category: "Home", visual: "✿", color: "#e7c8c4" },
  { id: "linen-napkins", name: "Linen Napkins", price: 749, category: "Kitchen", visual: "≋", color: "#d4d0bb" },
  { id: "pocket-journal", name: "Pocket Journal", price: 379, category: "Desk", visual: "✎", color: "#bfcde2" },
  { id: "dawn-bottle", name: "Dawn Bottle", price: 1099, category: "Wellness", visual: "◉", color: "#bcdfe0" },
  { id: "soft-socks", name: "Soft Socks", price: 429, category: "Wellness", visual: "〰", color: "#efd3db" }
];

const storageKey = "gather-glow-cart";
let cart = JSON.parse(localStorage.getItem(storageKey) || "[]").filter(item => products.some(product => product.id === item.id) && item.quantity > 0);
let activeCategory = "All";
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const $ = selector => document.querySelector(selector);

function saveCart() { localStorage.setItem(storageKey, JSON.stringify(cart)); }
function getProduct(id) { return products.find(product => product.id === id); }
function cartCount() { return cart.reduce((total, item) => total + item.quantity, 0); }
function subtotal() { return cart.reduce((total, item) => total + getProduct(item.id).price * item.quantity, 0); }
function delivery() { return cart.length ? (subtotal() >= 1500 ? 0 : 99) : 0; }

function renderFilters() {
  const categories = ["All", ...new Set(products.map(product => product.category))];
  $("#filters").innerHTML = categories.map(category => `<button class="filter" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">${category}</button>`).join("");
}
function renderProducts() {
  const visible = activeCategory === "All" ? products : products.filter(product => product.category === activeCategory);
  $("#product-grid").innerHTML = visible.map(product => `<article class="product-card"><div class="product-art" style="--product-bg:${product.color}" aria-label="${product.name} illustration" role="img"><span class="product-symbol" aria-hidden="true">${product.visual}</span></div><div class="product-details"><span class="product-category">${product.category}</span><span class="product-name">${product.name}</span><span class="product-price">${money.format(product.price)}</span></div><button class="add-button" type="button" data-add="${product.id}">Add to bag</button></article>`).join("");
}
function renderCart() {
  const count = cartCount(); const sub = subtotal(); const shipping = delivery();
  $("#cart-count").textContent = count;
  $("#cart-items").innerHTML = cart.length ? cart.map(item => { const product = getProduct(item.id); return `<div class="cart-item"><div class="cart-item-art" style="--item-bg:${product.color}" aria-hidden="true">${product.visual}</div><div><div class="cart-item-name">${product.name}</div><div class="cart-item-price">${money.format(product.price)} each</div><div class="quantity"><button type="button" data-change="${product.id}" data-amount="-1" aria-label="Decrease ${product.name} quantity">−</button><span>${item.quantity}</span><button type="button" data-change="${product.id}" data-amount="1" aria-label="Increase ${product.name} quantity">+</button></div><button class="remove" type="button" data-remove="${product.id}">Remove</button></div><strong>${money.format(product.price * item.quantity)}</strong></div>`; }).join("") : `<div class="empty-cart"><span aria-hidden="true">◌</span>Your bag is waiting for a little something.</div>`;
  $("#cart-summary").innerHTML = cart.length ? `<div class="summary-line"><span>Subtotal</span><span>${money.format(sub)}</span></div><div class="summary-line"><span>Delivery</span><span>${shipping ? money.format(shipping) : "Free"}</span></div><div class="summary-line summary-total"><span>Grand total</span><span>${money.format(sub + shipping)}</span></div><button class="button button-dark checkout" id="checkout-button" type="button">Preview checkout</button>` : "";
}
function addToCart(id) { const row = cart.find(item => item.id === id); if (row) row.quantity += 1; else cart.push({ id, quantity: 1 }); saveCart(); renderCart(); openCart(); }
function changeQuantity(id, amount) { const row = cart.find(item => item.id === id); if (!row) return; row.quantity += amount; if (row.quantity <= 0) cart = cart.filter(item => item.id !== id); saveCart(); renderCart(); }
function removeFromCart(id) { cart = cart.filter(item => item.id !== id); saveCart(); renderCart(); }
function openCart() { $("#cart-panel").classList.add("open"); $("#cart-panel").setAttribute("aria-hidden", "false"); $("#cart-toggle").setAttribute("aria-expanded", "true"); $("#cart-scrim").hidden = false; }
function closeCart() { $("#cart-panel").classList.remove("open"); $("#cart-panel").setAttribute("aria-hidden", "true"); $("#cart-toggle").setAttribute("aria-expanded", "false"); $("#cart-scrim").hidden = true; }
function showCheckout() { const total = subtotal() + delivery(); $("#demo-order").innerHTML = `<div><span>${cartCount()} item${cartCount() === 1 ? "" : "s"}</span><strong>${money.format(total)}</strong></div><div><span>Demo only - no payment details required</span></div>`; $("#checkout-dialog").showModal(); }

$("#filters").addEventListener("click", event => { const button = event.target.closest("[data-category]"); if (!button) return; activeCategory = button.dataset.category; renderFilters(); renderProducts(); });
$("#product-grid").addEventListener("click", event => { const button = event.target.closest("[data-add]"); if (button) addToCart(button.dataset.add); });
$("#cart-items").addEventListener("click", event => { const change = event.target.closest("[data-change]"); const remove = event.target.closest("[data-remove]"); if (change) changeQuantity(change.dataset.change, Number(change.dataset.amount)); if (remove) removeFromCart(remove.dataset.remove); });
$("#cart-summary").addEventListener("click", event => { if (event.target.closest("#checkout-button")) showCheckout(); });
$("#cart-toggle").addEventListener("click", openCart); $("#close-cart").addEventListener("click", closeCart); $("#cart-scrim").addEventListener("click", closeCart); $("#close-dialog").addEventListener("click", () => $("#checkout-dialog").close()); $("#continue-shopping").addEventListener("click", () => $("#checkout-dialog").close());
renderFilters(); renderProducts(); renderCart();
