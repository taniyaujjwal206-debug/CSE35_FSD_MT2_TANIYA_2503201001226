const formatINR = amount => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount * 83);

export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <div className="cart-item-details">
        <h3>{item.title}</h3>
        <p>{formatINR(item.price)} each</p>
        <div className="quantity-control">
          <button onClick={() => onQuantityChange(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1} aria-label="Decrease quantity">−</button>
          <span>{item.quantity}</span>
          <button onClick={() => onQuantityChange(item.id, item.quantity + 1)}
            aria-label="Increase quantity">＋</button>
        </div>
      </div>
      <div className="cart-item-end">
        <strong>{formatINR(item.price * item.quantity)}</strong>
        <button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
}
