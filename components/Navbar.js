export default function Navbar(navigate) {
  const nav = document.createElement("nav");
  nav.className = "navbar";

  nav.innerHTML = `
    <h1 class="logo">MiniShop Pro</h1>
    <div class="links">
      <a href="/" data-link>Home</a>
      <a href="/shop" data-link>Tienda</a>
      <a href="/cart" data-link>Carrito (<span id="cartCount">0</span>)</a>
    </div>
  `;

  nav.querySelectorAll("[data-link]").forEach(a => {
    a.onclick = e => {
      e.preventDefault();
      navigate(a.getAttribute("href"));
    };
  });

  return nav;
}
