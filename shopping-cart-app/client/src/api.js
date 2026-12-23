const API_URL = "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// The React app calls only these Express endpoints, never DummyJSON directly.
export const api = {
  getProducts: () => request("/products"),
  searchProducts: query => request(`/products/search?q=${encodeURIComponent(query)}`),
  getCart: () => request("/cart"),
  getSummary: () => request("/cart/summary"),
  addToCart: productId => request("/cart", {
    method: "POST", body: JSON.stringify({ productId, quantity: 1 })
  }),
  updateQuantity: (id, quantity) => request(`/cart/${id}`, {
    method: "PUT", body: JSON.stringify({ quantity })
  }),
  removeItem: id => request(`/cart/${id}`, { method: "DELETE" }),
  clearCart: () => request("/cart", { method: "DELETE" })
};
