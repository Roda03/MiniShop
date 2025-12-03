import Navbar from "./components/Navbar.js";
import Home from "./pages/Home.js";
import Shop from "./pages/Shop.js";
import Cart from "./pages/Cart.js";
import { updateCartCount } from "./services/cartService.js";

const routes = {
  "/": Home,
  "/shop": Shop,
  "/cart": Cart,
};

export function navigate(path) {
  history.pushState({}, "", path);
  render();
}

function render() {
  const app = document.getElementById("app");
  app.innerHTML = "";

  app.appendChild(Navbar(navigate));
  updateCartCount();

  const Page = routes[window.location.pathname] || Home;
  app.appendChild(Page());
}

window.onpopstate = render;

render();
