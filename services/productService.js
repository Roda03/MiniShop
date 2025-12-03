export async function getProducts() {
  const res = await fetch("./data/products.json");
  return res.json();
}
