import { Link } from "react-router-dom";

import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useUI } from "../context/UIContext";
import { formatINR } from "../utils/format";

export default function ComingSoon({ title, text, part, isHome = false }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { openCart } = useUI();

  const handleAdd = (product) => {
    addItem(product, { size: "M", color: product.colors[0].name, qty: 1 });
    showToast(`${product.name} added to bag`);
    openCart();
  };

  return (
    <section className={`soon ${isHome ? "soon--home" : ""}`}>
      <div className="container soon__inner">
        <p className="eyebrow">{part}</p>
        <h1 className="display soon__title">{title}</h1>
        <p className="soon__text">{text}</p>

        <div className="soon__actions">
          <Link to="/shop" className="btn">
            Shop
          </Link>
          <Link to="/support" className="btn btn--outline">
            Customer support
          </Link>
        </div>

        {isHome && (
          <div className="soon__test">
            <p className="eyebrow">Test panel (removed in Part 3)</p>
            <ul>
              {products.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <span>
                    {p.name} · {formatINR(p.price)}
                  </span>
                  <button type="button" className="btn btn--outline" onClick={() => handleAdd(p)}>
                    Add size M
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}