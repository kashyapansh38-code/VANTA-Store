import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useUI } from "../context/UIContext";
import { useWishlist } from "../context/WishlistContext";
import { formatINR } from "../utils/format";

export default function AccountPage() {
  const { count, subtotal, clearCart } = useCart();
  const wishlist = useWishlist();
  const { showToast } = useToast();
  const { openCart } = useUI();

  const [confirming, setConfirming] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleReset = () => {
    if (!confirming) {
      setConfirming(true);
      timer.current = setTimeout(() => setConfirming(false), 4000);
      return;
    }
    clearTimeout(timer.current);
    clearCart();
    wishlist.clear();
    setConfirming(false);
    showToast("Demo data reset");
  };

  return (
    <section className="container acct">
      <p className="eyebrow">Your space</p>
      <h1 className="display acct__title">Account</h1>
      <p className="acct__text">
        This is a front-end demo store, so there are no logins or saved orders. Everything below lives in your browser
        only.
      </p>

      <ul className="acct__grid">
        <li className="acct__card">
          <h2>Wishlist</h2>
          <p>
            {wishlist.count} {wishlist.count === 1 ? "piece" : "pieces"} saved
          </p>
          <Link to="/wishlist" className="link-arrow">
            View wishlist <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </li>

        <li className="acct__card">
          <h2>Shopping bag</h2>
          <p>
            {count} {count === 1 ? "item" : "items"} · {formatINR(subtotal)}
          </p>
          <button type="button" className="link-arrow" onClick={openCart}>
            Open bag <ArrowRight size={16} aria-hidden="true" />
          </button>
        </li>

        <li className="acct__card">
          <h2>Need help?</h2>
          <p>Sizing, shipping and returns, answered.</p>
          <Link to="/support" className="link-arrow">
            Customer support <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </li>
      </ul>

      <div className="acct__reset">
        <div>
          <h2>Reset demo data</h2>
          <p>Clears your saved bag and wishlist from this browser.</p>
        </div>
        <button type="button" className={`btn ${confirming ? "btn--danger" : "btn--outline"}`} onClick={handleReset}>
          {confirming ? "Click again to confirm" : "Reset"}
        </button>
      </div>
    </section>
  );
}