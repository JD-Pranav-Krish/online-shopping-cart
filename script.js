const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2499, icon: "🎧", desc: "Noise-canceling over-ear headphones." },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 3999, icon: "⌚", desc: "Fitness tracker with heart rate monitor." },
  { id: 3, name: "Cotton T-Shirt", category: "Clothing", price: 599, icon: "👕", desc: "100% breathable combed cotton tee." },
  { id: 4, name: "Running Shoes", category: "Clothing", price: 1999, icon: "👟", desc: "Lightweight sports shoes for daily runs." },
  { id: 5, name: "JavaScript Guide", category: "Books", price: 450, icon: "📘", desc: "Modern ES6+ programming handbook." },
  { id: 6, name: "Ceramic Mug", category: "Home", price: 299, icon: "☕", desc: "Minimalist 350ml matte coffee mug." },
  { id: 7, name: "Bluetooth Speaker", category: "Electronics", price: 1499, icon: "🔊", desc: "Portable waterproof mini speaker." },
  { id: 8, name: "Laptop Backpack", category: "Accessories", price: 1299, icon: "🎒", desc: "Water-resistant bag for 15-inch laptops." },
  { id: 9, name: "Sunglasses", category: "Accessories", price: 799, icon: "🕶️", desc: "UV-protected classic matte frames." },
  { id: 10, name: "Desk Lamp", category: "Home", price: 899, icon: "💡", desc: "Rechargeable LED study lamp." },
  { id: 11, name: "Mechanical Keyboard", category: "Electronics", price: 2799, icon: "⌨️", desc: "Backlit tactile keyboard for coding." },
  { id: 12, name: "Wireless Mouse", category: "Electronics", price: 699, icon: "🖱️", desc: "Ergonomic silent-click optical mouse." },
  { id: 13, name: "Denim Jacket", category: "Clothing", price: 1799, icon: "🧥", desc: "Classic slim-fit blue denim jacket." },
  { id: 14, name: "Canvas Cap", category: "Clothing", price: 349, icon: "🧢", desc: "Adjustable breathable everyday cap." },
  { id: 15, name: "Python Crash Course", category: "Books", price: 550, icon: "📗", desc: "Hands-on guide to Python programming." },
  { id: 16, name: "Data Structures Book", category: "Books", price: 620, icon: "📚", desc: "Core algorithms for college exams." },
  { id: 17, name: "Water Bottle", category: "Home", price: 499, icon: "🧴", desc: "Insulated 750ml stainless steel flask." },
  { id: 18, name: "Throw Pillow", category: "Home", price: 449, icon: "🛋️", desc: "Soft velvet cushion for sofa or bed." },
  { id: 19, name: "Leather Wallet", category: "Accessories", price: 899, icon: "👛", desc: "Slim bi-fold wallet with RFID block." },
  { id: 20, name: "Wristband Watch Strap", category: "Accessories", price: 299, icon: "⌚", desc: "Sweat-proof silicone replacement strap." }
];

let cart = JSON.parse(localStorage.getItem("college_cart")) || [];
let activeCategory = "All";

function renderFilters() {
  const categories = ["All", ...new Set(products.map(p => p.category))];
  document.getElementById("filters").innerHTML = categories.map(cat =>
    `<button class="${cat === activeCategory ? 'active' : ''}" onclick="setCategory('${cat}')">${cat}</button>`
  ).join("");
}

function setCategory(cat) {
  activeCategory = cat;
  renderFilters();
  renderProducts();
}

function renderProducts() {
  const filtered = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);
  document.getElementById("product-list").innerHTML = filtered.map(p => `
    <div class="card">
      <div class="img-box">${p.icon}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="price-row">
        <span class="price">₹${p.price}</span>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  saveAndUpdate();
}

function updateQty(id, change) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  saveAndUpdate();
}

function saveAndUpdate() {
  localStorage.setItem("college_cart", JSON.stringify(cart));
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = getCartTotal();
  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = `₹${total}`;

  const cartItemsEl = document.getElementById("cart-items");
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br/>
        <small>₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</small>
      </div>
      <div class="qty-controls">
        <button onclick="updateQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cart-drawer").classList.toggle("open");
}

/* --- Checkout & Payment Flow --- */

function hideAllPaymentSteps() {
  document.getElementById("step-main-payment").classList.add("hidden");
  document.getElementById("step-online-options").classList.add("hidden");
  document.getElementById("step-bank-transfer").classList.add("hidden");
  document.getElementById("step-qr-payment").classList.add("hidden");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  const total = getCartTotal();
  document.getElementById("modal-total").textContent = `₹${total}`;
  backToMainPayment();
  document.getElementById("payment-modal").classList.add("open");
}

function closePaymentModal() {
  document.getElementById("payment-modal").classList.remove("open");
}

function backToMainPayment() {
  hideAllPaymentSteps();
  document.getElementById("step-main-payment").classList.remove("hidden");
}

function showOnlineOptions() {
  hideAllPaymentSteps();
  document.getElementById("step-online-options").classList.remove("hidden");
}

function showBankTransfer() {
  hideAllPaymentSteps();
  document.getElementById("step-bank-transfer").classList.remove("hidden");
}

function showQRPayment() {
  hideAllPaymentSteps();
  const total = getCartTotal();
  const upiData = encodeURIComponent(`upi://pay?pa=quickcart@upi&pn=QuickCart&am=${total}&cu=INR`);
  document.getElementById("qr-image").src =
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${upiData}`;
  document.getElementById("step-qr-payment").classList.remove("hidden");
}

function completeOrder(paymentMethod) {
  const total = getCartTotal();
  alert(`Order placed successfully!\nPayment Method: ${paymentMethod}\nTotal Amount: ₹${total}`);
  cart = [];
  saveAndUpdate();
  closePaymentModal();
  toggleCart();
}

renderFilters();
renderProducts();
renderCart();