import { getCart, clearCart } from "../services/cartService.js";
import CartItem from "../components/CartItem.js";

export default function Cart() {
  const s = document.createElement("section");
  s.className = "cart";

  s.innerHTML = `
    <h2>Carrito</h2>
    <div class="list"></div>
    <button class="clear">Vaciar carrito</button>
  `;

  const list = s.querySelector(".list");

  getCart().forEach(item => list.appendChild(CartItem(item)));

  s.querySelector(".clear").onclick = () => {
    clearCart();
    list.innerHTML = "";
  };

  return s;
}
