import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import CartItem from "./components/CartItem";

const formatINR = amount => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(amount * 83);

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, totalPrice: 0 });
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refreshCart() {
    const [items, totals] = await Promise.all([api.getCart(), api.getSummary()]);
    setCart(items);
    setSummary(totals);
  }

  useEffect(() => {
    async function loadPage() {
      try {
        const [allProducts, items, totals] = await Promise.all([
          api.getProducts(), api.getCart(), api.getSummary()
        ]);
        setProducts(allProducts);
        setCart(items);
        setSummary(totals);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadPage();
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const result = search.trim()
          ? await api.searchProducts(search.trim())
          : await api.getProducts();
        setProducts(result);
        setError("");
      } catch (err) {
        setError(err.message);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  async function addProduct(productId) {
    try {
      await api.addToCart(productId);
      await refreshCart();
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeQuantity(id, quantity) {
    if (quantity < 1) return;
    try {
      await api.updateQuantity(id, quantity);
      await refreshCart();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeItem(id) {
    try {
      await api.removeItem(id);
      await refreshCart();
    } catch (err) {
      setError(err.message);
    }
  }

  async function clearCart() {
    try {
      await api.clearCart();
      await refreshCart();
    } catch (err) {
      setError(err.message);
    }
  }

  const cartProductIds = useMemo(() => new Set(cart.map(item => item.productId)), [cart]);

  return (
    <div className="app-shell">
      <Header
        cartCount={summary.totalItems}
        search={search}
        onSearch={setSearch}
        onCartClick={() => setShowCart(true)}
      />

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">A little something for every day</p>
            <h1>Good finds.<br /><em>Better prices.</em></h1>
            <p className="hero-copy">Browse the things you love and keep your favourites in one place.</p>
          </div>
          <div className="hero-note"><span>01 / 03</span><b>THE DAILY EDIT</b></div>
        </section>

        <section className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2>{search ? "Search results" : "Popular right now"}</h2>
            </div>
            <span>{products.length} products</span>
          </div>

          {error && <p className="error-message">{error}</p>}
          {loading ? (
            <p className="empty-message">Getting the shop ready...</p>
          ) : products.length ? (
            <div className="product-grid">
              {products.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addProduct}
                  added={cartProductIds.has(product.id)}
                />
              ))}
            </div>
          ) : <p className="empty-message">No products found. Try another search.</p>}
        </section>
      </main>

      {showCart && (
        <div className="drawer-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setShowCart(false);
        }}>
          <aside className="cart-drawer">
            <div className="drawer-heading">
              <div><p className="eyebrow">YOUR PICKS</p><h2>Your bag</h2></div>
              <button className="close-button" onClick={() => setShowCart(false)}>×</button>
            </div>
            {cart.length ? (
              <>
                <div className="cart-list">
                  {cart.map(item => (
                    <CartItem key={item.id} item={item}
                      onQuantityChange={changeQuantity} onRemove={removeItem} />
                  ))}
                </div>
                <div className="cart-summary">
                  <div><span>Items</span><strong>{summary.totalItems}</strong></div>
                  <div className="total-row"><span>Subtotal</span><strong>{formatINR(summary.totalPrice)}</strong></div>
                  <p>Shipping and taxes are calculated at checkout.</p>
                  <button className="checkout-button" onClick={() => alert("Checkout is not part of this demo.")}>
                    Continue to checkout
                  </button>
                  <button className="clear-button" onClick={clearCart}>Clear bag</button>
                </div>
              </>
            ) : <div className="empty-cart"><span>♡</span><h3>Your bag is empty</h3><p>When you find something you like, add it here.</p></div>}
          </aside>
        </div>
      )}
      <footer>EVERYDAY STORE <span>Made for the little things.</span></footer>
    </div>
  );
}
