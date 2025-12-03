let cart = JSON.parse(localStorage.getItem("cart")) || [];

export function addToCart(product) {
  cart.push(product);
  save();
  updateCartCount();
  toast("Producto agregado ✓");
}

export function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  save();
}

export function getCart() {
  return cart;
}

export function clearCart() {
  cart = [];
  save();
}

export function updateCartCount() {
  const span = document.getElementById("cartCount");
  if (span) span.textContent = cart.length;
}

function save() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function toast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}
