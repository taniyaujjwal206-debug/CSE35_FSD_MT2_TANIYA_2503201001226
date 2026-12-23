import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;
const PRODUCTS_URL = "https://dummyjson.com/products";

app.use(cors());
app.use(express.json());

// DummyJSON is the product source. The cart is kept in memory for this demo.
let cart = [];
let nextCartId = 1;

async function getProductsFromSource(url = PRODUCTS_URL) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not load products from DummyJSON");
  return response.json();
}

app.get("/products", async (req, res) => {
  try {
    const data = await getProductsFromSource(`${PRODUCTS_URL}?limit=100`);
    res.json(data.products);
  } catch (error) {
    res.status(502).json({ message: error.message });
  }
});

app.get("/products/search", async (req, res) => {
  const query = (req.query.q || "").trim();
  if (!query) return res.json([]);
  try {
    const data = await getProductsFromSource(
      `${PRODUCTS_URL}/search?q=${encodeURIComponent(query)}`
    );
    res.json(data.products);
  } catch (error) {
    res.status(502).json({ message: error.message });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const product = await getProductsFromSource(
      `${PRODUCTS_URL}/${encodeURIComponent(req.params.id)}`
    );
    res.json(product);
  } catch (error) {
    res.status(404).json({ message: "Product not found" });
  }
});

app.get("/cart", (req, res) => {
  res.json(cart);
});

app.get("/cart/summary", (req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );
  res.json({ totalItems, totalPrice: Number(totalPrice.toFixed(2)) });
});

app.post("/cart", async (req, res) => {
  const productId = Number(req.body.productId);
  const quantity = Number(req.body.quantity ?? 1);

  if (!Number.isInteger(productId) || productId < 1 ||
      !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "A valid productId and quantity are required." });
  }

  try {
    const product = await getProductsFromSource(`${PRODUCTS_URL}/${productId}`);
    const existing = cart.find(item => item.productId === productId);

    if (existing) {
      existing.quantity += quantity;
      return res.status(200).json(existing);
    }

    const item = {
      id: nextCartId++,
      productId: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity
    };
    cart.push(item);
    res.status(201).json(item);
  } catch (error) {
    res.status(404).json({ message: "Product not found." });
  }
});

app.put("/cart/:id", (req, res) => {
  const item = cart.find(row => row.id === Number(req.params.id));
  const quantity = Number(req.body.quantity);

  if (!item) return res.status(404).json({ message: "Cart item not found." });
  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Quantity must be at least 1." });
  }

  item.quantity = quantity;
  res.json(item);
});

app.delete("/cart/:id", (req, res) => {
  const itemId = Number(req.params.id);
  const oldLength = cart.length;
  cart = cart.filter(item => item.id !== itemId);

  if (cart.length === oldLength) {
    return res.status(404).json({ message: "Cart item not found." });
  }
  res.json({ message: "Item removed.", cart });
});

app.delete("/cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared." });
});

app.listen(PORT, () => {
  console.log(`Shopping cart API is running at http://localhost:${PORT}`);
});
