export default function Header({ cartCount, search, onSearch, onCartClick }) {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Everyday Store home">
        <span className="brand-mark">e.</span> everyday
      </a>
      <label className="search-box">
        <span>⌕</span>
        <input
          value={search}
          onChange={event => onSearch(event.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
        />
      </label>
      <button className="cart-button" onClick={onCartClick}>
        <span>Bag</span><b>{cartCount}</b>
      </button>
    </header>
  );
}
