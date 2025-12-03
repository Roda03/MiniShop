import { removeFromCart, updateCartCount } from "../services/cartService.js";

export default function CartItem(item) {
  const div = document.createElement("div");
  div.className = "cart-item";

  div.innerHTML = `
    <span>${item.name}</span>
    <span>$${item.price}</span>
    <button>Eliminar</button>
  `;

  div.querySelector("button").onclick = () => {
    removeFromCart(item.id);
    updateCartCount();
    div.remove();
  };

  return div;
}
