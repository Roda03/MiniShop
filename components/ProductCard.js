import { addToCart } from "../services/cartService.js";

export default function ProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <img src="${product.img}">
    <h3>${product.name}</h3>
    <p>$${product.price}</p>
    <button class="btn-add">Agregar</button>
  `;

  const btn = card.querySelector(".btn-add");
  btn.onclick = () => {
    addToCart(product);
    card.classList.add("shake");
    setTimeout(() => card.classList.remove("shake"), 300);
  };

  return card;
}
