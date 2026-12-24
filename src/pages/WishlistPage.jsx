import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import "../styles/shop.css";
import ProductCard from "../components/product/ProductCard";
import { products } from "../data/products";
import { useToast } from "../context/ToastContext";
import { useWishlist } from "../context/WishlistContext";

export default function WishlistPage() {
  const { ids, clear } = useWishlist();
  const { showToast } = useToast();

  const saved = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  const handleClear = () => {
    clear();
    showToast("Wishlist cleared");
  };

  return (
    <>
      <section className="shop-head container">
        <p className="eyebrow">Saved for later</p>
        <h1 className="display shop-head__title">Wishlist</h1>
        <p className="shop-head__text">
          {saved.length === 0
            ? "Tap the heart on any product to save it here."
            : `${saved.length} ${saved.length === 1 ? "piece" : "pieces"} you love.`}
        </p>
      </section>

      <div className="container shop">
        {saved.length === 0 ? (
          <div className="shop-empty">
            <Heart size={48} strokeWidth={1.2} aria-hidden="true" />
            <h2 className="display">Nothing saved yet</h2>
            <p>Browse the collection and tap the heart on the pieces you want to come back to.</p>
            <Link to="/shop" className="btn">
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <div className="shop-meta">
              <p aria-live="polite">{saved.length} saved</p>
              <button type="button" className="text-btn" onClick={handleClear}>
                Clear wishlist
              </button>
            </div>
            <ul className="pgrid pgrid--shop">
              {saved.map((product, i) => (
                <li key={product.id} style={{ "--i": i }}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
}