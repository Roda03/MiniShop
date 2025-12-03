export default function Home() {
  const s = document.createElement("section");
  s.className = "home";

  s.innerHTML = `
    <div class="hero-content">
      <h2 class="hero-title">Bienvenido a <span>MiniShop Pro</span></h2>
      <p class="hero-sub">
        La tienda moderna creada con <strong>JavaScript puro</strong>, diseño futurista y una experiencia dinámica.
      </p>

      <button id="goShop" class="hero-btn">Explorar Tienda</button>
    </div>

    <div class="hero-image">
      <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop" />
    </div>
  `;

  s.querySelector("#goShop").onclick = () => {
    history.pushState({}, "", "/shop");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return s;
}
