const formatINR = amount => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount * 83);

export default function ProductCard({ product, onAdd, added }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 10 && <span className="discount">Deal</span>}
      </div>
      <div className="product-info">
        <p className="category">{product.category}</p>
        <h3>{product.title}</h3>
        <div className="product-bottom">
          <strong>{formatINR(product.price)}</strong>
          <span className="rating">★ {product.rating}</span>
        </div>
        <button className="add-button" onClick={() => onAdd(product.id)}>
          {added ? "Add another" : "Add to cart"} <span>＋</span>
        </button>
      </div>
    </article>
  );
}
