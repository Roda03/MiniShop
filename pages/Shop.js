import { getProducts } from "../services/productService.js";
import ProductCard from "../components/ProductCard.js";

export default function Shop() {
  const s = document.createElement("section");
  s.className = "shop";

  s.innerHTML = `
    <h2>Tienda</h2>
    <input id="search" class="search" placeholder="Buscar productos...">
    
    <div class="filters">
      <button data-cat="all">Todos</button>
      <button data-cat="audio">Audio</button>
      <button data-cat="peripherals">Periféricos</button>
    </div>

    <div class="grid"></div>
  `;

  const grid = s.querySelector(".grid");
  const search = s.querySelector("#search");
  const filterButtons = s.querySelectorAll("[data-cat]");

  getProducts().then(products => {
    function render(list) {
      grid.innerHTML = "";
      list.forEach(p => grid.appendChild(ProductCard(p)));
    }

    render(products);

    search.oninput = () => {
      const term = search.value.toLowerCase();
      render(products.filter(p => p.name.toLowerCase().includes(term)));
    };

    filterButtons.forEach(btn => {
      btn.onclick = () => {
        const cat = btn.dataset.cat;
        if (cat === "all") render(products);
        else render(products.filter(p => p.category === cat));
      };
    });
  });

  return s;
}
