import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useUI } from "../../context/UIContext";
import { formatINR } from "../../utils/format";
import { FREE_SHIPPING_THRESHOLD } from "../../utils/constants";
import SmartImage from "../ui/SmartImage";

const MAX_QTY = 10;

export default function CartDrawer() {
  const { items, count, subtotal, updateQty, removeItem } = useCart();
  const { cartOpen, closeCart } = useUI();
  const navigate = useNavigate();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!cartOpen) return;
    const t = setTimeout(() => closeBtnRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, [cartOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const goTo = (path) => {
    closeCart();
    navigate(path);
  };

  return (
    <>
      <div
        className={`drawer-overlay ${cartOpen ? "is-open" : ""}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        className={`drawer ${cartOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        aria-hidden={!cartOpen}
      >
        <div className="drawer__head">
          <h2 className="drawer__title display">Your Bag ({count})</h2>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={closeCart}
            aria-label="Close shopping bag"
          >
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer__empty">
            <ShoppingBag size={44} strokeWidth={1.2} aria-hidden="true" />
            <h3 className="display">Your bag is empty</h3>
            <p>Nothing here yet. The new drop will not wait for long.</p>
            <button type="button" className="btn" onClick={() => goTo("/shop")}>
              Shop the collection
            </button>
          </div>
        ) : (
          <>
            <div className="ship-progress">
              <p>
                {remaining > 0 ? (
                  <>
                    Add <strong>{formatINR(remaining)}</strong> more for free shipping
                  </>
                ) : (
                  <strong>You have unlocked free shipping</strong>
                )}
              </p>
              <div className="ship-progress__bar" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="drawer__items">
              {items.map((item) => (
                <li className="cart-item" key={item.key}>
                  <Link
                    to={`/product/${item.slug}`}
                    className="cart-item__img media"
                    onClick={closeCart}
                    aria-label={`View ${item.name}`}
                  >
                    <SmartImage src={item.image} alt="" />
                  </Link>

                  <div className="cart-item__info">
                    <Link to={`/product/${item.slug}`} className="cart-item__name" onClick={closeCart}>
                      {item.name}
                    </Link>
                    <p className="cart-item__meta">
                      Size {item.size} · {item.color}
                    </p>

                    <div className="qty" role="group" aria-label={`Quantity for ${item.name}`}>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.qty - 1)}
                        disabled={item.qty <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span aria-live="polite">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.qty + 1)}
                        disabled={item.qty >= MAX_QTY}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="cart-item__side">
                    <span className="cart-item__price">{formatINR(item.price * item.qty)}</span>
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}, size ${item.size}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="drawer__foot">
              <div className="drawer__subtotal">
                <span>Subtotal</span>
                <strong>{formatINR(subtotal)}</strong>
              </div>
              <p className="drawer__note">Shipping and taxes are calculated at checkout.</p>
              <button type="button" className="btn btn--block" onClick={() => goTo("/checkout")}>
                Checkout <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn--outline btn--block" onClick={closeCart}>
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}