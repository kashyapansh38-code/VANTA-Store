import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Minus, Plus, X } from "lucide-react";

import SmartImage from "../ui/SmartImage";
import { SIZES } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useUI } from "../../context/UIContext";
import { useWishlist } from "../../context/WishlistContext";
import { formatINR } from "../../utils/format";

const MAX_QTY = 10;

function QuickViewBody({ product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { closeQuickView, openCart } = useUI();
  const wishlist = useWishlist();

  const [imageIndex, setImageIndex] = useState(0);
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const wished = wishlist.has(product.id);

  const handleAdd = () => {
    if (!size) {
      setError(true);
      setShakeKey((k) => k + 1);
      return;
    }
    addItem(product, { size, color, qty });
    showToast(`${product.name} (${size}) added to bag`);
    closeQuickView();
    openCart();
  };

  return (
    <div className="qv__body">
      <div className="qv__gallery">
        <div className="qv__main media">
          <SmartImage key={imageIndex} src={product.images[imageIndex]} alt={product.name} />
          {product.badge && <span className="pcard__badge">{product.badge}</span>}
        </div>
        <div className="qv__thumbs">
          {product.images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`qv__thumb media ${i === imageIndex ? "is-active" : ""}`}
              onClick={() => setImageIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={i === imageIndex}
            >
              <SmartImage src={src} alt="" />
            </button>
          ))}
        </div>
      </div>

      <div className="qv__details">
        <p className="eyebrow">VANTA</p>
        <h2 className="qv__name display">{product.name}</h2>
        <p className="qv__price">{formatINR(product.price)}</p>
        <p className="qv__desc">{product.description}</p>

        <div className="qv__field">
          <p className="qv__label">
            Color: <strong>{color}</strong>
          </p>
          <div className="qv__colors" role="group" aria-label="Choose a color">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`swatch swatch--lg ${color === c.name ? "is-selected" : ""}`}
                style={{ background: c.hex }}
                onClick={() => setColor(c.name)}
                aria-label={`Color ${c.name}`}
                aria-pressed={color === c.name}
                title={c.name}
              />
            ))}
          </div>
        </div>

        <div className="qv__field">
          <p className="qv__label">
            Size: <strong>{size ?? "Select a size"}</strong>
          </p>
          <div
            key={shakeKey}
            className={`qv__sizes ${error ? "has-error" : ""}`}
            role="radiogroup"
            aria-label="Choose a size"
          >
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                className={`size-btn ${size === s ? "is-selected" : ""}`}
                onClick={() => {
                  setSize(s);
                  setError(false);
                }}
              >
                {s}
              </button>
            ))}
          </div>
          {error && (
            <p className="qv__error" role="alert">
              Please select a size to continue.
            </p>
          )}
        </div>

        <div className="qv__field">
          <p className="qv__label">Quantity</p>
          <div className="qty" role="group" aria-label="Quantity">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span aria-live="polite">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
              disabled={qty >= MAX_QTY}
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="qv__cta">
          <button type="button" className="btn btn--block" onClick={handleAdd}>
            Add to Cart · {formatINR(product.price * qty)}
          </button>
          <button
            type="button"
            className={`qv__wish ${wished ? "is-active" : ""}`}
            onClick={() => {
              wishlist.toggle(product.id);
              showToast(wished ? "Removed from wishlist" : "Saved to wishlist");
            }}
            aria-pressed={wished}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={20} fill={wished ? "currentColor" : "none"} />
          </button>
        </div>

        <Link to={`/product/${product.slug}`} className="link-arrow qv__more" onClick={closeQuickView}>
          View full details
        </Link>
      </div>
    </div>
  );
}

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useUI();
  const [product, setProduct] = useState(null);
  const [session, setSession] = useState(0);
  const closeRef = useRef(null);
  const open = Boolean(quickViewProduct);

  // Keep the last product so the closing animation still has content
  useEffect(() => {
    if (!quickViewProduct) return;
    setProduct(quickViewProduct);
    setSession((s) => s + 1);
    const t = setTimeout(() => closeRef.current?.focus(), 300);
    return () => clearTimeout(t);
  }, [quickViewProduct]);

  return (
    <>
      <div className={`qv-overlay ${open ? "is-open" : ""}`} onClick={closeQuickView} aria-hidden="true" />

      <div
        className={`qv ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={product ? `Quick view: ${product.name}` : "Quick view"}
        aria-hidden={!open}
      >
        <button ref={closeRef} type="button" className="icon-btn qv__close" onClick={closeQuickView} aria-label="Close quick view">
          <X size={22} />
        </button>
        <div className="qv__scroll">{product && <QuickViewBody key={session} product={product} />}</div>
      </div>
    </>
  );
}